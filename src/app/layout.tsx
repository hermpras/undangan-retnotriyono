import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { WEDDING_DATA } from "@/data/wedding";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0E2A26",
  width: "device-width",
  initialScale: 1,
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${WEDDING_DATA.title} | Undangan Pernikahan`,
  description: `Dengan penuh rasa syukur, kami mengundang Anda untuk menghadiri pernikahan ${WEDDING_DATA.bride.fullName} & ${WEDDING_DATA.groom.fullName} — ${WEDDING_DATA.dateDisplayHero} di ${WEDDING_DATA.venueName}.`,
  openGraph: {
    title: WEDDING_DATA.title,
    description: `${WEDDING_DATA.dateDisplayHero} • ${WEDDING_DATA.venueName}`,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: WEDDING_DATA.images.cover,
        width: 1200,
        height: 630,
        alt: WEDDING_DATA.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: WEDDING_DATA.title,
    description: `${WEDDING_DATA.dateDisplayHero} • ${WEDDING_DATA.venueName}`,
    images: [WEDDING_DATA.images.cover],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${greatVibes.variable} ${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-[#091c19] text-[#1f2421] antialiased selection:bg-[#c5a059]/25 selection:text-[#0e2a26]">
        {children}
      </body>
    </html>
  );
}
