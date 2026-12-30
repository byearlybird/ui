import { useRender } from "@base-ui/react/use-render";
import { cva, cx } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";

const listRowVariants = cva(
  "-mx-2 flex items-center gap-4 rounded-detail px-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none",
  {
    variants: {
      ground: {
        bg: "active:bg-surface aria-current:bg-surface",
        surface: "active:bg-surface-hover aria-current:bg-surface-hover",
      },
    },
    defaultVariants: { ground: "bg" },
  },
);

export type ListRowProps = useRender.ComponentProps<"a"> &
  VariantProps<typeof listRowVariants>;

/**
 * In a card or a sheet, set `ground="surface"` so the pressed and current states still show.
 */
export function ListRow({
  ground,
  className,
  ref,
  render,
  ...props
}: ListRowProps) {
  return useRender({
    defaultTagName: "a",
    ref,
    render,
    props: { ...props, className: listRowVariants({ ground, className }) },
  });
}

export type ListRowLeadingProps = ComponentPropsWithRef<"span">;

export function ListRowLeading({ className, ...props }: ListRowLeadingProps) {
  return <span {...props} className={cx("shrink-0", className)} />;
}

export type ListRowContentProps = ComponentPropsWithRef<"span">;

/** Holds the row's text and draws the line under it, which starts after a `ListRowLeading`. */
export function ListRowContent({ className, ...props }: ListRowContentProps) {
  return (
    <span
      {...props}
      className={cx(
        "flex min-w-0 flex-1 flex-col gap-1 border-b border-border py-3",
        className,
      )}
    />
  );
}

export type ListRowTitleProps = ComponentPropsWithRef<"span">;

export function ListRowTitle({ className, ...props }: ListRowTitleProps) {
  return (
    <span
      {...props}
      className={cx("line-clamp-2 text-body font-medium text-text", className)}
    />
  );
}

export type ListRowMetaProps = ComponentPropsWithRef<"span">;

export function ListRowMeta({ className, ...props }: ListRowMetaProps) {
  return (
    <span
      {...props}
      className={cx("min-w-0 text-label text-text", className)}
    />
  );
}

const listRowDetailVariants = cva("text-text-muted", {
  variants: {
    lines: { 1: "truncate", 2: "line-clamp-2" },
  },
  defaultVariants: { lines: 1 },
});

export type ListRowDetailProps = ComponentPropsWithRef<"span"> &
  VariantProps<typeof listRowDetailVariants>;

export function ListRowDetail({
  lines,
  className,
  ...props
}: ListRowDetailProps) {
  return (
    <span {...props} className={listRowDetailVariants({ lines, className })} />
  );
}
