import { Button as BaseButton } from "@base-ui/react/button";
import { Input as BaseInput } from "@base-ui/react/input";
import { cva, cx } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";

export interface InputProps extends Omit<BaseInput.Props, "className"> {
  className?: string;
}

export function Input({ className, ...props }: InputProps) {
  return (
    <BaseInput
      {...props}
      data-slot="input"
      className={cx(
        "min-h-8 pointer-coarse:min-h-11 w-full min-w-0 rounded-input border border-border bg-surface-hover px-4 text-body text-text caret-accent [&[type=password]]:[font-size-adjust:0.35] transition-colors duration-150 ease-out motion-reduce:transition-none placeholder:text-text-placeholder data-disabled:placeholder:text-text-disabled hover:not-data-disabled:border-border-strong focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring aria-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-fill-disabled data-disabled:text-text-disabled data-invalid:border-danger",
        className,
      )}
    />
  );
}

export type InputGroupProps = ComponentPropsWithRef<"div">;

export function InputGroup({ children, className, ...props }: InputGroupProps) {
  return (
    <div
      {...props}
      data-slot="input-group"
      className={cx(
        "flex min-h-8 pointer-coarse:min-h-11 w-full min-w-0 items-center overflow-hidden rounded-input border border-border bg-surface-hover text-body text-text transition-colors duration-150 ease-out motion-reduce:transition-none focus-within:border-accent focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus-ring hover:not-has-[[data-slot=input][data-disabled]]:border-border-strong has-[[data-slot=input][aria-invalid=true]]:border-danger has-[[data-slot=input][data-disabled]]:cursor-not-allowed has-[[data-slot=input][data-disabled]]:bg-fill-disabled has-[[data-slot=input][data-disabled]]:text-text-disabled has-[[data-slot=input][data-invalid]]:border-danger",
        // The group draws the border, fill and ring, so the input inside drops its own,
        // and its height, which the border would add to. These child
        // selectors outrank the input's classes.
        "*:data-[slot=input]:min-h-0 *:data-[slot=input]:self-stretch *:data-[slot=input]:min-w-0 *:data-[slot=input]:flex-1 *:data-[slot=input]:rounded-none [&>[data-slot=icon]+[data-slot=input]]:ps-2 *:data-[slot=input]:border-0 *:data-[slot=input]:bg-transparent *:data-[slot=input]:outline-0 *:data-[slot=input]:transition-none *:data-[slot=input]:focus-visible:outline-0 [&>[data-slot=input][data-disabled]]:bg-transparent",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type InputIconProps = ComponentPropsWithRef<"span">;

export function InputIcon({ children, className, ...props }: InputIconProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      data-slot="icon"
      className={cx(
        "pointer-events-none ms-4 inline-flex size-[1em] flex-none items-center justify-center leading-none text-current [&>svg]:size-full",
        className,
      )}
    >
      {children}
    </span>
  );
}

const inputActionVariants = cva(
  "touch-target me-1 inline-flex h-6 min-w-6 shrink-0 items-center justify-center gap-1 rounded-input pointer-coarse:h-8 pointer-coarse:min-w-8 text-label font-medium pop outline-none disabled:cursor-not-allowed [&>svg]:size-4",
  {
    variants: {
      intent: {
        ghost:
          "px-1.5 pointer-coarse:px-2 text-text-muted hover:bg-surface hover:text-text focus-visible:bg-surface focus-visible:text-text disabled:text-text-disabled disabled:hover:bg-transparent",
        primary:
          "bg-action px-3 pointer-coarse:px-4 text-on-action hover:bg-action-hover focus-visible:bg-action-hover disabled:bg-fill-disabled disabled:text-text-disabled",
      },
    },
    defaultVariants: {
      intent: "ghost",
    },
  },
);

export interface InputActionProps
  extends
    Omit<BaseButton.Props, "className">,
    VariantProps<typeof inputActionVariants> {
  className?: string;
}

/**
 * The group already draws the focus ring, so the action marks focus with its fill instead of a
 * second ring the group's clipping would cut off.
 */
export function InputAction({
  className,
  intent,
  type = "button",
  ...props
}: InputActionProps) {
  return (
    <BaseButton
      {...props}
      type={type}
      data-slot="action"
      className={inputActionVariants({ intent, className })}
    />
  );
}

export interface TextareaProps extends Omit<
  BaseInput.Props,
  "className" | "render"
> {
  className?: string;
  rows?: number;
}

export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  return (
    <BaseInput
      {...props}
      data-slot="textarea"
      render={<textarea rows={rows} />}
      className={cx(
        // A pill radius would balloon on a tall box. `field` is more than half of a
        // single row's height, so the browser clamps it and one row is still a pill,
        // like `Input`.
        "block min-h-10 w-full min-w-0 resize-y rounded-field border border-border bg-surface-hover px-4 py-2 pointer-coarse:py-2.25 text-body text-text caret-accent transition-colors duration-150 ease-out motion-reduce:transition-none placeholder:text-text-placeholder data-disabled:placeholder:text-text-disabled hover:not-data-disabled:border-border-strong focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring aria-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-fill-disabled data-disabled:text-text-disabled data-invalid:border-danger",
        className,
      )}
    />
  );
}
