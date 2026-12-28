import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { createContext, use, useEffect, useRef } from "react";
import type { ComponentPropsWithRef } from "react";
import { SelectorFillMark } from "./selector-fill-mark";
import { useSelectorFill } from "./use-selector-fill";

type Variant = NonNullable<VariantProps<typeof navTabsVariants>["variant"]>;

const VariantContext = createContext<Variant>("underline");

const navTabsVariants = cva(
  "relative flex max-w-full shrink-0 overflow-x-auto overscroll-x-contain [scrollbar-width:none]",
  {
    variants: {
      variant: {
        underline: "gap-6 border-b border-border",
        pill: "gap-1",
      },
    },
  },
);

const navTabsItemVariants = cva(
  // The outline is inset, as the row clips anything outside it.
  "relative flex h-10 shrink-0 items-center gap-2 text-control whitespace-nowrap text-text-muted no-underline transition-colors duration-150 hover:not-aria-current:text-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none [&>svg]:size-4",
  {
    variants: {
      variant: {
        underline:
          "aria-current:text-text fill-pending:aria-current:inset-shadow-[0_-2px_var(--color-text)]",
        pill: "rounded-control px-4 hover:not-aria-current:bg-surface-hover aria-current:text-on-fill fill-pending:aria-current:bg-action",
      },
    },
  },
);

export interface NavTabsProps extends Omit<
  ComponentPropsWithRef<"nav">,
  "className"
> {
  /** `underline` for a page's main sections, `pill` for a choice within one. */
  variant?: Variant;
  className?: string;
}

/**
 * Links between views of one page, in a row that scrolls sideways when it runs out of room. To pick
 * a value rather than navigate, use `SegmentedControl`. Name it with `aria-label`.
 */
export function NavTabs({
  variant = "underline",
  className,
  children,
  ref,
  ...props
}: NavTabsProps) {
  const { containerRef, fillRef } = useSelectorFill();

  const nav = useRender({
    defaultTagName: "nav",
    ref: ref ? [ref, containerRef] : containerRef,
    props: {
      ...props,
      className: navTabsVariants({ variant, className }),
      children: (
        <>
          <SelectorFillMark
            ref={fillRef}
            tone={variant === "pill" ? "action" : "underline"}
          />
          {children}
        </>
      ),
    },
  });

  return <VariantContext value={variant}>{nav}</VariantContext>;
}

export interface NavTabsItemProps extends Omit<
  useRender.ComponentProps<"a">,
  "className"
> {
  active?: boolean;
  className?: string;
}

export function NavTabsItem({
  active = false,
  className,
  ref,
  render,
  ...props
}: NavTabsItemProps) {
  const variant = use(VariantContext);
  const itemRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (active && itemRef.current) scrollRowTo(itemRef.current);
  }, [active]);

  return useRender({
    defaultTagName: "a",
    ref: ref ? [ref, itemRef] : itemRef,
    render,
    props: {
      ...props,
      "aria-current": active ? "page" : undefined,
      className: navTabsItemVariants({ variant, className }),
    },
  });
}

/** Unlike `scrollIntoView`, it never scrolls the page as well. */
function scrollRowTo(item: HTMLElement) {
  const row = item.offsetParent;
  if (!row) return;
  const isInView =
    item.offsetLeft >= row.scrollLeft &&
    item.offsetLeft + item.offsetWidth <= row.scrollLeft + row.clientWidth;
  if (isInView) return;
  // Centered, so that the items on both sides show there is more.
  row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
}
