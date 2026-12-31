import { Button as BaseButton } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-button whitespace-nowrap select-none pop touch-target focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:text-text-disabled [&>svg]:size-4",
  {
    variants: {
      intent: {
        danger:
          "bg-danger-fill text-on-danger hover:bg-danger-hover disabled:bg-fill-disabled disabled:hover:bg-fill-disabled",
        ghost:
          "text-text-muted hover:bg-surface-hover hover:text-text disabled:hover:bg-transparent disabled:hover:text-text-disabled",
        "outline-danger":
          "border border-danger-border text-danger hover:bg-surface-hover disabled:border-border disabled:hover:bg-transparent",
        primary:
          "bg-action text-on-action hover:bg-action-hover disabled:bg-fill-disabled disabled:hover:bg-fill-disabled",
        secondary:
          "border border-border bg-surface text-text hover:border-border-strong hover:bg-surface-hover disabled:bg-fill-disabled disabled:hover:border-border disabled:hover:bg-fill-disabled",
      },
      size: {
        default:
          "h-8 px-4 text-control pointer-coarse:h-11 pointer-coarse:px-6",
        fab: "size-15 shrink-0 p-0 shadow-float [&>svg]:size-6",
        icon: "size-8 shrink-0 p-0 pointer-coarse:size-10",
        "icon-sm": "size-7 shrink-0 p-0 pointer-coarse:size-8 [&>svg]:size-3.5",
        sm: "h-7 px-3 text-label pointer-coarse:h-9 pointer-coarse:px-4",
        // As tall as a line of text, to sit in a header row without making it taller.
        xs: "h-6 px-3 text-label",
      },
    },
    defaultVariants: {
      intent: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    Omit<BaseButton.Props, "className" | "size">,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

export function Button({
  className,
  intent,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      {...props}
      type={type}
      className={buttonVariants({ intent, size, className })}
    />
  );
}

export type ButtonLinkProps = useRender.ComponentProps<"a"> &
  VariantProps<typeof buttonVariants>;

/**
 * A link that looks like a `Button`, for going somewhere rather than doing something. A `Button`
 * that renders an `<a>` is still announced as a button.
 */
export function ButtonLink({
  className,
  intent,
  ref,
  render,
  size,
  ...props
}: ButtonLinkProps) {
  return useRender({
    defaultTagName: "a",
    ref,
    render,
    props: {
      ...props,
      className: buttonVariants({ intent, size, className }),
    },
  });
}
