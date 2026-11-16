// Types for the JS glue copied from @iyulab/declart-web by copy-wasm.js (the package ships no
// declarations for this file). Only the members this plugin uses are declared.
export function render(input: string, theme: string, width?: number | null, transparent?: boolean | null): string;
export function describe(input: string): string;
export function themes(): string;
export function __wbg_set_wasm(exports: WebAssembly.Exports): void;
