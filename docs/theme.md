# Theme

The tokens: colors, type, radii, layers and each app's hue. Part of [`@byearlybird/ui`](../README.md).

## Apps and websites

`@byearlybird/ui/theme.css` is the look: tokens, resets and utilities. Everything
that uses the library imports it.

`@byearlybird/ui/app.css` makes the window an app's frame, and an app imports it
after the theme. The document never scrolls, so each view owns its scrolling
regions, and text can't be selected unless it has `select-text`. A website, such
as documentation, leaves it out.

## Themes

A theme is a set of colors. `theme.css` brings in Finch, the default. An app that
wants another imports it next:

```css
@import "@byearlybird/ui/theme.css";
@import "@byearlybird/ui/themes/starling.css";
@import "@byearlybird/ui/app.css";
```

| Theme    | Look                                                                      |
| -------- | ------------------------------------------------------------------------- |
| Finch    | Greys with a hint of sage, ink actions, a thistle accent and yellow fills |
| Starling | Blue-grey and midnight, teal actions that turn violet, and yellow fills   |

An app can import `themes/finch.css` too, to stay on Finch if the default changes.
Its own `@theme` still comes last, and overrides either. A theme sets every token
`finch.css` does, so a token added there is added to each.

## The palette is closed

`--color-*: initial` drops Tailwind's stock colors, so `bg-white` and
`text-red-500` do not compile. Only the semantic tokens below exist. Add a token
here rather than reaching for a raw value at a usage site.

| Group  | Tokens                                                                   |
| ------ | ------------------------------------------------------------------------ |
| Ground | `bg`, `surface`, `surface-hover`, `border`, `border-strong`, `scrim`     |
| Text   | `text`, `text-muted`, `text-disabled`, `text-placeholder`                |
| Action | `action`, `action-hover`, `action-mark`, `fill-disabled`, `focus-ring`   |
| Status | `accent`, `info`, `danger`, `success` — each with `-hover` and `-border` |
| Fill   | `accent-fill`, `danger-fill`                                             |
| On     | `on-fill`, `on-action`, `on-accent`, `on-danger`                         |
| Layer  | `vellum`, `vellum-flush`, `vellum-opaque`, `vellum-edge`                 |

Every color is one `light-dark(light, dark)` value, so a token has both modes
in one place. No light accent reads both as text on the
page and as a fill, so fill with `accent-fill`, never `accent`.
The default fill is a bright yellow in both modes, with ink (`on-accent`) on it.
It is faint against a light page, so don't use it for a bare shape or a line that
has to be seen by itself.

Put `on-action`, `on-accent` and `on-danger` on their own fills. `on-action` and
`on-danger` are `on-fill` unless an app sets them, which it should do when its
fills can't share one tone. `on-accent` is ink, for the yellow.

Two more follow another token until an app sets them. `action-mark` is `action`
as a bare shape, such as a radio's dot or a slider's thumb, and has to stand out
from the page by itself. `danger-fill` is `danger` as a fill, with `danger-hover`
as its hover.

`text-placeholder` is `text-disabled` unless an app sets it, which it should do
if its placeholders have to be easy to read.

The type scale (`text-display`, `text-title`, `text-heading`, `text-subhead`,
`text-body`, `text-label`, `text-control`, `text-caption`, `text-micro`) carries
its own line-height, letter-spacing, and weight, so it needs no companion
utilities.
Schibsted Grotesk, set on the root as `font-sans`, for all text but large
titles, and Geist Mono (`font-mono`) for code. The theme names them but does not
load them: the app loads them itself (for example with
`@fontsource-variable/schibsted-grotesk` and `@fontsource-variable/geist-mono`), or sets its
own `--font-sans` and `--font-mono`. Unloaded, code falls back to the system's
monospace face. A screen's large title
(`page-title`, the title scale in `font-title`) and the welcome wordmark use
`--font-title`, Besley unless an app sets its own in its `@theme`, as Plates
does with Fraunces. Five radii:
`rounded-overlay` for sheets and dialogs, `rounded-content` for surfaces such as
cards and menus, `rounded-detail`
for small things inside them such as checkboxes and highlighted rows,
`rounded-control` for controls, and `rounded-field` for a control too
tall to be a pill, such as a textarea or the search palette.

