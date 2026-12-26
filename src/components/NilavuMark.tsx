import { useId } from "react";

interface NilavuMarkProps {
  className?: string;
}

/**
 * Interim precision crescent mark styled for the Obsidian + Lunar Silver + Champagne Gold palette.
 * Isolated here so the dedicated logo redesign drops straight in across the whole site.
 */
export function NilavuMark({ className = "w-7 h-7" }: NilavuMarkProps) {
  const uid = useId();
  const moonGrad = `${uid}-moon`;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={moonGrad} x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F3EE" />
          <stop offset="65%" stopColor="#C9D0DA" />
          <stop offset="100%" stopColor="#7C8594" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="27" stroke="#D8E0EB" strokeOpacity="0.24" strokeWidth="1.2" />
      <path
        d="M38.5 14C26.074 14 16 24.074 16 36.5C16 46.81 22.942 55.498 32.4 58.13C24.53 55.28 19.5 47.72 19.5 39C19.5 27.678 28.678 18.5 40 18.5C43.17 18.5 46.17 19.22 48.85 20.51C46.07 16.56 42.54 14 38.5 14Z"
        fill={`url(#${moonGrad})`}
        transform="translate(0 -4)"
      />
      <circle cx="43.5" cy="21" r="2.6" fill="#C8A96A" />
    </svg>
  );
}
