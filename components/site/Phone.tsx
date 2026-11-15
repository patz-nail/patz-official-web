// Lightweight CSS phone frame for real app screenshots (no chrome PNGs needed).
export default function Phone({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative aspect-[9/19.5] overflow-hidden rounded-[14%/6.5%] bg-white shadow-[0_0_0_6px_#0b0c22,0_30px_60px_-20px_rgb(11_12_34/0.55)] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
