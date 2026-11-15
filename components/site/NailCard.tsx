import type { Nail } from "@/lib/nails";

// Photo card with a progressive-blur caption (the Oversight Supply card treatment):
// the bottom of the photo frosts gradually, so the label reads without a hard bar.
export default function NailCard({
  nail,
  className = "",
  size = "md",
}: {
  nail: Nail;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const text = size === "lg" ? "text-[19px] p-5" : size === "sm" ? "text-[12px] p-2.5" : "text-[14px] p-3.5";
  return (
    <figure className={`${/\babsolute\b/.test(className) ? "" : "relative"} isolate overflow-hidden bg-nude ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={nail.src} alt={nail.label} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/35 to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_20%,transparent)]"
      />
      <figcaption className={`absolute inset-x-0 bottom-0 font-semibold text-white ${text}`}>{nail.label}</figcaption>
    </figure>
  );
}
