import Link from 'next/link';
import BrandMark from './BrandMark';
import {ArrowUpRight,Menu} from 'lucide-react';
export function Brand(){return <Link className="brand" href="/"><BrandMark/>Pandora<span>Hack</span></Link>}
export default function Header(){return <header><div className="wrap bar">
<Brand/>
<button className="menu" aria-label="Navigation" aria-controls="primary" aria-expanded="false"><Menu/></button>
<nav id="primary"><Link href="/#series">Products</Link><Link href="/shop">Compare</Link><Link href="/distributors">Distributors</Link><Link href="/about">About</Link></nav>
<Link className="contact" href="/contact">Contact RRG <ArrowUpRight size={17}/></Link>
</div></header>}
