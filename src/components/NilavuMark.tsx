interface NilavuMarkProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Nilavu infinity-N brushed silver logo mark (no outer ring).
 */
export function NilavuMark({ className = "w-9 h-9" }: NilavuMarkProps) {
  return (
    <img
      src="/nilavu-mark.webp"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      decoding="async"
      className={`rounded-full bg-[#0b111d] object-cover ${className}`}
    />
  );
}
