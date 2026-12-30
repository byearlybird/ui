export interface LineChartProps {
  /** `null` leaves a gap in the line */
  values: readonly (number | null)[];
  min: number;
  max: number;
  ticks: readonly number[];
  band?: readonly [number, number];
  startLabel: string;
  endLabel: string;
  "aria-label": string;
}

const MAX_DOTTED_POINTS = 31;

export function LineChart({
  values,
  min,
  max,
  ticks,
  band,
  startLabel,
  endLabel,
  "aria-label": ariaLabel,
}: LineChartProps) {
  const x = (index: number) =>
    values.length <= 1 ? "50%" : `${(100 * index) / (values.length - 1)}%`;
  const y = (value: number) => `${(100 * (max - value)) / (max - min)}%`;

  const points = values.flatMap((value, index) => {
    if (value === null) return [];
    const previous = values[index - 1] ?? null;
    const next = values[index + 1] ?? null;
    // No line reaches it, so it needs a dot
    const isAlone = previous === null && next === null;
    return [{ index, x: x(index), y: y(value), isAlone }];
  });
  const latest = points.at(-1);

  return (
    // Percentages, not a `viewBox`, which would scale the text and strokes with the width. The
    // padding is room for the labels.
    <svg
      role="img"
      aria-label={ariaLabel}
      className="block aspect-34/15 w-full overflow-visible ps-5.5 pe-2 pt-2 pb-5 text-micro"
    >
      {band && (
        <rect
          y={y(band[1])}
          width="100%"
          height={`${(100 * (band[1] - band[0])) / (max - min)}%`}
          className="fill-accent-border"
        />
      )}
      {ticks.map((tick) => (
        <g key={tick}>
          <line x2="100%" y1={y(tick)} y2={y(tick)} className="stroke-border" />
          <text
            x={-6}
            y={y(tick)}
            dy={3}
            textAnchor="end"
            className="fill-text-muted"
          >
            {tick}
          </text>
        </g>
      ))}
      {values.map((value, index) => {
        const next = values[index + 1] ?? null;
        if (value === null || next === null) return null;
        return (
          <line
            key={index}
            x1={x(index)}
            y1={y(value)}
            x2={x(index + 1)}
            y2={y(next)}
            strokeWidth={1.5}
            strokeLinecap="round"
            className="stroke-text"
          />
        );
      })}
      {points
        .filter((point) => point.isAlone || values.length <= MAX_DOTTED_POINTS)
        .map((point) => (
          <circle
            key={point.index}
            cx={point.x}
            cy={point.y}
            r={2}
            className="fill-text"
          />
        ))}
      {latest && (
        <circle
          cx={latest.x}
          cy={latest.y}
          r={4}
          strokeWidth={2}
          className="fill-accent-fill stroke-bg"
        />
      )}
      <text y="100%" dy={16} className="fill-text-muted">
        {startLabel}
      </text>
      <text
        x="100%"
        y="100%"
        dy={16}
        textAnchor="end"
        className="fill-text-muted"
      >
        {endLabel}
      </text>
    </svg>
  );
}
