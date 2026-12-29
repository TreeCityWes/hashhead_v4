"use client";

import { useState } from "react";
import { flattenCommand } from "@/lib/constants";

export default function CopyCommand({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(flattenCommand(code));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-start gap-4">
      <pre
        tabIndex={0}
        aria-label={label}
        className="min-w-0 flex-1 overflow-x-auto pb-2 text-[11px] sm:text-xs leading-relaxed text-green/90 [font-variant-ligatures:none]"
      >
        {code}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy command: ${label}`}
        className="shrink-0 text-[10px] uppercase tracking-wider text-cyan/70 hover:text-cyan"
      >
        {copied ? "copied" : "copy"}
      </button>
    </div>
  );
}
