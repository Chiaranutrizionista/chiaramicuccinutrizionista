import { mkdir, mkdtemp, readdir, readFile, rm, writeFile, copyFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

// The origin is public; no Lovable credentials are needed in GitHub/Cloudflare CI.
const assetOrigin = "https://id-preview--04d9279d-600b-4bcc-84d8-a85e24a958cd.lovable.app";
const projectRoot = resolve(import.meta.dirname, "..");
const clientRoot = join(projectRoot, "dist/client");
const pointersRoot = join(projectRoot, "src/assets");

async function download(pointer) {
  if (!/^\/__l5e\/assets-v1\/[a-f0-9-]+\/[A-Za-z0-9_.-]+$/.test(pointer.url)) {
    throw new Error(`Invalid asset path: ${pointer.url}`);
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(new URL(pointer.url, assetOrigin), {
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const contentType = response.headers.get("content-type")?.split(";")[0];
      if (contentType !== pointer.content_type) {
        throw new Error(`Expected ${pointer.content_type}, received ${contentType}`);
      }
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length !== pointer.size) {
        throw new Error(`Expected ${pointer.size} bytes, received ${bytes.length}`);
      }
      return bytes;
    } catch (error) {
      if (attempt === 3) {
        throw new Error(`Cannot package ${pointer.original_filename}: ${error.message}`, {
          cause: error,
        });
      }
    }
  }
}

// Download outside the repository, then copy only complete, validated originals.
const stagingRoot = await mkdtemp(join(tmpdir(), "cloudflare-site-assets-"));
try {
  await readdir(clientRoot); // Refuse to run before Vite has built the client.
  const pointers = (await readdir(pointersRoot)).filter((name) => name.endsWith(".asset.json"));
  for (const name of pointers.sort()) {
    const pointer = JSON.parse(await readFile(join(pointersRoot, name), "utf8"));
    const bytes = await download(pointer);
    const stagedFile = join(stagingRoot, name);
    await writeFile(stagedFile, bytes);
    const destination = join(clientRoot, pointer.url.slice(1));
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(stagedFile, destination);
    console.log(`Packaged ${pointer.url} (${bytes.length} bytes)`);
  }
  console.log(`Cloudflare: ${pointers.length} original CDN assets included in dist/client.`);
} finally {
  await rm(stagingRoot, { recursive: true, force: true });
}
