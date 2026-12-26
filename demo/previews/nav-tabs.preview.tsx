import { NavTabs, NavTabsItem } from "@byearlybird/ui";
import { useState } from "react";

const files = ["notes", "tasks", "settings"];
const collections = [
  { name: "folders", count: 6 },
  { name: "notes", count: 248 },
  { name: "tags", count: 14 },
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function Underline() {
  const [active, setActive] = useState("notes");

  return (
    <NavTabs aria-label="Files">
      {files.map((file) => (
        <NavTabsItem
          key={file}
          href={`#${file}`}
          active={file === active}
          onClick={(event) => {
            event.preventDefault();
            setActive(file);
          }}
        >
          {file}
        </NavTabsItem>
      ))}
    </NavTabs>
  );
}

export function Pill() {
  const [active, setActive] = useState("notes");

  return (
    <NavTabs variant="pill" aria-label="Collections">
      {collections.map(({ name, count }) => (
        <NavTabsItem
          key={name}
          href={`#${name}`}
          active={name === active}
          onClick={(event) => {
            event.preventDefault();
            setActive(name);
          }}
        >
          {name}
          <span className="font-normal">{count}</span>
        </NavTabsItem>
      ))}
    </NavTabs>
  );
}

export function ScrollsSideways() {
  const [active, setActive] = useState("September");

  return (
    <div className="flex max-w-sm flex-col gap-6">
      {(["underline", "pill"] as const).map((variant) => (
        <NavTabs key={variant} variant={variant} aria-label="Months">
          {months.map((month) => (
            <NavTabsItem
              key={month}
              href={`#${month}`}
              active={month === active}
              onClick={(event) => {
                event.preventDefault();
                setActive(month);
              }}
            >
              {month}
            </NavTabsItem>
          ))}
        </NavTabs>
      ))}
    </div>
  );
}
