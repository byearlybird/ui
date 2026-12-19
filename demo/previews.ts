import type { ComponentType } from "react";
import { readStoryNames } from "./story-names" with { type: "macro" };

const modules = import.meta.glob<Record<string, ComponentType>>(
  "./previews/*.preview.tsx",
  {
    eager: true,
  },
);

const storyNames = await readStoryNames();

interface Story {
  name: string;
  title: string;
  Component: ComponentType;
}

export interface Preview {
  slug: string;
  title: string;
  stories: Story[];
}

export const previews: Preview[] = Object.entries(modules)
  .map(([path, module]) => {
    const slug = path.slice(path.lastIndexOf("/") + 1, -".preview.tsx".length);

    return {
      slug,
      // `segmented-control` -> `SegmentedControl`, the name it is imported by.
      title: slug.replace(/(?:^|-)(\w)/g, (_, letter: string) =>
        letter.toUpperCase(),
      ),
      // The glob and the macro match the same files.
      stories: storyNames[path]!.map((name) => ({
        name,
        // `WithIcons` -> `With icons`.
        title: name.replace(
          /(?<=.)([A-Z])/g,
          (letter) => ` ${letter.toLowerCase()}`,
        ),
        Component: module[name]!,
      })),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));
