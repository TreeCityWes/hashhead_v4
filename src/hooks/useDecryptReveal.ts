"use client";

import { useEffect, useState } from "react";
import { DECRYPT_CHARS } from "@/lib/constants";

const FRAMES = 15;
const FRAME_MS = 30;

/** Scrambles, then resolves left to right in under half a second, whatever the length. */
export function useDecryptReveal(target: string, active: boolean): string {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const id = setInterval(() => {
      frame++;
      const resolved = Math.floor((frame / FRAMES) * target.length);
      if (frame >= FRAMES) clearInterval(id);
      setDisplay(
        target.slice(0, resolved) +
          Array.from(
            { length: target.length - resolved },
            () => DECRYPT_CHARS[Math.floor(Math.random() * DECRYPT_CHARS.length)],
          ).join(""),
      );
    }, FRAME_MS);

    return () => clearInterval(id);
  }, [target, active]);

  return active ? display : target;
}
