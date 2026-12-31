import {
  ClockCounterClockwiseIcon,
  GearIcon,
  BarbellIcon,
} from "@phosphor-icons/react";
import { SidebarNav, SidebarNavGroup, SidebarNavItem } from "@byearlybird/ui";
import { useState } from "react";

const views = [
  { id: "workouts", label: "Workouts", icon: <BarbellIcon /> },
  { id: "history", label: "History", icon: <ClockCounterClockwiseIcon /> },
];
const settings = { id: "settings", label: "Settings", icon: <GearIcon /> };

export function Default() {
  const [activeId, setActiveId] = useState("workouts");

  const item = (view: typeof settings) => (
    <SidebarNavItem
      key={view.id}
      active={view.id === activeId}
      href={`#${view.id}`}
      onClick={(event) => {
        event.preventDefault();
        setActiveId(view.id);
      }}
    >
      {view.icon}
      {view.label}
    </SidebarNavItem>
  );

  return (
    <SidebarNav className="h-80 w-50 rounded-content border border-border bg-surface px-3 pt-4 pb-6">
      <SidebarNavGroup className="flex-1">{views.map(item)}</SidebarNavGroup>
      <div className="border-t border-border pt-3">{item(settings)}</div>
    </SidebarNav>
  );
}
