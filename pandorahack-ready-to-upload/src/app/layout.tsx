import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {series} from '@/lib/series';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://pandorahack.com'),title:{default:'PandoraHack | Portable hardware by RRG',template:'%s | PandoraHack'},description:'Explore four portable hardware concepts from RFID Research Group. Compare PandoraDeck, PandoraDock, PandoraPhone and ESP32 Dev 2.1.',alternates:{canonical:'./'}};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body data-series={JSON.stringify(series)}>
 <a href="#main" className="skip">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Script src="/controls.js" strategy="afterInteractive"/></body></html>
}
