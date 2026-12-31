import type { Metadata } from "next";
import './globals.css';
const title="RFID Detective | Dual-frequency RFID & NFC card identification";
const description="Identify genuine, aftermarket and UID-changeable cards on 13.56 MHz and 125 kHz. Compare RRG’s handheld RFID Detective readers with grayscale and four-color e-ink displays.";
export const metadata: Metadata={
 metadataBase:new URL("https://rfiddetective.com"),
 title,description, alternates:{canonical:"/"},
 icons:{icon:"/media/crown.png",apple:"/media/crown.png"},
 openGraph:{title,description,type:'website',url:'/',images:[{url:'/media/share.jpg',width:1200,height:630,alt:'RFID Detective by RFID Research Group'}]},
 twitter:{card:'summary_large_image',title,description,images:['/media/share.jpg']}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body id="top">{children}</body></html>;
}
