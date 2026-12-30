// Runs as a macro, at bundle time. Not a `text` import: `index.css` imports these files too, and
// Bun 1.5's dev server drops the text copy when one is edited.
export function readThemeCss(theme: string): Promise<string> {
  return Bun.file(`${import.meta.dir}/themes/${theme}.css`).text();
}
