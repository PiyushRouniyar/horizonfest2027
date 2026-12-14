import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const outfit = localFont({
  src: "./fonts/outfit-latin-wght-normal.woff2",
  variable: "--font-outfit",
  weight: "500 800",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "400 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "HORIZON FEST 2027 — Esports Tournament | BIC AI Horizon",
  description:
    "Four games. One festival. Day 1 features a 24-Hour Hackathon and Day 2 hosts Horizon Fest Gaming Esports (Free Fire, PUBG Mobile, EA SPORTS FC 26, GTA VI) on 1st & 2nd January 2027 at Biratnagar International College, organized by BIC AI Horizon.",
  keywords: [
    "Horizon Fest 2027",
    "Esports Tournament",
    "BIC AI Horizon",
    "Biratnagar International College",
    "Free Fire Tournament",
    "PUBG Mobile Tournament",
    "EA SPORTS FC 26",
    "GTA VI",
  ],
  openGraph: {
    title: "HORIZON FEST 2027 — Esports Tournament",
    description:
      "Four games. One festival. 1–2 January 2027 at Biratnagar International College. Organized by BIC AI Horizon.",
    url: "/",
    siteName: "Horizon Fest 2027",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/hero-winter.jpg",
        width: 2400,
        height: 1600,
        alt: "Horizon Fest 2027 Winter Esports Festival",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HORIZON FEST 2027 — Esports Tournament",
    description:
      "Four games. One festival. 1–2 January 2027 at Biratnagar International College.",
    images: ["/images/hero-winter.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050C17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full overflow-x-hidden`}
    >
      <body className="min-h-full w-full max-w-full min-w-0 flex flex-col overflow-x-hidden bg-abyss text-snow antialiased">
        {children}
      </body>
    </html>
  );
}
