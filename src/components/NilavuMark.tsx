import { useId } from "react";

interface NilavuMarkProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Full moon emblem styled for the Warm Cream + Obsidian Black + Heritage Gold palette.
 * Use tone="light" on dark surfaces and tone="dark" on cream/white surfaces.
 */
export function NilavuMark({ className = "w-8 h-8", tone = "light" }: NilavuMarkProps) {
  const uid = useId();
  const sphereGrad = `${uid}-sphere`;
  const rimGrad = `${uid}-rim`;
  const clipId = `${uid}-clip`;
  const isLight = tone === "light";

  // Luminous cream full moon on dark surfaces; refined obsidian full moon on cream/white surfaces
  const gradHighlight = isLight ? "#FFFFFF" : "#3A3936";
  const gradMid = isLight ? "#F6F1E6" : "#181816";
  const gradShadow = isLight ? "#CFC7B6" : "#050505";

  const mareColor = isLight ? "#8C826E" : "#FCFAF4";
  const mareOpacity = isLight ? 0.2 : 0.14;
  const mareOpacitySoft = isLight ? 0.13 : 0.08;

  const ringColor = isLight ? "#FCFAF4" : "#0A0A0A";
  const ringOpacity = isLight ? 0.18 : 0.14;

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient
          id={sphereGrad}
          cx="38%"
          cy="34%"
          r="66%"
          fx="34%"
          fy="30%"
        >
          <stop offset="0%" stopColor={gradHighlight} />
          <stop offset="58%" stopColor={gradMid} />
          <stop offset="100%" stopColor={gradShadow} />
        </radialGradient>
        <linearGradient id={rimGrad} x1="52.4" y1="13.5" x2="17.5" y2="8.6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CFA34E" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#CFA34E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#CFA34E" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="18.5" />
        </clipPath>
      </defs>

      {/* Outer subtle precision orbit ring */}
      <circle
        cx="32"
        cy="32"
        r="27.5"
        stroke={ringColor}
        strokeOpacity={ringOpacity}
        strokeWidth="1.15"
      />

      {/* Delicate heritage-gold arc sweeping to the orbital node */}
      <path
        d="M17.5 8.6 A27.5 27.5 0 0 1 52.4 13.5"
        stroke={`url(#${rimGrad})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Full Moon body */}
      <circle cx="32" cy="32" r="18.5" fill={`url(#${sphereGrad})`} />

      {/* Minimalist lunar maria / crater relief clipped strictly inside the disc */}
      <g clipPath={`url(#${clipId})`} fill={mareColor}>
        <circle cx="25.5" cy="27" r="6.2" opacity={mareOpacity} />
        <circle cx="35.5" cy="23.5" r="4.4" opacity={mareOpacitySoft} />
        <circle cx="39.5" cy="34.5" r="5.6" opacity={mareOpacity} />
        <circle cx="28" cy="40.5" r="4.8" opacity={mareOpacitySoft} />
        <circle cx="34" cy="31" r="2.2" opacity={mareOpacity * 1.15} />
        <circle cx="23" cy="35" r="1.7" opacity={mareOpacitySoft * 1.3} />
        <circle cx="42" cy="26.5" r="1.5" opacity={mareOpacitySoft * 1.2} />
      </g>

      {/* Subtle inner luminous rim */}
      <circle
        cx="32"
        cy="32"
        r="18.5"
        stroke={isLight ? "#FFFFFF" : "#CFA34E"}
        strokeOpacity={isLight ? 0.25 : 0.28}
        strokeWidth="0.75"
      />

      {/* Gold orbital node */}
      <circle cx="52.4" cy="13.5" r="2.5" fill="#CFA34E" />
    </svg>
  );
}
