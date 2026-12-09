import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

// Jost: open-source Futura-style geometric sans, matching the thin wordmark
// of the Anima logo and the original site's Futura Light body text.
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anima Retreat Bali | Adults-only boutique hotel in Tabanan",
  description:
    "An adults-only boutique retreat among the rice fields of traditional Bali: six garden suites, two pools, local full-board cuisine, spa, yoga and sacred Balinese rituals.",
  openGraph: {
    title: "Anima Retreat Bali",
    description: "Adults-only boutique retreat in traditional Bali.",
    images: ["/img/hero-pool-1600.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#010027",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jost.variable}>
      <body>{children}</body>
    </html>
  );
}
