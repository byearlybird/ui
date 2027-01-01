import type { ComponentType, ReactNode, SVGProps } from "react";

export interface EmptyStateProps {
  icon: ComponentType<
    Pick<SVGProps<SVGSVGElement>, "className" | "aria-hidden">
  >;
  title: string;
  detail: ReactNode;
}

export function EmptyState({
  icon: IconComponent,
  title,
  detail,
}: EmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-1 py-12 text-center">
      <IconComponent
        aria-hidden="true"
        className="mb-3 size-8 text-text-disabled"
      />
      <p className="text-subhead text-text">{title}</p>
      <p className="text-text-muted">{detail}</p>
    </div>
  );
}
