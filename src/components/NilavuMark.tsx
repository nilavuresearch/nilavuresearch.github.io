import { useId } from "react";

interface NilavuMarkProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Minimal geometric lunar-eclipse mark in pure monochrome ink/paper.
 * Designed specifically for Nilavu — zero ornamental overlap.
 */
export function NilavuMark({ className = "w-7 h-7", tone = "dark" }: NilavuMarkProps) {
  const uid = useId();
  const maskId = `${uid}-crescent`;
  const fg = tone === "dark" ? "#111110" : "#FAF8F3";
  const ring = tone === "dark" ? "rgba(17,17,16,0.18)" : "rgba(250,248,243,0.22)";

  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect width="40" height="40" fill="#fff" />
          <circle cx="25.5" cy="15.5" r="10.5" fill="#000" />
        </mask>
      </defs>
      <circle cx="20" cy="20" r="18" stroke={ring} strokeWidth="1.25" />
      <circle cx="20" cy="20" r="11" fill={fg} mask={`url(#${maskId})`} />
    </svg>
  );
}
