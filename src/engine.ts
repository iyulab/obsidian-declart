import * as glue from './wasm/declart_wasm_bg.js';

export interface Engine {
  render(input: string, theme: string, width?: number, transparent?: boolean): string;
  /** Text equivalent of a declaration; throws on an invalid declaration. */
  describe(input: string): string;
  themes(): string[];
}

/** Instantiates the WebAssembly module synchronously from its bytes and returns the engine. */
export function createEngine(wasmBytes: BufferSource): Engine {
  const module = new WebAssembly.Module(wasmBytes);
  // wasm-bindgen's "bundler" glue imports itself under this name; the module's exports are handed
  // back to the glue, then its start function initializes the externref table.
  const instance = new WebAssembly.Instance(module, { './declart_wasm_bg.js': glue });
  glue.__wbg_set_wasm(instance.exports);
  (instance.exports.__wbindgen_start as () => void)();
  return {
    render: (input, theme, width, transparent) => glue.render(input, theme, width, transparent),
    describe: (input) => glue.describe(input),
    themes: () => glue.themes().split(','),
  };
}
