import { ScrollArea, ScrollAreaViewport } from "@byearlybird/ui";

const paragraphs = Array.from({ length: 12 }, (_, index) => index + 1);

export function Vertical() {
  return (
    <ScrollArea className="h-64 max-w-md rounded-content border border-border bg-surface">
      <ScrollAreaViewport className="p-5">
        <div className="flex flex-col gap-4 text-body text-text-muted">
          {paragraphs.map((n) => (
            <p key={n}>
              Paragraph {n}. The bar appears while this scrolls and fades once
              it stops; moving the pointer onto its edge brings it back.
            </p>
          ))}
        </div>
      </ScrollAreaViewport>
    </ScrollArea>
  );
}

export function FillsAColumn() {
  return (
    <div className="flex h-64 max-w-md flex-col rounded-content border border-border bg-surface">
      <p className="shrink-0 border-b border-border px-5 py-3 text-caption font-medium text-text-muted uppercase">
        Header stays put
      </p>
      <ScrollArea className="flex-1">
        <ScrollAreaViewport className="p-5">
          <div className="flex flex-col gap-4 text-body text-text-muted">
            {paragraphs.map((n) => (
              <p key={n}>
                Row {n} of a list that scrolls under a fixed header.
              </p>
            ))}
          </div>
        </ScrollAreaViewport>
      </ScrollArea>
    </div>
  );
}

export function BothWays() {
  return (
    <ScrollArea
      orientation="both"
      className="h-64 max-w-md rounded-content border border-border bg-surface"
    >
      <ScrollAreaViewport className="p-5">
        <div className="flex w-max flex-col gap-4 text-body text-text-muted">
          {paragraphs.map((n) => (
            <p key={n}>
              Row {n} is one long line, wider than the area, so there is a bar
              along the bottom for it as well as the one at the side.
            </p>
          ))}
        </div>
      </ScrollAreaViewport>
    </ScrollArea>
  );
}
