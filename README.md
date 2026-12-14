# Nutrimento Consapevole

Vorrei creare un sito per una biologa nutrizionista simile a questo https://janeromaldoni.it/ Prendi spunto per i font e i colori dalla mia pagina instagram: https://www.instagram.com/nutrirsiconsapevolmente/

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/04d9279d-600b-4bcc-84d8-a85e24a958cd).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Cloudflare Workers via GitHub

- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy --config dist/server/wrangler.json --name nutrirsi-consapevolmente`
- Local Worker preview: `npm run cf:preview`
- Deployment validation without publishing: `npm run deploy:dry-run`

Vite/Nitro generates `dist/client` and `dist/server/wrangler.json`. The build then
runs `scripts/materialize-assets.mjs`, which downloads each original image listed
in `src/assets/*.asset.json` from the public Lovable asset endpoint and places it
at the **same URL path** inside `dist/client`. Wrangler includes those files in its
`ASSETS` binding. No image editing, layout changes, runtime proxy, or private
credentials are involved. The build fails if an image is unavailable or its MIME
type/size differs from its pointer, rather than deploying a broken image.

The repository stores CDN pointers for these images, not their binary originals.
CI requires access to the public asset origin during the build. Once deployed,
visitors receive all images from your Cloudflare site, without contacting Lovable.
Do not remove the original CDN assets while a future build still references them.
