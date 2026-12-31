import {email,enquire,series} from '@/lib/series';
import {ArrowUpRight} from 'lucide-react';
export const metadata={title:'Contact RFID Research Group',description:'Email Michelle at RRG for product availability, technical questions or distribution enquiries.',alternates:{canonical:'/contact'}};
export default function Contact(){return <div className="wrap section"><p className="eyebrow">Contact RRG</p><h1>Talk to Michelle.</h1>
<p className="desc">Choose a product or partnership enquiry to open a draft in your email app. You can edit it before sending.</p>
<a className="mailto" href={'mailto:'+email}>{email} <ArrowUpRight size={18}/></a>
<div className="enquiries">{series.map(p=><a key={p.slug} href={enquire(p.name,'I’d like more information about '+p.name+'.\n\nRegion: \nQuestion: ')}>{p.name}<ArrowUpRight/></a>)}
<a href={enquire('Distribution partnership','I’m interested in distributing PandoraHack products.\n\nCompany: \nWebsite: \nRegion: ')}>Distribution partnerships <ArrowUpRight/></a></div></div>}
