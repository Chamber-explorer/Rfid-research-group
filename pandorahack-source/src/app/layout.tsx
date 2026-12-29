import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pandorahack.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PandoraHack — Premium Hardware for Security Research",
    template: "%s | PandoraHack",
  },
  description:
    "PandoraHack offers premium RFID & NFC research tools, SDR, embedded hardware, and debugging gear for authorized security research, education, and engineering.",
  openGraph: {
    title: "PandoraHack — Premium Hardware for Security Research",
    description:
      "RFID & NFC research tools, SDR, embedded hardware, and debugging gear for authorized security research and education.",
    url: siteUrl,
    siteName: "PandoraHack",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
