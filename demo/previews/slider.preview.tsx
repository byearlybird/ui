import { Slider, SliderBand, SliderScale } from "@byearlybird/ui";
import { useState } from "react";

export function WithTarget() {
  const [value, setValue] = useState(6);
  return (
    <div className="w-80">
      <Slider
        aria-label="Fullness"
        min={1}
        max={10}
        value={value}
        onValueChange={setValue}
      >
        <SliderBand from={6} to={7} />
        <SliderScale />
      </Slider>
    </div>
  );
}

export function Short() {
  return (
    <div className="w-80">
      <Slider aria-label="Rating" min={1} max={5} defaultValue={3}>
        <SliderScale />
      </Slider>
    </div>
  );
}

export function Bare() {
  return (
    <div className="w-80">
      <Slider aria-label="Volume" min={0} max={100} defaultValue={40} />
    </div>
  );
}
