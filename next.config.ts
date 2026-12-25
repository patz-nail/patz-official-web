import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "img-src 'self' data:",
      "font-src 'self' https://cdn.jsdelivr.net data:",
      "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
      "script-src 'self' 'unsafe-inline'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Only `next dev` reads this: lets a phone on the same Wi-Fi open the preview.
  allowedDevOrigins: ["*.local", "192.168.*.*", "172.*.*.*", "10.*.*.*"],
  async redirects() {
    // The design candidates lived under /try until 2026-12-21; shared links still work.
    return [{ source: "/try/:path*", destination: "/", permanent: false }];
  },
  async rewrites() {
    return [
      {
        source: "/nail-mbti/:path*",
        destination: "https://patz-nail-mbti.vercel.app/:path*",
      },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
