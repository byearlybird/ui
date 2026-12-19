# @byearlybird/ui

Early Bird's shared visual identity: a Tailwind v4 token layer, the base resets
every app starts from, and the React primitives built on top of them.

```css
/* the app's index.css */
@import "@byearlybird/ui/fonts.css";
@import "@byearlybird/ui/theme.css";
```

The theme brings in Tailwind and points Tailwind at the library's classes.
It is source for the app's own Tailwind build, not precompiled CSS.
`fonts.css` loads Karla; an app with its own font leaves it out and sets
`--font-sans` (see [Theme](docs/theme.md#overriding-tokens)).

## Development

```bash
bun install
bun run dev          # the component demo at http://localhost:3000
bun run typecheck
bun run build        # the package in dist/ and the demo as a static site in out/
```

- `src/`: the published library. Export new components from `src/index.ts`.
- `src/theme.css`: tokens, base resets and utilities.
- `demo/`: the demo app and its previews, not published.
- `docs/`: the theme and component reference.

### Writing a preview

Each component has one file in `demo/previews`, named after its source file:
`segmented-control.tsx` is previewed by `segmented-control.preview.tsx`. The
demo finds them by that suffix; restart `bun run dev` to pick up a new file or
a new story.

Every exported function is one story, rendered in the order it is written:

```tsx
import { Button } from "@byearlybird/ui";

export function Intents() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button intent="secondary">Secondary</Button>
    </div>
  );
}
```

- Name stories in PascalCase; `WithIcons` is titled "With icons".
- Declare them as `export function`, which is how the demo finds their order.
- Import from `@byearlybird/ui`, as an app would, not from `src`.
- Show states side by side rather than behind controls -- a story is a
  fixed arrangement, so put the disabled and invalid cases on the page.

## Releasing

Pushing a version tag publishes the package to npm through
`.github/workflows/publish.yml`:

```bash
npm version patch          # or minor, major: bumps, commits and tags
git push --follow-tags
```

The workflow signs in with npm trusted publishing, so there is no token. npm's
settings for the package must name `byearlybird/ui`, `publish.yml` and the
`npm` environment.

## Reference

- [Theme](docs/theme.md): the tokens for colors, type, radii and layers, and
  each app's hue.
- [Primitives](docs/primitives.md): every component family and the rules for
  composing them.

## License

[Mozilla Public License 2.0](LICENSE).
