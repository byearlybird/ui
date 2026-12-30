import {
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@byearlybird/ui";

import { CopyThemeButton } from "./copy-theme-button";
import { readThemeCss } from "./theme-css" with { type: "macro" };

const themes = [
  // The defaults in `src/theme.css`.
  { value: "early-bird", label: "Early Bird", css: null },
  { value: "starling", label: "Starling", css: readThemeCss("starling") },
  { value: "gippity", label: "Gippity", css: readThemeCss("gippity") },
  { value: "zee", label: "Zee", css: readThemeCss("zee") },
  { value: "nada", label: "Nada", css: readThemeCss("nada") },
] as const;

export type Theme = (typeof themes)[number]["value"];
export type Mode = "system" | "light" | "dark";

interface ThemeControlsProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export function ThemeControls({
  theme,
  onThemeChange,
  mode,
  onModeChange,
}: ThemeControlsProps) {
  const css = themes.find(({ value }) => value === theme)?.css;

  return (
    <div className="flex flex-col items-start gap-3">
      <Select
        items={themes}
        value={theme}
        onValueChange={(value) => {
          if (value !== null) onThemeChange(value);
        }}
      >
        <SelectTrigger aria-label="Theme">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {themes.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <SegmentedControl
        aria-label="Mode"
        intent="secondary"
        size="sm"
        value={mode}
        onValueChange={onModeChange}
      >
        <SegmentedControlItem value="system">System</SegmentedControlItem>
        <SegmentedControlItem value="light">Light</SegmentedControlItem>
        <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
      </SegmentedControl>
      {css && <CopyThemeButton key={theme} css={css} />}
    </div>
  );
}
