import Link from 'next/link';
import {Brand} from './Header';
import {ArrowUpRight} from 'lucide-react';
export default function Footer(){return <footer><div className="wrap">
<div className="foot"><Brand/><a href="https://www.rfidresearchgroup.com/" target="_blank" rel="noopener noreferrer">RFID Research Group <ArrowUpRight size={15}/></a></div>
<div className="legal"><span>© 2026 RFID Research Group</span><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms of use</Link><Link href="/shipping-returns">Shipping &amp; returns</Link></div>
</div></footer>}
