import test from "node:test";
import assert from "node:assert/strict";
import {
  buildScoresDocument,
  retryDelayMs,
  scoreAllItems,
} from "../../score-client.mjs";

test("offline retry delays mirror the Worker's linear backoff", () => {
  assert.deepEqual([0, 1, 2, 3].map(retryDelayMs), [1500, 3000, 4500, 6000]);
});

test("one failed item does not discard earlier successful scores", async () => {
  const items = [{ slug: "a" }, { slug: "bad" }, { slug: "c" }];
  const { results, failures } = await scoreAllItems(items, async (item) => {
    if (item.slug === "bad") throw new Error("upstream exploded");
    return { slug: item.slug, total: 90, dims: {}, jev: "jev-test" };
  });
  assert.deepEqual(results.map((r) => r.slug), ["a", "c"]);
  assert.deepEqual(failures, [{ slug: "bad", error: "upstream exploded" }]);
});

test("score documents preserve the existing JSON shape", () => {
  const results = [
    { slug: "low", total: 80, dims: { a: { frac: 0.8 } }, jev: "jev-test" },
    { slug: "top", total: 95, dims: { a: { frac: 0.95 } }, jev: "jev-test" },
  ];
  const out = buildScoresDocument(results, {
    weights: { a: 100 },
    dimLabels: { a: "A" },
  });
  assert.deepEqual(Object.keys(out), ["generatedAt", "model", "weights", "dimLabels", "results"]);
  assert.equal(out.model, "jev-test");
  assert.equal(out.results[0].slug, "top");
  assert.equal(out.results[0].rank, 1);
  assert.equal(out.results[1].rank, 2);
});
