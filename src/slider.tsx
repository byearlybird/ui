import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cx } from "class-variance-authority";
import { createContext, use, useMemo } from "react";
import type { ReactNode } from "react";

interface SliderRange {
  min: number;
  max: number;
  step: number;
}

const SliderContext = createContext<SliderRange | null>(null);

function useSliderRange(): SliderRange {
  const range = use(SliderContext);
  if (!range)
    throw new Error(
      "SliderBand and SliderScale must be rendered inside a Slider",
    );
  return range;
}

// The thumb's centre travels the whole control (`thumbAlignment` center), so a value sits at the
// same percentage on the track, the band and the scale.
function percentOf({ min, max }: SliderRange, value: number): number {
  return ((value - min) / (max - min)) * 100;
}

export interface SliderProps extends Omit<
  BaseSlider.Root.Props<number>,
  "className" | "children" | "min" | "max" | "step"
> {
  min: number;
  max: number;
  /** 1 unless given. */
  step?: number;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  getAriaValueText?: (value: number) => string;
  className?: string;
  /** Marks along the track, such as a `SliderBand` and a `SliderScale`, drawn under the thumb. */
  children?: ReactNode;
}

export function Slider({
  min,
  max,
  step = 1,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  getAriaValueText,
  className,
  children,
  ...props
}: SliderProps) {
  const range = useMemo(() => ({ min, max, step }), [min, max, step]);

  return (
    <SliderContext value={range}>
      <BaseSlider.Root
        {...props}
        min={min}
        max={max}
        step={step}
        // Room under the control for a `SliderScale`, which hangs below it.
        className={cx("px-3 has-[[data-slot=slider-scale]]:pb-5", className)}
      >
        <BaseSlider.Control className="relative flex h-9 pointer-coarse:h-11 touch-none items-center select-none">
          {children}
          <BaseSlider.Track className="relative h-1 w-full rounded-toggle bg-border-strong">
            <BaseSlider.Thumb
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              getAriaValueText={
                getAriaValueText
                  ? (_formatted, value) => getAriaValueText(value)
                  : undefined
              }
              // `has-`, as the focus goes to the range input inside the thumb.
              className="size-6 rounded-toggle border-3 border-surface bg-action-mark shadow-float transition-[scale] duration-150 ease-spring has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring data-dragging:scale-110 motion-reduce:transition-none"
            />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    </SliderContext>
  );
}

export interface SliderBandProps {
  from: number;
  to: number;
}

/** Shades the stretch of the track from one value to another, such as a target range. */
export function SliderBand({ from, to }: SliderBandProps) {
  const range = useSliderRange();
  const start = percentOf(range, from);
  const end = percentOf(range, to);

  return (
    <span
      aria-hidden="true"
      className="absolute inset-y-2.5 pointer-coarse:inset-y-3.5 rounded-detail bg-accent-border"
      // Widened by the thumb's width, so a thumb at either end sits inside the band.
      style={{
        left: `calc(${start}% - 0.75rem)`,
        width: `calc(${end - start}% + 1.5rem)`,
      }}
    />
  );
}

/**
 * Numbers every step under the track, for a short scale of whole steps. The numbers sit inside the
 * control, so pressing one moves the thumb there.
 */
export function SliderScale() {
  const range = useSliderRange();
  const stepCount = Math.round((range.max - range.min) / range.step);
  const steps = Array.from(
    { length: stepCount + 1 },
    (_, index) => range.min + index * range.step,
  );

  return (
    <span
      aria-hidden="true"
      data-slot="slider-scale"
      className="absolute inset-x-0 top-full mt-1 h-4 text-micro text-text-muted tabular-nums"
    >
      {steps.map((step) => (
        <span
          key={step}
          className="absolute -translate-x-1/2"
          style={{ left: `${percentOf(range, step)}%` }}
        >
          {step}
        </span>
      ))}
    </span>
  );
}
