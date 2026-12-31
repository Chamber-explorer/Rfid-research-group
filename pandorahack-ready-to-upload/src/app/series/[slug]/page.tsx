import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import {series,directPrices} from '@/lib/series';
import Viewer from '@/components/SeriesArtwork';
import DirectPurchase from '@/components/DirectPurchase';
export function generateStaticParams(){return series.map(({slug})=>({slug}))}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){
 const {slug}=await params;
 const p=series.find(x=>x.slug===slug);
 return p?{title:p.name+' | '+p.category,description:p.summary+' Explore the design and ask RRG about availability.',alternates:{canonical:'/series/'+slug},openGraph:{title:p.name,description:p.summary,url:'/series/'+slug,images:['/'+slug+'.webp']}}:{};
}
export default async function Detail({params}:Props){
 const {slug}=await params;
 const index=series.findIndex(x=>x.slug===slug);
 if(index<0)notFound();
 const p=series[index];
 const key=process.env.STRIPE_SECRET_KEY||'';
 const enabled=process.env.PANDORA_CHECKOUT_ENABLED==='true' && process.env.PANDORA_LIVE_CHECKOUT_ENABLED==='true' && key.startsWith('sk_live_') && process.env.STRIPE_ALLOWED_COUNTRIES && process.env.NEXT_PUBLIC_SITE_URL;
 return <div className="wrap section">
 <Link className="back" href="/#series"><ArrowLeft size={16}/> Product series</Link>
 <div className="detail"><Viewer index={index}/>
 <div><p className="eyebrow">{p.category} · Concept</p><h1>{p.name}</h1>
 <p className="desc">{p.idea}</p><p className="note"><b>To be confirmed</b> {p.pending}.</p>
 <DirectPurchase slug={p.slug} name={p.name} price={enabled?directPrices[slug]:null}/>
 </div></div>
 <div className="between related"><Link href="/shop">Compare products <ArrowRight size={16}/></Link><Link href="/distributors">RRG distributors <ArrowRight size={16}/></Link></div>
 </div>
}
