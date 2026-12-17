import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyButton({
  text,
  label = "Copy Prompt",
  className = "",
  tone = "dark",
}: {
  text: string;
  label?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    setCopied(false);
    setFailed(false);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let success = false;
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      } finally {
        area.remove();
      }
      if (!success) {
        setFailed(true);
        return;
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const toneClass =
    tone === "dark"
      ? "border-ink-border hover:bg-ink-elevated focus-visible:ring-ink-foreground"
      : "border-border hover:bg-muted focus-visible:ring-primary";

  return (
    <Button
      variant="ghost"
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 ${toneClass} ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{failed ? "Select text to copy" : copied ? "Copied" : label}</span>
      <span className="sr-only" aria-live="polite">
        {failed
          ? "Copy failed. Please select and copy the text manually."
          : copied
            ? "Prompt copied to clipboard"
            : ""}
      </span>
    </Button>
  );
}
