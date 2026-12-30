/** Hidden from screen readers: write the name beside it. */
export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("");

  return (
    <span
      aria-hidden
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-hover text-caption font-medium text-text-muted"
    >
      {initials}
    </span>
  );
}
