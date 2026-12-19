import { Glob } from "bun";

// Runs as a macro, at bundle time. Module namespaces list their exports alphabetically, so the
// order the author wrote the stories in has to come from the source. A `?raw` glob would do, but
// Bun 1.5's dev server resolves it to undefined.
export async function readStoryNames(): Promise<Record<string, string[]>> {
  const directory = `${import.meta.dir}/previews`;
  const storyNames: Record<string, string[]> = {};
  for await (const file of new Glob("*.preview.tsx").scan(directory)) {
    const source = await Bun.file(`${directory}/${file}`).text();
    storyNames[`./previews/${file}`] = Array.from(
      source.matchAll(/^export function (\w+)/gm),
      ([, name]) => name!,
    );
  }
  return storyNames;
}
