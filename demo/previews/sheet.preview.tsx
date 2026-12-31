import {
  Button,
  Sheet,
  SheetCloseButton,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPopup,
  SheetTitle,
  SheetTop,
  SheetTrigger,
  Input,
  Slider,
  SliderScale,
  Switch,
} from "@byearlybird/ui";
import { useState } from "react";

export function Auto() {
  return (
    <Sheet>
      <SheetTrigger render={<Button intent="secondary" />}>
        Settings
      </SheetTrigger>
      <SheetPopup size="tall">
        <SheetHeader title="Settings" />
        <label className="flex items-center gap-2">
          <Switch />
          Compact mode
        </label>
      </SheetPopup>
    </Sheet>
  );
}

export function Sides() {
  return (
    <div className="flex flex-wrap gap-3">
      <Sheet side="left">
        <SheetTrigger render={<Button intent="secondary" />}>Left</SheetTrigger>
        <SheetPopup>
          <SheetCloseButton />
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>
            Slides in from the left; swipe left to close.
          </SheetDescription>
        </SheetPopup>
      </Sheet>
      <Sheet side="right">
        <SheetTrigger render={<Button intent="secondary" />}>
          Right
        </SheetTrigger>
        <SheetPopup>
          <SheetCloseButton />
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>Adjust how the notebook behaves.</SheetDescription>
          <label className="flex items-center gap-2">
            <Switch />
            Compact mode
          </label>
        </SheetPopup>
      </Sheet>
      <Sheet side="bottom">
        <SheetTrigger render={<Button intent="secondary" />}>
          Bottom
        </SheetTrigger>
        <SheetPopup>
          <SheetTitle>Share</SheetTitle>
          <SheetDescription>
            A bottom sheet; swipe down to close.
          </SheetDescription>
        </SheetPopup>
      </Sheet>
    </div>
  );
}

export function ChangingContent() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Sheet side="bottom">
      <SheetTrigger render={<Button intent="secondary" />}>
        Changing content
      </SheetTrigger>
      <SheetPopup>
        <SheetTitle>Filters</SheetTitle>
        <SheetDescription>
          The sheet eases to its new height as content changes.
        </SheetDescription>
        <Button intent="secondary" onClick={() => setExpanded(!expanded)}>
          {expanded ? "Fewer options" : "More options"}
        </Button>
        {expanded &&
          ["Breakfast", "Lunch", "Dinner", "Snacks"].map((meal) => (
            <label key={meal} className="flex items-center gap-2">
              <Switch />
              {meal}
            </label>
          ))}
      </SheetPopup>
    </Sheet>
  );
}

// For trying by hand on a phone: the list scrolls on its own, and a drag down
// from its top carries on into the sheet.
export function LongContent() {
  return (
    <Sheet side="bottom">
      <SheetTrigger render={<Button intent="secondary" />}>
        Long content
      </SheetTrigger>
      <SheetPopup size="large">
        <SheetHeader title="Eaten before" />
        {Array.from({ length: 40 }, (_, index) => (
          <label key={index} className="flex shrink-0 items-center gap-2">
            <Switch />
            Meal {index + 1}
          </label>
        ))}
      </SheetPopup>
    </Sheet>
  );
}

// For trying by hand on a phone: the keyboard must not cover the field, and
// dragging the slider must not move the sheet.
export function WithFields() {
  const [fullness, setFullness] = useState(6);

  return (
    <Sheet side="bottom">
      <SheetTrigger render={<Button intent="secondary" />}>
        With fields
      </SheetTrigger>
      <SheetPopup>
        <SheetTitle>Log food</SheetTitle>
        <Slider
          aria-label="Fullness"
          min={1}
          max={10}
          value={fullness}
          onValueChange={setFullness}
        >
          <SliderScale />
        </Slider>
        <Input aria-label="Name" placeholder="What did you eat?" />
      </SheetPopup>
    </Sheet>
  );
}

// For trying by hand on a phone: Save stays above the keyboard while the name
// is typed, and the list scrolls under it.
export function WithFooter() {
  return (
    <Sheet side="bottom">
      <SheetTrigger render={<Button intent="secondary" />}>
        With footer
      </SheetTrigger>
      <SheetPopup size="large">
        <SheetTitle>Log food</SheetTitle>
        <Input aria-label="Name" placeholder="What did you eat?" />
        {["Breakfast", "Lunch", "Dinner", "Snacks"].map((meal) => (
          <label key={meal} className="flex items-center gap-2">
            <Switch />
            {meal}
          </label>
        ))}
        <SheetFooter>
          <Button>Save</Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}

export function WithScreens() {
  const [editing, setEditing] = useState(false);

  return (
    <Sheet>
      <SheetTrigger render={<Button intent="secondary" />}>
        With screens
      </SheetTrigger>
      <SheetPopup size="tall">
        {editing ? (
          <>
            <SheetTop
              title="Edit habit"
              back={{
                label: "Back to habits",
                onClick: () => setEditing(false),
              }}
            />
            {Array.from({ length: 30 }, (_, index) => (
              <label key={index} className="flex shrink-0 items-center gap-2">
                <Switch />
                Reminder {index + 1}
              </label>
            ))}
          </>
        ) : (
          <>
            <SheetTop title="Habits" />
            <Button intent="secondary" onClick={() => setEditing(true)}>
              Edit habit
            </Button>
          </>
        )}
      </SheetPopup>
    </Sheet>
  );
}
