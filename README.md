# @byearlybird/ui

Early Bird's shared visual identity: a Tailwind v4 token layer, the base resets
every app starts from, and the React primitives built on top of them.

```css
/* the app's index.css */
@import "@byearlybird/ui/theme.css";
```

The theme brings in Tailwind and the Karla font, and points Tailwind at the
library's classes. It is source for the app's own Tailwind build, not
precompiled CSS.

## Development

```bash
bun install
bun run dev          # the component demo at http://localhost:3000
bun run typecheck
bun run build        # the package in dist/ and the demo as a static site in out/
bun publish          # builds the package first
```

- `src/`: the published library. Export new components from `src/index.ts`.
- `src/theme.css`: tokens, base resets and utilities.
- `demo/`: the demo app and its previews, not published.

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

## The palette is closed

`--color-*: initial` drops Tailwind's stock colors, so `bg-white` and
`text-red-500` do not compile. Only the semantic tokens below exist. Add a token
here rather than reaching for a raw value at a usage site.

| Group  | Tokens                                                                   |
| ------ | ------------------------------------------------------------------------ |
| Ground | `bg`, `surface`, `surface-hover`, `border`, `border-strong`, `scrim`     |
| Text   | `text`, `text-muted`, `text-disabled`, `on-fill`                         |
| Action | `action`, `action-hover`, `fill-disabled`, `focus-ring`                  |
| Status | `accent`, `info`, `danger`, `success` — each with `-hover` and `-border` |
| Fill   | `accent-fill`                                                            |
| Layer  | `vellum`, `vellum-flush`, `vellum-opaque`, `vellum-edge`                 |

Every token also has a light value. No light accent reads both as text on the
page and as a fill under `on-fill`, so fill with `accent-fill`, never `accent`.
In light mode that fill reaches only 3:1 under `on-fill`, enough for icons and
large text but not small text.

The type scale (`text-display`, `text-title`, `text-heading`, `text-subhead`,
`text-body`, `text-label`, `text-control`, `text-caption`, `text-micro`) carries
its own line-height, letter-spacing, and weight, so it needs no companion
utilities.
Karla, set on the root as `font-sans`, for all text. A screen's large title
(`page-title`, the title scale in `font-title`) and the welcome wordmark use
`--font-title`, Karla unless an app sets its own in its `@theme`, as Plates
does with Fraunces. Three radii:
`rounded-content` for surfaces such as cards, sheets and menus, `rounded-detail`
for small things inside them such as checkboxes and highlighted rows, and
`rounded-control` for buttons and fields.

The layers follow stationery, and `theme.css` says why by the tokens. Use the
`vellum` and `vellum-flush` utilities for the material (tint and blur
together), and `shadow-float` or `shadow-lifted` for the two heights above
the page.

The theme follows the system: dark by default, and a light palette when the
system prefers light. There is no in-app switch.

