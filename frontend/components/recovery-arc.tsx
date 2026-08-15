"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Signature motif: a hand-drawn recovery curve — dips at "injury",
 * climbs steadily through "therapy" to "restored function".
 * Used in the hero, and as a section divider elsewhere.
 */
export function RecoveryArc({
  className,
  labeled = false,
}: {
  className?: string;
  labeled?: boolean;
}) {
  const ref = React.useRef<SVGPathElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("animate");
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      viewBox="0 0 640 260"
      fill="none"
      className={cn("w-full h-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        ref={ref}
        d="M10 60 C 90 90, 120 190, 190 195 C 240 198, 250 150, 300 140 C 380 125, 360 60, 440 45 C 500 33, 560 55, 630 20"
        stroke="hsl(var(--primary))"
        strokeWidth="4"
        strokeLinecap="round"
        className="recovery-path"
      />
      <circle cx="10" cy="60" r="6" fill="hsl(var(--accent))" />
      <circle cx="190" cy="195" r="6" fill="hsl(var(--accent))" />
      <circle cx="630" cy="20" r="7" fill="hsl(var(--primary))" />
      {labeled && (
        <>
          <text x="0" y="90" className="fill-muted-foreground" style={{ font: "500 12px var(--font-mono)" }}>
            Day 1
          </text>
          <text x="150" y="222" className="fill-muted-foreground" style={{ font: "500 12px var(--font-mono)" }}>
            Injury
          </text>
          <text x="560" y="14" className="fill-primary" style={{ font: "600 12px var(--font-mono)" }}>
            Restored
          </text>
        </>
      )}
    </svg>
  );
}
