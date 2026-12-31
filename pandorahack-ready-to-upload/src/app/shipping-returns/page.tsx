import {email} from '@/lib/series';
export const metadata={title:'Shipping and returns',description:'Information on proposed direct sales and distributor policies for PandoraHack.',alternates:{canonical:'/shipping-returns'}};
export default function Shipping(){return <article className="wrap section prose"><h1>Shipping &amp; returns</h1>
<h2>Direct enquiries</h2><p>Online ordering is currently unavailable. Shipping regions, fees, dispatch dates and return periods for direct orders have not been announced. An enquiry involves no payment or commitment.</p>
<h2>Regional sellers</h2><p>Check availability, total delivered cost, warranty and return conditions with your chosen seller before ordering. For an existing distributor order, contact the seller on your receipt.</p>
<h2>Questions for RRG</h2><p>For information about a particular product and region, email <a href={'mailto:'+email}>{email}</a>.</p></article>}
