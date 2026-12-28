interface NilavuMarkProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Original Nilavu half-moon emblem (photorealistic monochrome lunar dome on pure black).
 * Paired with the crisp Fraunces "Nilavu" wordmark underneath in header/footer.
 */
export function NilavuMark({ className = "w-9 h-9", tone = "light" }: NilavuMarkProps) {
  const isLight = tone === "light";

  return (
    <img
      src="/nilavu-moon.webp"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      decoding="async"
      className={`rounded-full object-cover ${
        isLight ? "bg-[#050505]" : "bg-[#050505] ring-1 ring-black/15"
      } ${className}`}
    />
  );
}
