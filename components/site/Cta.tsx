// Pill CTA used across the site. A null href renders a disabled pill with a
// '곧 열려요' tag, so undecided links (입점 신청, 오픈채팅) never point anywhere.

type Props = {
  href: string | null;
  children: React.ReactNode;
  variant?: "dark" | "pink" | "gray" | "white";
  size?: "sm" | "md" | "lg";
  icon?: "apple" | "arrow";
  external?: boolean;
  className?: string;
};

const VARIANT = {
  dark: "bg-brand-ink text-white hover:bg-[#23265a]",
  pink: "bg-brand-soft text-brand-ink hover:bg-[#ffb8cd]",
  gray: "bg-panel text-brand-ink hover:bg-iron-200",
  white: "bg-white text-brand-ink hover:bg-brand-blush",
};

const SIZE = {
  sm: "h-9 px-4 text-[14px]",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-7 text-[16px]",
};

function Icon({ name }: { name: "apple" | "arrow" }) {
  if (name === "apple")
    return (
      <svg width="15" height="18" viewBox="0 0 15 18" fill="currentColor" aria-hidden="true">
        <path d="M12.4 9.6c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.9-.8C3.4 4.6 2 5.5 1.2 6.9c-1.6 2.8-.4 6.9 1.1 9.1.8 1.1 1.7 2.3 2.8 2.3 1.1 0 1.6-.7 2.9-.7 1.4 0 1.8.7 2.9.7 1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.4-.9-2.4-3.9zM10.2 3c.6-.7 1-1.8.9-2.8-.9 0-1.9.6-2.6 1.3-.6.6-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2z" />
      </svg>
    );
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Cta({
  href,
  children,
  variant = "dark",
  size = "md",
  icon,
  external = true,
  className = "",
}: Props) {
  const base = `press inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] ${SIZE[size]} ${className}`;

  if (!href) {
    return (
      <span aria-disabled="true" className={`${base} cursor-default bg-panel text-iron-500 active:scale-100`}>
        {children}
        <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-iron-500">
          곧 열려요
        </span>
      </span>
    );
  }

  const isExternal = external && /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${VARIANT[variant]}`}
    >
      {icon === "apple" && <Icon name="apple" />}
      {children}
      {icon === "arrow" && <Icon name="arrow" />}
    </a>
  );
}
