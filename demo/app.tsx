import { ListIcon, PaletteIcon } from "@phosphor-icons/react";
import {
  Button,
  Sheet,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@byearlybird/ui";
import { useInsertionEffect, useState, useSyncExternalStore } from "react";

import { previews } from "./previews";
import type { Preview } from "./previews";
import { samples } from "./samples";
import { PackageThemeStyle, ThemeControls } from "./theme-controls";
import type { Mode, Theme } from "./theme-controls";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readHash() {
  return window.location.hash.slice(1);
}

// On the root, not a wrapper: popups are portaled to the body.
function useRootTheme(theme: Theme, mode: Mode) {
  // Not a layout effect: selector fills measure in one, and need the theme's font set by then.
  useInsertionEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = mode;
  }, [theme, mode]);
}

interface PageLinksProps {
  currentSlug: string;
  onNavigate?: () => void;
}

const pageGroups = [
  { title: "Samples", pages: samples },
  { title: "Components", pages: previews },
];

function PageLinks({ currentSlug, onNavigate }: PageLinksProps) {
  return pageGroups.map(({ title, pages }) => (
    <section
      key={title}
      aria-label={title}
      className="flex flex-col gap-0.5 not-first:mt-6"
    >
      <p className="mb-3 px-3 text-caption font-medium text-text-muted uppercase">
        {title}
      </p>
      {pages.map((page) => (
        <a
          key={page.slug}
          aria-current={page.slug === currentSlug ? "page" : undefined}
          className="rounded-detail px-3 py-1.5 text-control text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring aria-[current=page]:bg-surface-hover aria-[current=page]:text-text"
          href={`#${page.slug}`}
          onClick={onNavigate}
        >
          {page.title}
        </a>
      ))}
    </section>
  ));
}

function PreviewStories({ stories }: Pick<Preview, "stories">) {
  return stories.map(({ Component, name, title }) => (
    <section
      key={name}
      aria-labelledby={`story-${name}`}
      className="mt-10 max-md:first-of-type:mt-0"
    >
      <h2
        id={`story-${name}`}
        className="text-caption font-medium text-text-muted uppercase"
      >
        {title}
      </h2>
      <div className="mt-3 overflow-x-auto rounded-content border border-border p-4 md:p-8">
        <Component />
      </div>
    </section>
  ));
}

export function App() {
  const slug = useSyncExternalStore(subscribeToHash, readHash);
  const preview = previews.find((candidate) => candidate.slug === slug);
  const sample =
    samples.find((candidate) => candidate.slug === slug) ?? samples[0];
  const current = preview ?? sample;
  const [pickerOpen, setPickerOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("finch");
  const [mode, setMode] = useState<Mode>("system");
  useRootTheme(theme, mode);

  const themeControls = (
    <ThemeControls
      theme={theme}
      onThemeChange={setTheme}
      mode={mode}
      onModeChange={setMode}
    />
  );

  return (
    <div className="flex h-full flex-col md:flex-row">
      <PackageThemeStyle />
      <nav
        aria-label="Pages"
        className="hidden h-full w-56 shrink-0 flex-col overflow-y-auto border-e border-border bg-surface px-3 py-6 md:flex"
      >
        <div className="mb-6">{themeControls}</div>
        <PageLinks currentSlug={current.slug} />
      </nav>

      <header className="flex shrink-0 items-center gap-1 border-b border-border bg-surface py-2 ps-4 pe-2 md:hidden">
        <p aria-hidden className="truncate text-heading text-text">
          {current.title}
        </p>
        <Sheet side="bottom">
          <SheetTrigger
            render={
              <Button
                aria-label="Theme"
                className="ms-auto"
                intent="ghost"
                size="icon"
              />
            }
          >
            <PaletteIcon />
          </SheetTrigger>
          <SheetPopup>
            <SheetTitle>Theme</SheetTitle>
            {themeControls}
          </SheetPopup>
        </Sheet>
        <Sheet side="bottom" open={pickerOpen} onOpenChange={setPickerOpen}>
          <SheetTrigger
            render={<Button aria-label="Pages" intent="ghost" size="icon" />}
          >
            <ListIcon />
          </SheetTrigger>
          <SheetPopup>
            <SheetTitle>Pages</SheetTitle>
            <nav aria-label="Pages" className="-mx-3 flex flex-col">
              <PageLinks
                currentSlug={current.slug}
                onNavigate={() => setPickerOpen(false)}
              />
            </nav>
          </SheetPopup>
        </Sheet>
      </header>

      <main
        key={current.slug}
        className="min-h-0 min-w-0 flex-1 overflow-y-auto px-4 py-6 md:px-10 md:py-10"
      >
        {preview ? (
          <div className="mx-auto max-w-3xl">
            <h1 className="page-title text-text max-md:sr-only">
              {preview.title}
            </h1>
            <PreviewStories stories={preview.stories} />
          </div>
        ) : (
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-6 page-title text-text max-md:sr-only">
              {sample.title}
            </h1>
            <sample.Component />
          </div>
        )}
      </main>
    </div>
  );
}
