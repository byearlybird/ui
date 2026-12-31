import { readFileSync } from "node:fs";

// Runs as a macro, at bundle time. Not a `text` import: `index.css` imports these files too, and
// Bun 1.5's dev server drops the text copy when one is edited. Synchronous, for the reason in
// `story-names.ts`.
/** A theme the package exports. It is written in `@theme`, which can't be switched while running. */
export function readPackageThemeCss(theme: string): string {
  return readFileSync(`${import.meta.dir}/../src/themes/${theme}.css`, "utf8");
}

export function readThemeCss(theme: string): string {
  return readFileSync(`${import.meta.dir}/themes/${theme}.css`, "utf8");
}
