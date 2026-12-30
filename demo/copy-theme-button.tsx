import { Button } from "@byearlybird/ui";
import { useState } from "react";

const COPIED_MESSAGE_MS = 2000;

export function CopyThemeButton({ css }: { css: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    // Apps set tokens in `@theme`, not by `data-theme` (docs/theme.md).
    await navigator.clipboard.writeText(
      `@theme ${css.slice(css.indexOf("{"))}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MESSAGE_MS);
  }

  return (
    <Button intent="secondary" size="sm" onClick={copy}>
      {copied ? "Copied" : "Copy CSS"}
    </Button>
  );
}
