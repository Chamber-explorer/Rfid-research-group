import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://pandorahack.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PandoraHack — Premium research hardware by RRG",
    template: "%s · PandoraHack",
  },
  description:
    "PandoraHack is the hardware brand of the RFID Research Group (RRG): PandoraDeck, PandoraDock, PandoraPhone, and ESP32 Dev 2.1.",
  openGraph: {
    type: "website",
    siteName: "PandoraHack",
    title: "PandoraHack — Premium research hardware by RRG",
    description:
      "Cyberdecks, mobile research add-ons, and development hardware from the RFID Research Group.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "PandoraHack — Premium research hardware by RRG",
    description:
      "Cyberdecks, mobile research add-ons, and development hardware from the RFID Research Group.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
