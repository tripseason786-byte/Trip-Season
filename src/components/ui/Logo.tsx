import Image from "next/image";

/**
 * Official Trip Season logo (public/logo.png, 600x215, transparent).
 * On dark backgrounds (tone="light") a soft shadow keeps the orange mark readable.
 */
export function Logo({
  tone = "dark",
  size = "md",
  className = "",
}: {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
}) {
  const h = size === "lg" ? "h-14" : "h-11";
  const shadow = tone === "light" ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" : "";
  return (
    <span className={`inline-flex ${className}`}>
      <Image
        src="/logo.png"
        alt="Trip Season – Travel Beyond Boundaries"
        width={600}
        height={215}
        preload={size === "md"}
        sizes="180px"
        className={`${h} w-auto ${shadow}`}
      />
    </span>
  );
}
