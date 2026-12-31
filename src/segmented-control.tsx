import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { cva, cx } from "class-variance-authority";
import { createContext, use } from "react";
import { SelectorFillMark } from "./selector-fill-mark";
import { useFillDrag } from "./use-fill-drag";
import { useSelectorFill } from "./use-selector-fill";

type Intent = "primary" | "secondary";
type Size = "md" | "sm";

const GroupContext = createContext<{ intent: Intent; size: Size }>({
  intent: "primary",
  size: "md",
});

const ITEM_SLOT = "segmented-control-item";

export interface SegmentedControlProps<Value> extends Omit<
  BaseRadioGroup.Props<Value>,
  "className"
> {
  intent?: Intent;
  size?: Size;
  className?: string;
}

export function SegmentedControl<Value>({
  intent = "primary",
  size = "md",
  className,
  ref,
  children,
  ...props
}: SegmentedControlProps<Value>) {
  const { containerRef, fillRef, ...fill } = useSelectorFill(
    `[data-slot="${ITEM_SLOT}"][data-checked]`,
  );
  const dragHandlers = useFillDrag(fill, {
    itemSlot: ITEM_SLOT,
    isCurrent: (item) => item.hasAttribute("data-checked"),
  });

  return (
    <GroupContext value={{ intent, size }}>
      <BaseRadioGroup
        {...props}
        {...dragHandlers}
        ref={(node: HTMLDivElement | null) => {
          containerRef.current = node;
          if (typeof ref === "function") return ref(node);
          if (ref) ref.current = node;
        }}
        className={cx(
          "relative inline-flex touch-pan-y rounded-control gap-0.5 border border-border bg-surface p-0.5",
          size === "md" && "pointer-coarse:gap-1 pointer-coarse:p-1",
          className,
        )}
      >
        <SelectorFillMark
          ref={fillRef}
          tone={intent === "primary" ? "action" : "quiet"}
          className="transition-[scale] duration-150 ease-out motion-safe:in-data-held:scale-105"
        />
        {children}
      </BaseRadioGroup>
    </GroupContext>
  );
}

const segmentedControlItemVariants = cva(
  "touch-target inline-flex items-center justify-center gap-2 rounded-control text-label font-medium whitespace-nowrap text-text-muted transition-colors duration-150 select-none not-in-data-held:hover:not-data-checked:not-data-disabled:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring data-disabled:cursor-not-allowed data-disabled:text-text-disabled motion-reduce:transition-none [&>svg]:size-4",
  {
    variants: {
      intent: {
        primary:
          "not-in-data-held:data-checked:text-on-action data-targeted:text-on-action fill-pending:data-checked:bg-action",
        secondary:
          "not-in-data-held:data-checked:text-text data-targeted:text-text fill-pending:data-checked:bg-surface-hover fill-pending:data-checked:ring fill-pending:data-checked:ring-border-strong",
      },
      size: {
        md: "h-6.5 px-3 pointer-coarse:h-8 pointer-coarse:px-4",
        sm: "h-5.5 px-3 pointer-coarse:h-7",
      },
    },
  },
);

export interface SegmentedControlItemProps extends Omit<
  BaseRadio.Root.Props,
  "className"
> {
  className?: string;
}

export function SegmentedControlItem({
  className,
  ...props
}: SegmentedControlItemProps) {
  const { intent, size } = use(GroupContext);
  return (
    <BaseRadio.Root
      {...props}
      data-slot={ITEM_SLOT}
      className={segmentedControlItemVariants({ intent, size, className })}
    />
  );
}
