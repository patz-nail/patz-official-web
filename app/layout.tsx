import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";

const TITLE = "파츠 PATZ — 내 취향 네일 찾기 & 네일샵 예약 관리";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "네일",
    "네일 디자인",
    "네일 취향",
    "네일샵",
    "네일샵 추천",
    "네일 큐레이션",
    "젤네일",
    "파츠",
    "PATZ",
    "네일 앱",
    "네일샵 예약",
    "네일샵 예약 관리",
    "네일샵 입점",
    "네일샵 노쇼",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: "PATZ 네일 가이드" }],
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
  category: "lifestyle",
  verification: {
    google: "-Om2dw0OsiuOyHV-FAeqhdbjJ9YQdcaE-yG-ek3Nrfk",
    // Site verification codes are public (they ship in the page <head>), so they
    // live in code like Google's. Bing was verified by importing from Search
    // Console; BING_SITE_VERIFICATION is only needed if that is ever redone.
    other: {
      "naver-site-verification": "59b49f9c5e75a369d10501bf502d421f528767b7",
      ...(process.env.BING_SITE_VERIFICATION && {
        "msvalidate.01": process.env.BING_SITE_VERIFICATION,
      }),
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#15173d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css"
        />
      </head>
      <body className="min-h-full bg-pearl text-brand-ink">{children}</body>
    </html>
  );
}
