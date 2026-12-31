import { useRender } from "@base-ui/react/use-render";
import { cx } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { SelectorFillMark } from "./selector-fill-mark";
import { useSelectorFill } from "./use-selector-fill";

export type SidebarNavProps = ComponentPropsWithRef<"nav">;

export function SidebarNav({
  className,
  children,
  ref,
  ...props
}: SidebarNavProps) {
  const { containerRef, fillRef } = useSelectorFill();

  return useRender({
    defaultTagName: "nav",
    ref: ref ? [ref, containerRef] : containerRef,
    props: {
      "aria-label": "Primary",
      ...props,
      className: cx("relative flex flex-col", className),
      children: (
        <>
          <SelectorFillMark ref={fillRef} />
          {children}
        </>
      ),
    },
  });
}

export type SidebarNavGroupProps = ComponentPropsWithRef<"div">;

/** Spaces a run of items. */
export function SidebarNavGroup({ className, ...props }: SidebarNavGroupProps) {
  return (
    <div
      {...props}
      className={cx("flex flex-col gap-0.5 pointer-coarse:gap-1", className)}
    />
  );
}

export interface SidebarNavItemProps extends useRender.ComponentProps<"a"> {
  active?: boolean;
}

export function SidebarNavItem({
  active = false,
  className,
  ref,
  render,
  ...props
}: SidebarNavItemProps) {
  return useRender({
    defaultTagName: "a",
    ref,
    render,
    props: {
      ...props,
      "aria-current": active ? "page" : undefined,
      // The outline is inset, as the nav often scrolls in an area that would clip it.
      className: cx(
        "relative flex h-8 pointer-coarse:h-11 w-full items-center gap-2 pointer-coarse:gap-3 rounded-control px-3 text-control text-text-muted no-underline transition-colors duration-150 hover:not-aria-current:bg-surface-hover/50 hover:not-aria-current:text-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring aria-current:text-text fill-pending:aria-current:bg-surface-hover fill-pending:aria-current:ring fill-pending:aria-current:ring-border-strong motion-reduce:transition-none [&>svg]:size-4.5 pointer-coarse:[&>svg]:size-5",
        className,
      ),
    },
  });
}
