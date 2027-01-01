import { SoupIcon, LeafIcon } from "lucide-react";
import { Chip } from "@byearlybird/ui";

export function Tones() {
  return (
    <div className="flex gap-2">
      <Chip tone="success" title="Fullness">
        <SoupIcon />7
      </Chip>
      <Chip tone="info" title="Fullness">
        <SoupIcon />4
      </Chip>
      <Chip tone="danger" title="Fullness">
        <SoupIcon />9
      </Chip>
      <Chip title="Health">
        <LeafIcon />3
      </Chip>
    </div>
  );
}
