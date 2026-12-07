# Folan Kagné — draft site, "esthetic" variant (staging)

Same content and structure as [`draft-website`](../draft-website/), restyled with a warm cream/maroon serif theme (EB Garamond + Spectral) ported from the `_preview/Home.html` mockup in [folankagne.github.io](https://github.com/folankagne/folankagne.github.io/tree/master/_preview) — a second visual candidate to compare side by side with the default Quartz theme before picking one. Site structure (sidebar Explorer, search, backlinks) is unchanged; only the color palette and typography differ. Built with [Quartz](https://quartz.jzhao.xyz/) from the vault in [`content/`](content/).

- `robots.txt` disallows all crawling — this is a preview, not meant to be indexed.
- Vault content is a copy of `../personal-site/` (see that repo/folder for the editable source and its own README).
- Only `quartz.config.ts`'s `theme` block differs from `draft-website`'s — diff the two if you want to see exactly what changed.

## Updating the preview

1. Edit the vault (either directly in `content/`, or in the source vault and copy changes into `content/`).
2. `npx quartz build --serve` to preview locally.
3. Commit and push to `main` — GitHub Actions rebuilds and redeploys automatically.
