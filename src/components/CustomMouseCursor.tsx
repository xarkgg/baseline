import { useEffect } from "react";

import { CustomCursor } from "@/lib/mouse-animations/animations/cursor";
import { Trail } from "@/lib/mouse-animations/animations/trail";

export default function CustomMouseCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const cursor = new CustomCursor({
      innerSize: 9,
      outerSize: 24,
      innerColor: "oklch(0.955 0.008 90)",
      outerColor: "oklch(0.955 0.008 90 / 0.55)",
      smoothness: 0.24,
      hideDefault: true,
    });
    const trail = new Trail({
      color: "oklch(0.82 0.13 174 / 0.34)",
      size: 3,
      length: 10,
      decay: 0.14,
    });

    return () => {
      trail.destroy();
      cursor.destroy();
    };
  }, []);

  return null;
}
