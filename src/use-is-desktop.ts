import { useSyncExternalStore } from "react";

// Tailwind's `lg` breakpoint, so markup styled with `lg:` agrees with the layout
// chosen here. Not made on import, since tests import this package without a window.
function getDesktopQuery(): MediaQueryList {
  return window.matchMedia("(min-width: 64rem)");
}

function subscribe(onChange: () => void) {
  const query = getDesktopQuery();
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return getDesktopQuery().matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export function useIsDesktop(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