Three more follow `control` until an app sets them: `rounded-button` for buttons
and toggle buttons, `rounded-input` for inputs and select triggers, and
`rounded-toggle` for switches, radios and sliders. The rest, such as segmented
controls, navigation items, badges and chips, stay on `control`.

`--border-width` is the thickness of every border, divider and selector outline.
A bare `border` or `ring` uses it, so an app's own do too.

The layers follow stationery, and `theme.css` says why by the tokens. Use the
`vellum` and `vellum-flush` utilities for the material (tint and blur
together), and `shadow-float` or `shadow-lifted` for the two heights above
the page.

Controls smaller than 44px take the `touch-target` utility, which widens the
press area to 44px on a touch screen and leaves the look alone. Put it on an
app's own small controls too, with 44px between the centers of neighbors.

The theme follows the system: dark or light, as the system prefers. There is no
in-app switch, but an app can pin a mode for the whole page:

```css
@layer base {
  :root {
    color-scheme: light;
  }
}
```

Pin it in CSS, on `:root`. The build rewrites `light-dark()` for older
browsers, and that fallback reads only `color-scheme` set in a stylesheet. It
also picks the mode once, at the root, so a nested `color-scheme` does not
change the tokens.

## Overriding tokens

An app overrides a token in its own `@theme`, after the import. Give a color
both modes with `light-dark()`, or one value for both:

```css
@import "@byearlybird/ui/theme.css";

@theme {
  --color-accent: light-dark(#2f7a5c, #7fd1a8);
  --color-accent-fill: light-dark(#3b9a74, var(--color-accent));
  --color-on-accent: var(--color-on-fill);
  --color-action-hover: light-dark(#1f3d31, #cfeadd);
  --font-sans: "Inter Variable", ui-sans-serif, system-ui, sans-serif;
}
```

`accent-fill`, `on-accent` and `action-hover` have their own values, so an app that
changes the accent sets them too. Here `on-fill` goes back on the fill, in place of the ink
that suits the yellow.

A token can also be overridden on one part of the page, by setting the variable
on a wrapper:

```css
.promo {
  --color-accent: light-dark(#2f7a5c, #7fd1a8);
  --color-accent-fill: light-dark(#3b9a74, var(--color-accent));
  --color-on-accent: var(--color-on-fill);
  --color-action-hover: light-dark(#1f3d31, #cfeadd);
}
```

Shape, line and height work the same way, so a theme can be switched while the
app runs:

```css
[data-theme="poster"] {
  --border-width: 2px;
  --radius-button: 0;
  --shadow-float: 5px 5px 0 var(--color-text);
}
```

Set a whole theme on `:root`, not on a wrapper: dialogs, sheets, menus and other
popups render in `body`, outside it.

`focus-ring` and the `vellum` tones are made from other tokens, and work out
their value on the element that uses them, so they follow a wrapper's `accent`,
`bg` or `surface-hover` without being set again. They are formulas rather than
variables: override one in `@theme`, not by setting `--color-focus-ring`. For
the same reason, the `vellum` and `vellum-flush` utilities turn solid under
reduced transparency but `bg-vellum` does not, so use the utilities.

Finch's accent is two hues: a thistle for text, outlines and chart bands, and
a yellow, `accent-fill`, for small fills such as a switch. An app with a hue of its
own overrides the accent tokens in its own `@theme`, as
[Overriding tokens](#overriding-tokens) shows. Set `--color-accent-fill` and
`--color-on-accent` there too, or its switches stay yellow, and
`--color-action-hover`, which has a little of the thistle in it. The neutrals are
the theme's in every app.
A component never needs to know which app it is in.
