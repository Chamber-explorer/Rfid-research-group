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

const siteUrl = "https://rfiddetective.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RFID Detective — Know Your Card",
    template: "%s · RFID Detective",
  },
  description:
    "RFID Detective is a handheld HF/LF RFID reader that identifies cards as genuine, aftermarket, UID-changeable, or unknown — it never guesses.",
  openGraph: {
    type: "website",
    siteName: "RFID Detective",
    title: "RFID Detective — Know Your Card",
    description:
      "A handheld dual-frequency RFID reader with a mobile companion app. Visual design draft.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "RFID Detective — Know Your Card",
    description:
      "A handheld dual-frequency RFID reader with a mobile companion app. Visual design draft.",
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
