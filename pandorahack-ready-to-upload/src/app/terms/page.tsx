import {email} from '@/lib/series';
export const metadata={title:'Terms of use',description:'How to interpret PandoraHack concepts, enquiries and external links.',alternates:{canonical:'/terms'}};
export default function Terms(){return <article className="wrap section prose"><h1>Terms of use</h1>
<h2>Product concepts</h2><p>RFID Research Group presents PandoraHack as a series in development. Images and exploded views illustrate design ideas. They do not specify final dimensions, electronics, compatibility or performance.</p>
<h2>Enquiries</h2><p>An email requests information. It does not place an order, reserve stock or create a distribution agreement. Check final specifications and commercial terms with the seller before making a purchase.</p>
<h2>Responsible use</h2><p>Use hardware only on equipment that you own or have permission to work with. Observe applicable local rules for electronics, wireless devices and personal data.</p>
<h2>External sites</h2><p>Distributor websites are independently operated. Check their policies and product details directly. For questions about this site, email <a href={'mailto:'+email}>{email}</a>.</p></article>}
