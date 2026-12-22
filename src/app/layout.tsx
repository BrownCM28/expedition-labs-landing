import { SITE_URL } from "@/content/site";
import type { Metadata } from "next";
import { Doto, IBM_Plex_Mono, IBM_Plex_Serif, Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";

const plexSerif = IBM_Plex_Serif({
  variable: "--font-plex-serif",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  weight: ["500", "600"],
  subsets: ["latin"],
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
});
const doto = Doto({
  variable: "--font-doto",
  weight: ["600", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Expedition Labs — Software for the places no one has measured",
  description:
    "Expedition Labs builds offline software and data solutions for the places no one has measured.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [plexSerif, plexMono, interTight, instrumentSerif, doto].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
