import { useId } from "react";

interface NilavuMarkProps {
  className?: string;
}

/**
 * Interim geometric placeholder mark for Nilavu.
 * Isolated here so the dedicated logo redesign can drop in cleanly across Navbar, Hero & Footer.
 */
export function NilavuMark({ className = "w-7 h-7" }: NilavuMarkProps) {
  const uid = useId();
  const gradId = `${uid}-grad`;
  const ringId = `${uid}-ring`;
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="14"
          y1="10"
          x2="50"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="52%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient
          id={ringId}
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke={`url(#${ringId})`}
        strokeOpacity="0.24"
        strokeWidth="1.25"
      />
      <path
        d="M38.5 14C26.074 14 16 24.074 16 36.5C16 46.81 22.942 55.498 32.4 58.13C24.53 55.28 19.5 47.72 19.5 39C19.5 27.678 28.678 18.5 40 18.5C43.17 18.5 46.17 19.22 48.85 20.51C46.07 16.56 42.54 14 38.5 14Z"
        fill={`url(#${gradId})`}
        transform="translate(0 -4)"
      />
      <circle cx="43.5" cy="21" r="2.75" fill="#DBEAFE" />
    </svg>
  );
}
