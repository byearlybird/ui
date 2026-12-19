import { cx } from "class-variance-authority";
import type { ReactNode } from "react";

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
  className?: string;
}

export function Stat({ label, value, detail, className }: StatProps) {
  return (
    <div
      className={cx(
        "flex flex-col gap-0.5 rounded-content border border-border bg-surface px-4 py-3",
        className,
      )}
    >
      <span className="text-caption text-text-muted">{label}</span>
      <span className="text-title font-bold tabular-nums">{value}</span>
      {detail !== undefined && (
        <span className="text-caption text-text-muted tabular-nums">
          {detail}
        </span>
      )}
    </div>
  );
}
