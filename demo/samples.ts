import type { ComponentType } from "react";

import { Cards } from "./samples/cards";
import { Dashboard } from "./samples/dashboard";
import { Inbox } from "./samples/inbox";

interface Sample {
  slug: string;
  title: string;
  Component: ComponentType;
}

/** The demo opens on the first. */
export const samples: [Sample, ...Sample[]] = [
  { slug: "samples/cards", title: "Cards", Component: Cards },
  { slug: "samples/dashboard", title: "Dashboard", Component: Dashboard },
  { slug: "samples/inbox", title: "Inbox", Component: Inbox },
];
