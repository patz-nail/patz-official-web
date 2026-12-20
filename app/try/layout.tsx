import type { Metadata } from "next";

// Design candidates for the next version. Kept out of search until one is chosen.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function TryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      {children}
      <CandidateSwitch />
    </>
  );
}

function CandidateSwitch() {
  const items = [
    { href: "/", label: "v1.0" },
    { href: "/try/a", label: "A 타입" },
    { href: "/try/b", label: "B 풍경" },
    { href: "/try/c", label: "C 다크" },
    { href: "/try/d", label: "D 데모" },
    { href: "/try/e", label: "E 도트" },
    { href: "/try/f", label: "F 포스터" },
    { href: "/blog", label: "블로그" },
  ];
  return (
    <nav aria-label="시안 바꾸기" className="fixed bottom-4 left-1/2 z-[60] flex max-w-[calc(100vw-24px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full bg-brand-ink/90 p-1 text-[13px] font-semibold text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] backdrop-blur-md">
      {items.map((i) => (
        <a key={i.href} href={i.href} className="rounded-full px-3 py-2 whitespace-nowrap hover:bg-white/15">
          {i.label}
        </a>
      ))}
    </nav>
  );
}