Each app has its own hue, set by `data-app` on `<html>`: Notebook keeps the
default yellow (tangerine in light mode, where a yellow can't be read) and
`plates` is a soft green. The
hue replaces only the accent tokens; the neutrals are plain greys in every app.
A component never needs to know which app it is in.

## Primitives

```tsx
import { Button, Input, InputGroup, InputIcon } from "@byearlybird/ui";

<Button intent="secondary" size="sm" onClick={save}>
  Save
</Button>;

<InputGroup>
  <InputIcon>
    <MagnifyingGlassIcon />
  </InputIcon>
  <Input aria-label="Search" placeholder="Search" type="search" />
</InputGroup>;
```

Primitives wrap [Base UI](https://base-ui.com) and carry only token classes, so
they inherit the palette rather than restating it.

`Button` takes `intent` (primary, secondary, ghost, outline-danger, danger) and
`size` (default, sm, icon, icon-sm, fab). `fab` is the round floating button for
a screen's main action; the page positions it. Both are string unions rather than
booleans -- add a variant here before reaching for a flag at a call site.

`Input` stands alone for a bare field. Adornments go through `InputGroup`, which
takes over the border, radius, and focus ring and strips the same chrome off the
input inside it, so the assembly reads as one control instead of a box within a
box. It finds those parts by `data-slot`, which is why they pair with each other
rather than with arbitrary children. `InputIcon` is decoration only -- inert and
hidden from assistive tech, so the input still needs its own label.
`InputAction` is the trailing button (a clear, a submit, a chevron); `Textarea`
is the multi-line field, styled like `Input` but outside the group.

The rest of the set, each a flat family of parts:

| Family           | Parts                                                                                                                                                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Field            | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`                                                                                                                                                                                         |
| Dialog           | `Dialog`, `DialogTrigger`, `DialogPopup`, `DialogTitle`, `DialogDescription`, `DialogClose`, `DialogCloseButton`                                                                                                                                |
| Drawer           | `Drawer` (`side`: left, right, bottom), `DrawerTrigger`, `DrawerPopup` (`bar`: a top bar with the title and a back button), `DrawerTitle`, `DrawerDescription`, `DrawerCloseButton`, `DrawerFooter` (a form's actions, kept above the keyboard) |
| Sheet            | `Sheet` (`title`, `titleAccessory`, `titleLeading`, `titleDisplay`: large, or inline in the top bar): a `Drawer` from the bottom, or from the right on desktop, padded clear of `--safe-bottom`                                                 |
| SearchPalette    | `SearchPalette` (`label`, `search`, `items` already filtered, `itemKey`, `renderItem`, `onChoose`): a search over the app near the top of the screen, its results walked with the arrow keys                                                    |
| Menu             | `Menu`, `MenuTrigger`, `MenuPopup`, `MenuItem` (`intent`: default, danger), `MenuSeparator`                                                                                                                                                     |
| Collapsible      | `Collapsible`, `CollapsibleTrigger` (a caption-sized heading with a turning caret), `CollapsiblePanel` (its height animates)                                                                                                                    |
| Select           | `Select`, `SelectTrigger`, `SelectValue`, `SelectPopup`, `SelectItem`                                                                                                                                                                           |
| Combobox         | `Combobox`, `ComboboxInput`, `ComboboxPopup`, `ComboboxEmpty`, `ComboboxList`, `ComboboxItem`                                                                                                                                                   |
| Choices          | `Checkbox`, `RadioGroup`, `Radio`, `Switch`                                                                                                                                                                                                     |
| SegmentedControl | `SegmentedControl`, `SegmentedControlItem` (`intent` on the control: primary, secondary)                                                                                                                                                        |
| ToggleButton     | `ToggleButton` (`intent`: neutral, primary, accent, ghost)                                                                                                                                                                                      |
| ToggleGroup      | `ToggleGroup`, `ToggleGroupItem`                                                                                                                                                                                                                |
| TextButton       | `TextButton` (`tone`: info, muted): a button that reads as a link, in or beside a line of text                                                                                                                                                  |
| Badge            | `Badge`                                                                                                                                                                                                                                         |
| Chip             | `Chip` (`tone`: neutral, success, info, danger): a short reading, such as a score with its icon                                                                                                                                                 |
| Message          | `Message` (`tone`: danger, muted): a line that reports on what the user did, read out when it appears                                                                                                                                           |
| Card             | `Card` (`elevation`: flat, raised; `interaction`: static, pressable), `CardImage`, `CardHeader`, `CardTitle`, `CardContent`                                                                                                                     |
| Stat             | `Stat` (`label`, `value`, `detail`): one figure in a summary                                                                                                                                                                                    |
| LineChart        | `LineChart` (`values` with `null` for gaps, `min`, `max`, `ticks`, `band`, `startLabel`, `endLabel`)                                                                                                                                            |
| Slider           | `Slider` (`min`, `max`, `target`): a rating on a short scale of whole steps, each numbered under the track                                                                                                                                      |
| ResizeHandle     | `ResizeHandle` (`label`, `widthPx`, `minWidthPx`, `maxWidthPx`, `defaultWidthPx`, `onWidthChange`): the dragged right edge of a positioned panel; arrow keys step it, a double-click resets it                                                  |
| TabBar           | `TabBar`, `TabBarItem` (`active`; `render` a link)                                                                                                                                                                                              |
| SidebarNav       | `SidebarNav`, `SidebarNavItem` (`active`; `render` a link)                                                                                                                                                                                      |
| ListRow          | `ListRow` (`title`, `meta`, `detail`, `detailLines`, `leading`, `ground`: bg, surface; `render` a link)                                                                                                                                         |
| Activity         | `Thinking`, `Working`                                                                                                                                                                                                                           |
| Tooltip          | `Tooltip` (`label`, `shortcut`; wraps its trigger), `TooltipProvider`                                                                                                                                                                           |

Roots, triggers, and closes are Base UI's own parts, unstyled. Give a trigger a
look by rendering a `Button` through it rather than restyling it:

```tsx
<Dialog>
  <DialogTrigger render={<Button intent="secondary" />}>Delete</DialogTrigger>
  <DialogPopup>
    <DialogCloseButton />
    <DialogTitle>Delete entry?</DialogTitle>
    <DialogDescription>This can't be undone.</DialogDescription>
    <DialogClose render={<Button intent="danger" />}>Delete</DialogClose>
  </DialogPopup>
</Dialog>
```

Each `*Popup` bundles the portal, backdrop or positioner, and panel, since those
always travel together. `Checkbox`, `Radio`, and `Switch` are the control alone:
label one by wrapping it in a `<label>` or placing it in a `Field`.

`TabBar` (phones) and `SidebarNav` (wide screens) mark the current page with
one fill that springs between items, read from `aria-current` after each
render, so a route change is all it takes. `SegmentedControl` does the same
for its checked segment. On `TabBar` and `SegmentedControl` a press also picks
the fill up onto the pressed item, and sliding sideways has it follow the
pointer; on release it settles on the nearest item and clicks it, so a link
navigates and a segment is chosen as on a tap. With reduced motion the
fill jumps instead.

`Thinking` and `Working` are the in-progress states, each a hand-drawn pen mark
in `accent` that draws, rests, and lifts, one line of text tall. `Thinking`, a
coil bent into a ring, is for working out an answer; `Working`, a scribble, is
for doing something -- searching, reading, writing. Give either the words for
what is happening -- `<Working>Reading your notes</Working>` -- and it is
announced as a status; on its own it reads as its name. Size one by setting the
text size on it, not the mark. With reduced motion the mark stays drawn and
pulses.

Two rules keep them composable, carried over from the design they came from:

- Compose class names with `cx` from `class-variance-authority`. Never build them
  with template literals, `+`, or `join`.
- Write classes inline at the usage site. When a definition needs reusing, reach
  for `cva`; do not extract bare strings into constants like `inputClassName`.

`className` is a plain string on every primitive. Base UI also accepts a
function of state there, but the primitives narrow it away: style a state
through the data attribute Base UI sets for it (`data-checked:`,
`data-disabled:`, `data-popup-open:`) so it stays readable on the element.

## License

[Mozilla Public License 2.0](LICENSE).
