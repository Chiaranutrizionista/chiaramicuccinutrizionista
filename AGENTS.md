<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Layout rules

- 12-column page grids must use a zero horizontal gap below the `md` breakpoint (`gap-x-0 gap-y-* md:gap-*`): with `gap-8` the eleven column gutters alone measure ~352px, wider than a phone viewport, so the `1fr` tracks collapse to 0 and every section overflows to the right.

## Asset rules

- Load the site fonts from local `@fontsource` packages only, so the page never contacts Google Fonts or another font CDN.

- Use `src/assets/optimized-images.ts` for uncropped, high-quality responsive WebP image metadata; keep original assets and the existing materialization pipeline so both Lovable and Cloudflare serve the same photographs.

## Formatting rules

- Keep the whole project Prettier-clean (`bunx prettier --write .`) before any export or Git sync, so the repository a client pulls is already formatted; Lovable's own metadata under `.lovable` stays out of Prettier.

## Deploy rules

- Cloudflare Workers deploys use the Nitro `cloudflare-module` output pinned in `vite.config.ts` (`dist/client` + `dist/server/wrangler.json`) and `wrangler deploy --config dist/server/wrangler.json`; do not add `@cloudflare/vite-plugin`, because it duplicates Nitro's Worker build inside `@lovable.dev/vite-tanstack-config` and would break the Lovable editor build.
- Every deployable build runs `scripts/materialize-assets.mjs` after Vite: it resolves CDN pointers into original files at their exact URL paths in `dist/client`, because external Workers do not have Lovable's asset proxy. Keep pointers in source; fail the build if any original cannot be retrieved or validated.
