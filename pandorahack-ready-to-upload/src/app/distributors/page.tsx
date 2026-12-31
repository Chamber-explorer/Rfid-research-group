import {distributorNetwork,email} from '@/lib/series';
import {ArrowUpRight} from 'lucide-react';
export const metadata={title:'Regional distributors',description:'Find regional contacts in the RFID Research Group distributor network. Confirm product availability directly with the seller.',alternates:{canonical:'/distributors'}};
export default function Distributors(){return <section className="wrap section"><p className="eyebrow">RFID Research Group</p><h1>Distributor directory.</h1>
<p className="desc">These companies distribute RRG hardware. A listing here does not confirm that a particular PandoraHack product is available. Check with the distributor before planning a purchase.</p>
{['Regions','Countries'].map((title,i)=><section key={title} className="regions"><h2>{title}</h2><div>{distributorNetwork.slice(i?3:0,i?7:3).map(d=><a key={d.region} href={d.url} target="_blank" rel="noopener noreferrer"><span><small>{d.region}</small>{d.name}</span><ArrowUpRight size={20}/></a>)}</div></section>)}
<p className="note">For other regions, email <a href={'mailto:'+email}>{email}</a>.</p></section>}
