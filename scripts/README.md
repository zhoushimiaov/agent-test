# scripts

## `add-sri.mjs`

Adds `integrity="sha384-..."` and `crossorigin="anonymous"` to third-party
`<script src="https://...">` tags in model-output pages under the category
folders. The script excludes category `index.html` pages and does not touch
`viewer/`, `playground/`, `assets/`, or root-level HTML.

```bash
node scripts/add-sri.mjs --dry-run   # show hashes / files without writing
node scripts/add-sri.mjs             # fetch missing hashes and rewrite files
```

It hashes `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, and `unpkg.com` scripts.
`cdn.tailwindcss.com` is intentionally skipped: that runtime compiler can change
its response and is not a stable SRI target.

Re-run this script whenever new model-output HTML is added with un-hashed CDN
scripts. The script fetches every unique URL once and writes nothing unless all
required hashes were obtained successfully.
