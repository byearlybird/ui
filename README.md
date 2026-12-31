# @byearlybird/ui

Early Bird's shared visual identity: a Tailwind v4 token layer, the base resets
every app starts from, and the React primitives built on top of them.

```css
/* the app's index.css */
@import "@byearlybird/ui/theme.css";
@import "@byearlybird/ui/app.css";
```

For the colors of another theme, import it after `theme.css` (see
[Themes](docs/theme.md#themes)).

`app.css` makes the window the app's frame. A website, whose document scrolls and
whose text can be selected, leaves it out (see
[Apps and websites](docs/theme.md#apps-and-websites)).

The theme brings in Tailwind and points Tailwind at the library's classes.
It is source for the app's own Tailwind build, not precompiled CSS.
The theme names Schibsted Grotesk and Besley but does not load them: the app
loads its fonts, and sets `--font-sans` and `--font-title` if it uses others (see
[Theme](docs/theme.md#overriding-tokens)).

## Development

```bash
bun install
bun run dev          # the component demo at http://localhost:3000
bun run typecheck
bun run build        # the package in dist/ and the demo as a static site in out/
```

- `src/`: the published library. Export new components from `src/index.ts`.
- `src/theme.css`: tokens, base resets and utilities.
- `src/themes/`: the colors. `theme.css` imports `finch.css`, the default.
- `src/app.css`: the base styles that make the window an app's frame.
- `demo/`: the demo app and its previews, not published.
- `docs/`: the theme and component reference.

### Trying a theme

The demo shows the components in each theme in `demo/themes`, one CSS file each,
which overrides the same tokens an app would. Import a new one in
`demo/index.css` and add it to the list in `demo/theme-controls.tsx`. The package's
own themes come from `src/themes`; restart `bun run dev` to see a change to
`starling.css`.

The sample pages, in `demo/samples`, are whole screens made of the components, to
judge a theme by. Add one to the list in `demo/samples.ts`.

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

## Deploying the demo

The demo is a static [Website](https://docs.railway.com/websites) on Railway, in
the `ui` project. A push to `main` deploys once the Check workflow passes.

`.railway/railway.ts` declares the project. Pushing doesn't apply a change to it;
the [Railway CLI](https://docs.railway.com/infrastructure-as-code) does, with
`railway config plan`, then `railway config apply`. A custom domain is added in
Railway, not in `railway.ts`.

To add an environment, such as `stage`:

1. Run `railway environment new stage --duplicate production`, which also
   copies what `railway.ts` can't declare, then `railway environment stage` to
   link it.
2. Plan and apply.
3. Generate a domain for `ui` in Railway, if it has none.
4. Run `railway environment production` to link production again.

## Releasing

Merging a version bump to `main` publishes it. Bump the version in a pull
request:

```bash
npm version minor --no-git-tag-version   # or patch, major
```

Once it merges, `.github/workflows/publish.yml` sees a version that npm doesn't
have yet, publishes it, and creates its `v` tag and GitHub release. Don't push
tags by hand.

The workflow signs in with npm trusted publishing, so there is no token. npm's
settings for the package must name `byearlybird/ui`, `publish.yml` and the
`npm` environment.

## Reference

- [Theme](docs/theme.md): the tokens for colors, type, radii and layers, and
  each app's hue.
- [Primitives](docs/primitives.md): every component family and the rules for
  composing them.

## License

[Apache License 2.0](LICENSE).
