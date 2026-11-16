// Copies the renderer (WebAssembly binary and its JS glue) from the published
// @iyulab/declart-web package into src/wasm/, where esbuild.js inlines it into main.js.
// The package is pinned in package.json; bump it to take a newer renderer.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const from = path.join(here, 'node_modules', '@iyulab', 'declart-web', 'wasm');
const to = path.join(here, 'src', 'wasm');
const files = ['declart_wasm_bg.js', 'declart_wasm_bg.wasm'];

fs.mkdirSync(to, { recursive: true });
for (const file of files) {
  const source = path.join(from, file);
  if (!fs.existsSync(source)) {
    console.error(`${source} not found. Run \`npm ci\` first.`);
    process.exit(1);
  }
  fs.copyFileSync(source, path.join(to, file));
}
