// Add Subresource Integrity to third-party <script src> tags in model-output
// pages. Run from the repo root: node scripts/add-sri.mjs [--dry-run]
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SELF = fileURLToPath(import.meta.url);
const SRI_HOSTS = new Set(["cdnjs.cloudflare.com", "cdn.jsdelivr.net", "unpkg.com"]);
// Tailwind's browser build is generated at request time and is not a stable SRI target.
const SKIP_HOSTS = new Set(["cdn.tailwindcss.com"]);
const SRC_RE = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
const INTEGRITY_RE = /\bintegrity\s*=/i;
const CROSSORIGIN_RE = /\bcrossorigin(?:\s*=|\s|\/?>)/i;

function scriptUrl(tag) {
  const m = SRC_RE.exec(tag);
  const raw = m?.[1] ?? m?.[2] ?? m?.[3];
  if (!raw) return null;
  try {
    const url = new URL(raw.replace(/&amp;/gi, "&"));
    return url.protocol === "https:" ? url : null;
  } catch (_) {
    return null;
  }
}

function rewriteTag(tag) {
  const url = scriptUrl(tag);
  if (!url || SKIP_HOSTS.has(url.hostname) || !SRI_HOSTS.has(url.hostname) ||
      INTEGRITY_RE.test(tag)) return null;
  return url.href;
}

// Walk real <script> tags while skipping comments and script contents, so a
// literal "<script src=...>" inside inline JS cannot be rewritten by mistake.
function transformScriptTags(html, transform) {
  let out = "";
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt < 0) return out + html.slice(i);
    out += html.slice(i, lt);
    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      if (end < 0) return out + html.slice(lt);
      out += html.slice(lt, end + 3);
      i = end + 3;
      continue;
    }
    const rest = html.slice(lt);
    const open = /^<script\b[^>]*>/i.exec(rest);
    if (!open) {
      out += "<";
      i = lt + 1;
      continue;
    }
    const tag = open[0];
    if (/\/\s*>$/.test(tag)) {
      out += transform(tag);
      i = lt + tag.length;
      continue;
    }
    const closeRe = /<\/script\s*>/ig;
    closeRe.lastIndex = lt + tag.length;
    const close = closeRe.exec(html);
    if (!close) {
      out += transform(tag);
      i = lt + tag.length;
      continue;
    }
    out += transform(tag) + html.slice(lt + tag.length, close.index) + close[0];
    i = close.index + close[0].length;
  }
  return out;
}

export function collectSriUrls(html) {
  const urls = new Set();
  transformScriptTags(html, (tag) => {
    const href = rewriteTag(tag);
    if (href) urls.add(href);
    return tag;
  });
  return [...urls];
}

export function rewriteSriHtml(html, hashes) {
  return transformScriptTags(html, (tag) => {
    const href = rewriteTag(tag);
    if (!href || !hashes.has(href)) return tag;
    const attrs = ` integrity="sha384-${hashes.get(href)}"` +
      (CROSSORIGIN_RE.test(tag) ? "" : ' crossorigin="anonymous"');
    const selfClosing = /\/\s*>$/.test(tag);
    return selfClosing
      ? tag.replace(/\/\s*>$/, "") + attrs + " />"
      : tag.slice(0, -1) + attrs + ">";
  });
}

async function fetchSriHash(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = Buffer.from(await res.arrayBuffer());
  return createHash("sha384").update(body).digest("base64");
}

function categoryHtmlFiles() {
  const build = readFileSync(join(ROOT, "build.mjs"), "utf8");
  const slugs = [...build.matchAll(/^\s*slug:\s*"([^"]+)",/gm)].map((m) => m[1]);
  const files = [];
  for (const slug of slugs) {
    const dir = join(ROOT, slug);
    for (const name of readdirSync(dir)) {
      if (extname(name) === ".html" && name !== "index.html") files.push(join(dir, name));
    }
  }
  return files;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const files = categoryHtmlFiles();
  const html = new Map(files.map((file) => [file, readFileSync(file, "utf8")]));
  const urls = new Set();
  for (const text of html.values()) {
    for (const url of collectSriUrls(text)) urls.add(url);
  }
  const sorted = [...urls].sort();
  console.log(`Scanning ${files.length} model-output pages; ${sorted.length} un-hashed CDN script URLs.`);

  const hashes = new Map();
  for (const url of sorted) {
    if (SKIP_HOSTS.has(new URL(url).hostname)) continue;
    try {
      const digest = await fetchSriHash(url);
      hashes.set(url, digest);
      console.log(`  sha384-${digest}  ${url}`);
    } catch (e) {
      throw new Error(`failed to hash ${url}: ${e.message}`);
    }
  }

  let changed = 0;
  for (const [file, text] of html) {
    const next = rewriteSriHtml(text, hashes);
    if (next === text) continue;
    changed++;
    if (!dryRun) writeFileSync(file, next);
    console.log(`${dryRun ? "would update" : "updated"} ${file.slice(ROOT.length + 1)}`);
  }
  console.log(`${dryRun ? "Would update" : "Updated"} ${changed} of ${files.length} pages.`);
}

if (process.argv[1] && resolve(process.argv[1]) === SELF) {
  main().catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
}
