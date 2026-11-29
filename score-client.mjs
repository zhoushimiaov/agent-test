// Shared TypeSafe Jev client for the offline jev-score-*.mjs scripts.
// The Worker's validator is intentionally reused so offline and Playground
// scores accept the same response shape and weights.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { normalizeJevResponse } from "./worker/src/score.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const JEV_URL = "https://api.typesafe.ai/v1/systemone";
const TIMEOUT_MS = 20000;
const MAX_ATTEMPTS = 4;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function retryDelayMs(attempt) {
  return 1500 * (attempt + 1);
}

export async function scoreOneWithJev(key, { slug, body }) {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const res = await fetch(JEV_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status === 429 || res.status === 529) {
      await sleep(retryDelayMs(attempt));
      continue;
    }
    if (!res.ok) throw new Error(`${slug}: HTTP ${res.status} ${await res.text()}`);
    try {
      return await res.json();
    } catch (e) {
      throw new Error(`${slug}: invalid JSON response: ${e.message}`);
    }
  }
  throw new Error(`${slug}: retries exhausted`);
}

export function rankResults(results) {
  let previousTotal = null;
  let previousRank = 0;
  return [...results]
    .sort((a, b) => b.total - a.total)
    .map((entry, index) => {
      if (entry.total !== previousTotal) {
        previousTotal = entry.total;
        previousRank = index + 1;
      }
      entry.rank = previousRank;
      return entry;
    });
}

export function buildScoresDocument(results, meta) {
  const ranked = rankResults(results);
  return {
    generatedAt: new Date().toISOString(),
    model: ranked[0]?.jev || "jev",
    weights: meta.weights,
    dimLabels: meta.dimLabels,
    results: ranked,
  };
}

export function writeScoresWithRanking(outPath, results, meta) {
  const out = buildScoresDocument(results, meta);
  writeFileSync(outPath, JSON.stringify(out, null, 2));
  return out;
}

// Score items one by one, keeping successful entries when a later item fails.
export async function scoreAllItems(items, scoreItem, { onSuccess, onFailure } = {}) {
  const results = [];
  const failures = [];
  for (const item of items) {
    try {
      const entry = await scoreItem(item);
      results.push(entry);
      onSuccess?.(entry);
    } catch (e) {
      const failure = { slug: item.slug, error: e?.message || String(e) };
      failures.push(failure);
      onFailure?.(failure);
    }
  }
  return { results, failures };
}

export async function runCategoryScoring({ key, category, items, task, dims, dimLabels }) {
  if (!key) {
    console.error("missing TYPESAFE_API_KEY");
    return 1;
  }
  const questions = Object.fromEntries(
    Object.entries(dims).map(([k, d]) => [k, {
      type: "score",
      instructions: d.instructions,
      criteria: d.criteria,
    }])
  );
  const rubric = { dimLabels, dims };
  const scoreItem = async (item) => {
    const body = {
      model: "jev-latest",
      state: { task, rendering: item.render, depiction: item.desc },
      questions,
    };
    const raw = await scoreOneWithJev(key, { slug: item.slug, body });
    const normalized = normalizeJevResponse(raw, rubric);
    return {
      slug: item.slug,
      total: normalized.total,
      dims: normalized.dims,
      jev: normalized.jev,
    };
  };
  const { results, failures } = await scoreAllItems(items, scoreItem, {
    onSuccess: (entry) => {
      console.log(`${entry.slug.padEnd(24)} total=${entry.total}  ` +
        Object.entries(entry.dims).map(([k, v]) => `${k}=${v.score}`).join(" "));
    },
    onFailure: ({ slug, error }) => console.warn(`WARN ${slug}: ${error}`),
  });

  const failureText = failures.map((f) => `${f.slug} (${f.error})`).join(", ");
  const summary = `Scored ${results.length}/${items.length} versions` +
    (failures.length ? `; failed: ${failureText}` : "");
  if (!results.length) {
    console.error(summary);
    console.error(`Not writing ${category}/scores.json because no versions succeeded.`);
    return 1;
  }

  const outPath = join(ROOT, category, "scores.json");
  const weights = Object.fromEntries(Object.entries(dims).map(([k, d]) => [k, d.weight]));
  const out = writeScoresWithRanking(outPath, results, { weights, dimLabels });
  console.log(`\nWrote ${category}/scores.json — ${results.length} versions, ` +
    `top: ${out.results[0].slug} (${out.results[0].total}).`);
  console.log(summary);
  return 0;
}
