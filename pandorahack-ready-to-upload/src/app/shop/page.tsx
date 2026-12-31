import Link from 'next/link';
import {series} from '@/lib/series';
import {Render} from '@/components/SeriesArtwork';
import {ArrowRight} from 'lucide-react';
export const metadata={title:'Compare the four products',description:'Compare a cyberdeck, a phone accessory, an AI phone and a development board by purpose and design.',alternates:{canonical:'/shop'}};
export default function Compare(){return <section className="wrap section"><p className="eyebrow">Product guide</p><h1>Compare the series.</h1><p className="desc">Choose by what you want to do. The illustrations show concepts. Specifications, release dates and pricing are still open.</p>
<div className="comparison">{series.map((p,i)=><Link key={p.slug} href={'/series/'+p.slug}><Render index={i}/><div><small>{p.category}</small><h2>{p.name}</h2></div><div><small>Designed for</small>{p.use}</div><div><small>To be confirmed</small>{p.pending}</div><ArrowRight/></Link>)}</div>
</section>}
