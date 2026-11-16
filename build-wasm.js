// Build script: wasm-pack (web target) -> src/wasm/
// The wasm binary is inlined into main.js by esbuild.js, since Obsidian installs
// only main.js, manifest.json and styles.css.
//
// The renderer crate is looked up in this order:
//   1. $DECLART_CRATE  (path to crates/declart-wasm of a declart checkout)
//   2. ../../crates/declart-wasm  (this package checked out inside the declart repository)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const crate = process.env.DECLART_CRATE
  ? path.resolve(process.env.DECLART_CRATE)
  : path.join(here, '..', '..', 'crates', 'declart-wasm');
const outDir = path.join(here, 'src', 'wasm');

if (!fs.existsSync(path.join(crate, 'Cargo.toml'))) {
  console.error(
    `Renderer crate not found at ${crate}.\n` +
      'Check out https://github.com/iyulab/declart and set DECLART_CRATE to its crates/declart-wasm directory.',
  );
  process.exit(1);
}

execFileSync('wasm-pack', ['build', crate, '--target', 'web', '--out-dir', outDir], {
  stdio: 'inherit',
});
