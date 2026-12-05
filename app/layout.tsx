import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sqwadagency.com"),
  title: {
    default:
      "SQWAD Agency | Pay Nothing Until Your TikTok Shop Is Making Money",
    template: "%s | SQWAD Agency",
  },
  description:
    "Done-for-you TikTok Shop agency. We build, recruit and scale your creator program end to end. $500/mo + 10% or $1,000 flat. No setup fee.",
  keywords: [
    "TikTok Shop agency",
    "TikTok Shop affiliate program",
    "creator management",
    "DTC brand growth",
    "Spark Ads",
    "creator-led growth",
    "performance marketing",
  ],
  authors: [{ name: "SQWAD Technologies LLC" }],
  creator: "SQWAD Technologies LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sqwadagency.com",
    siteName: "SQWAD Agency",
    title:
      "SQWAD Agency | Pay Nothing Until Your TikTok Shop Is Making Money",
    description:
      "Done-for-you TikTok Shop agency. We launch, recruit, manage and scale your creator program. $500/mo + 10% or $1,000 flat. No setup fee.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "SQWAD Agency: TikTok Shop done for you",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "SQWAD Agency | Pay Nothing Until Your TikTok Shop Is Making Money",
    description:
      "Done-for-you TikTok Shop agency. $500/mo + 10% or $1,000 flat. No setup fee.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#f1eee6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}