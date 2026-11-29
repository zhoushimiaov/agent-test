import test from "node:test";
import assert from "node:assert/strict";
import { collectSriUrls, rewriteSriHtml } from "../../scripts/add-sri.mjs";

const HASHES = new Map([
  ["https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", "AAA"],
  ["https://cdn.jsdelivr.net/npm/chart.js@4/chart.umd.min.js", "BBB"],
]);

test("collects only un-hashed scripts from SRI hosts", () => {
  const html = `
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src='https://cdn.jsdelivr.net/npm/chart.js@4/chart.umd.min.js'></script>
    <script src="https://unpkg.com/example.js" integrity="sha384-OLD"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://example.com/app.js"></script>`;
  assert.deepEqual(collectSriUrls(html), [...HASHES.keys()]);
});

test("rewrites candidate tags without touching Tailwind or inline strings", () => {
  const html = `<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src='https://cdn.jsdelivr.net/npm/chart.js@4/chart.umd.min.js' defer></script>
<script src="https://unpkg.com/example.js" integrity="sha384-OLD"></script>
<script>const example = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>';</script>`;
  const out = rewriteSriHtml(html, HASHES);
  assert.match(out, /three\.min\.js" integrity="sha384-AAA" crossorigin="anonymous"><\/script>/);
  assert.match(out, /chart\.umd\.min\.js' defer integrity="sha384-BBB" crossorigin="anonymous"><\/script>/);
  assert.match(out, /cdn\.tailwindcss\.com"><\/script>/);
  assert.match(out, /example\.js" integrity="sha384-OLD"><\/script>/);
  assert.match(out, /const example = '<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"><\/script>';/);
});
