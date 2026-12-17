// Product photos are stored as base64 text in assets/product-images so they can be
// committed through text-only tooling. Importing this module (astro.config.mjs does)
// writes the real .webp files into public/images/products before dev or build.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = join(root, 'assets/product-images');
const out = join(root, 'public/images/products');

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

let count = 0;
for (const file of (existsSync(src) ? walk(src) : []).filter((name) => name.endsWith('.b64'))) {
  const dest = join(out, relative(src, file).slice(0, -4));
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(readFileSync(file, 'utf8').trim(), 'base64'));
  count += 1;
}
console.log(`[product-images] decoded ${count} photos into public/images/products`);
