import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
export const metadata={title:'About the series',description:'Why RFID Research Group is exploring portable computers, mobile accessories and embedded hardware.',alternates:{canonical:'/about'}};
export default function About(){return <section className="wrap section prose"><p className="eyebrow">About PandoraHack</p><h1>From the bench to the field.</h1>
<p>PandoraHack is a hardware series from <a href="https://www.rfidresearchgroup.com/" target="_blank" rel="noopener noreferrer">RFID Research Group</a>. It extends RRG’s work into portable computing, mobile hardware and embedded development.</p>
<h2>What do you want to carry?</h2><p>One approach is to pack everything together. The PandoraDeck concept pairs a keyboard with a folding display. PandoraDock explores how to add external hardware to a phone you already carry.</p>
<p>PandoraPhone explores what a separate handset could bring to mobile AI projects. ESP32 Dev 2.1 gives electronics developers a starting point at board level.</p>
<h2>What’s confirmed?</h2><p>The four concepts illustrate design directions. Hardware, software, pricing and regional distribution may change. Contact RRG before making procurement plans.</p>
<Link className="primary" href="/shop">Compare the designs <ArrowRight size={16}/></Link></section>}
