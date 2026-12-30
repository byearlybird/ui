import { readFileSync } from "node:fs";
import { Glob } from "bun";

// Runs as a macro, at bundle time. Module namespaces list their exports alphabetically, so the
// order the author wrote the stories in has to come from the source. A `?raw` glob would do, but
// Bun 1.5's dev server resolves it to undefined.
//
// Synchronous, as Bun 1.5.0's bundler often hangs on Linux when macros are async.
export function readStoryNames(): Record<string, string[]> {
  const directory = `${import.meta.dir}/previews`;
  const storyNames: Record<string, string[]> = {};
  for (const file of new Glob("*.preview.tsx").scanSync(directory)) {
    const source = readFileSync(`${directory}/${file}`, "utf8");
    storyNames[`./previews/${file}`] = Array.from(
      source.matchAll(/^export function (\w+)/gm),
      ([, name]) => name!,
    );
  }
  return storyNames;
}
