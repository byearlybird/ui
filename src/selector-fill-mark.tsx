import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { Ref } from "react";

const selectorFillMarkVariants = cva(
  "pointer-events-none absolute top-0 left-0",
  {
    variants: {
      tone: {
        quiet: "rounded-control bg-surface-hover ring-1 ring-border-strong",
        accent: "rounded-control bg-accent-fill/15",
        action: "rounded-control bg-action",
        underline: "border-b-2 border-text",
      },
    },
    defaultVariants: { tone: "quiet" },
  },
);

export interface SelectorFillMarkProps extends VariantProps<
  typeof selectorFillMarkVariants
> {
  ref: Ref<HTMLSpanElement>;
  className?: string;
}

/**
 * Render it as the container's first child and give the items `relative` so they paint above it.
 * It is hidden until `useSelectorFill` places it, so the current item repeats its look under
 * `fill-pending:`.
 */
export function SelectorFillMark({
  ref,
  tone,
  className,
}: SelectorFillMarkProps) {
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="selector-fill"
      hidden
      className={selectorFillMarkVariants({ tone, className })}
    />
  );
}
