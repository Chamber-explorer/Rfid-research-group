import {email} from '@/lib/series';
export const metadata={title:'Privacy policy',description:'How RFID Research Group handles enquiries through the PandoraHack website.',alternates:{canonical:'/privacy-policy'}};
export default function Privacy(){return <article className="wrap section prose"><h1>Privacy policy</h1>
<h2>Visiting the site</h2><p>Our web host may process technical information such as an IP address, requested page, time and browser information to deliver the website and investigate errors. The product viewer and comparison page work without an account.</p>
<h2>Email enquiries</h2><p>Selecting an email link opens a draft in your mail app. When you send it, RFID Research Group receives your email address and the information you include. We use it to respond and follow up on your request. Please leave out passwords, payment card numbers and other sensitive details.</p>
<h2>Distributor websites</h2><p>Following a distributor link opens an independent website. The distributor’s privacy policy applies to information you share there.</p>
<h2>Contact</h2><p>For questions about data retention or to request access, correction or deletion of your information, email <a href={'mailto:'+email}>{email}</a>.</p></article>}
