interface NilavuMarkProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Nilavu infinity-N brushed silver logo mark.
 * Use tone="light" on dark surfaces and tone="dark" on cream/white surfaces.
 */
export function NilavuMark({ className = "w-9 h-9", tone = "light" }: NilavuMarkProps) {
  const isLight = tone === "light";

  return (
    <img
      src="/nilavu-mark.webp"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      decoding="async"
      className={`rounded-full bg-[#0b111d] object-cover ${
        isLight ? "ring-1 ring-[#c9d7e2]/25" : "ring-1 ring-[#0b111d]/15"
      } ${className}`}
    />
  );
}
