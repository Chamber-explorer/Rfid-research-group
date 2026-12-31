import Link from 'next/link';
import {ArrowDown,ArrowUpRight,ArrowRight} from 'lucide-react';
import Viewer,{Render} from '@/components/SeriesArtwork';
import {series} from '@/lib/series';
export const metadata={alternates:{canonical:'/'},openGraph:{title:'PandoraHack | Portable hardware by RRG',url:'/',images:['/pandoradeck.webp']}};
export default function Home(){return <>
<section className="hero"><div className="wrap stage">
<div className="intro"><p className="eyebrow"><i/> RFID Research Group</p>
<h1>Pandora<em>Hack.</em></h1>
<p className="lead">Portable hardware for people who build.</p>
<p className="desc">Explore RRG’s four hardware concepts, from a portable cyberdeck to an ESP32 development board.</p>
<div className="actions"><Link href="#series" className="primary">Explore the series <ArrowDown size={17}/></Link><a className="chosen" href={"/series/"+series[0].slug}>View PandoraDeck <ArrowUpRight size={17}/></a></div></div>
<Viewer cycle/></div></section>
<section className="wrap section" id="series"><div className="between"><h2>Product series</h2><Link href="/shop">Compare all four <ArrowRight size={17}/></Link></div>
<div className="tiles">{series.map((p,i)=><Link className="tile" key={p.slug} href={'/series/'+p.slug}><div className="visual"><Render index={i}/><span>0{i+1}</span></div><div className="row"><h3>{p.name}</h3><ArrowUpRight size={21}/></div><p>{p.summary}</p></Link>)}</div></section>
<section className="band"><div className="wrap split"><div><p className="eyebrow">Availability</p><h2>Interested in a product?</h2></div>
<div><p className="desc">These designs are still in development. Pricing and release dates are unconfirmed. Ask RRG about a specific model or find a distributor in your region.</p>
<div className="actions"><Link className="primary" href="/contact">Ask RRG <ArrowUpRight size={16}/></Link><Link href="/distributors">Find a distributor <ArrowRight size={17}/></Link></div></div></div></section>
</>}
