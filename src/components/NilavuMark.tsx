import { useId } from "react";

interface NilavuMarkProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Precision crescent mark styled for the Warm Cream + Obsidian Black + Gold palette.
 * Use tone="light" on dark surfaces and tone="dark" on cream/white surfaces.
 */
export function NilavuMark({ className = "w-8 h-8", tone = "light" }: NilavuMarkProps) {
  const uid = useId();
  const moonGrad = `${uid}-moon`;

  const ringColor = tone === "light" ? "#FCFAF4" : "#0A0A0A";
  const ringOpacity = tone === "light" ? 0.25 : 0.18;
  const startColor = tone === "light" ? "#FCFAF4" : "#1A1A1A";
  const endColor = tone === "light" ? "#D6D1C4" : "#050505";

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={moonGrad} x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={startColor} />
          <stop offset="100%" stopColor={endColor} />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="27" stroke={ringColor} strokeOpacity={ringOpacity} strokeWidth="1.25" />
      <path
        d="M38.5 14C26.074 14 16 24.074 16 36.5C16 46.81 22.942 55.498 32.4 58.13C24.53 55.28 19.5 47.72 19.5 39C19.5 27.678 28.678 18.5 40 18.5C43.17 18.5 46.17 19.22 48.85 20.51C46.07 16.56 42.54 14 38.5 14Z"
        fill={`url(#${moonGrad})`}
        transform="translate(0 -4)"
      />
      <circle cx="43.5" cy="21" r="2.8" fill="#CFA34E" />
    </svg>
  );
}
