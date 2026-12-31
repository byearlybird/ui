import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cx } from "class-variance-authority";

export interface SwitchProps extends Omit<BaseSwitch.Root.Props, "className"> {
  className?: string;
}

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      {...props}
      className={cx(
        "touch-target inline-flex h-6 w-10 shrink-0 items-center rounded-toggle border border-border-strong p-0.5 transition-colors duration-150 hover:not-data-disabled:not-data-checked:border-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring data-checked:border-accent-fill data-checked:bg-accent-fill data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-fill-disabled motion-reduce:transition-none",
        className,
      )}
    >
      {/* Shrinks as the border grows, so it stays inside the track at both ends. */}
      <BaseSwitch.Thumb className="size-[calc(--spacing(5)-2*var(--border-width))] rounded-toggle bg-text transition-[translate,background-color] duration-150 data-checked:translate-x-4 data-checked:bg-on-accent data-disabled:bg-text-disabled motion-reduce:transition-none" />
    </BaseSwitch.Root>
  );
}
