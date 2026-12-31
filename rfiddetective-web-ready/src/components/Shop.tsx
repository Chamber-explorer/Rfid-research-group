import { Icon } from './Icons'
const address='michelle@rfidresearchgroup.com'
const mail=(topic:string)=>'mailto:'+address+'?subject='+encodeURIComponent('RFID Detective — '+topic)+'&body='+encodeURIComponent('Hi Michelle,\n\nI’m interested in RFID Detective ('+topic+'). Please share availability and the next steps.\n\nCountry or region: \nQuantity: \n\nThank you.')
export function Shop(){
 return <>
 <section className="pad wrap" id="editions">
 <p className="eyebrow"><i/>Editions</p><h2>Choose your display.</h2><p className="body">Both editions use the same board and identify the same card types. Prices are in USD.</p>
 <div className="choices">
 {['Standard','Premium'].map((name,i)=><article className="choice" key={name}>
 <div className="swatches" aria-hidden="true">{(i?['#202225','#fff','#ffcb3a','#d2402a']:['#17191b','#636567','#b4b6b8','#fff']).map(c=><i key={c} style={{backgroundColor:c}}/>)}</div>
 <h3>{name}</h3><p>{i?'Four-color':'Grayscale'} e-ink display</p>
 <div><strong>{i?'$99':'$60'}</strong><a href={mail(name+' edition')} aria-label={'Ask about '+name+' availability'}>Ask about availability <Icon name="out"/></a></div>
 </article>)}
 </div>
 <div className="box"><h3>In the box</h3><p>RFID Detective reader, USB-C cable, lanyard and stickers.</p></div>
 </section>
 <section className="faq" id="faq"><div className="wrap split">
 <div><p className="eyebrow"><i/>FAQ</p><h2>Common questions.</h2></div>
 <div>{[
 ['Which cards can I check?','RFID Detective covers 13.56 MHz HF and 125 kHz LF cards. Identification depends on the signatures available for each chip.'],
 ['Does “Unknown” mean a card is counterfeit?','No. It means the reader could not match the card to a verified signature. Check the companion app for updates.'],
 ['What is the difference between the editions?','Standard has a grayscale e-ink display. Premium uses four colors. The reader electronics and identification features are the same.'],
 ['Is the 360° view a product photograph?','The interactive view is a 3D illustration based on the prototype. The Hardware section shows the actual device on video.'],
 ['How can I place an order?','Select an edition to open a prefilled email to RRG. Include your region and quantity so the team can confirm availability. No payment is collected on this site.']
 ].map(([q,a])=><details key={q}><summary>{q}<Icon name="plus"/></summary><p>{a}</p></details>)}</div>
 </div></section>
 <footer id="purchase"><div className="wrap">
 <div className="business"><div><p className="eyebrow"><i/>RFID Research Group</p><h2>Sales &amp; distribution.</h2>
 <a className="email" href={'mailto:'+address}>{address}</a></div><a className="button" href={mail('Distribution or bulk order')}>Business enquiries <Icon name="out"/></a></div>
 <div className="foot"><a className="rrg-full" aria-label="RFID Research Group website" href="https://www.rfidresearchgroup.com/" target="_blank" rel="noopener noreferrer"/><small>© 2026 RFID Research Group</small><a href="#top">Back to top <Icon name="up"/></a></div>
 </div></footer>
 </>
}
