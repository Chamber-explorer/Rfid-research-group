import { Icon } from './Icons'
const results=[
 ['Genuine','The chip matches a known signature from the original manufacturer.','Original chip'],
 ['Aftermarket','The chip is a compatible replacement with a fixed identifier.','Compatible chip'],
 ['UID-changeable','The card belongs to a family that allows its unique identifier to be changed.','Configurable UID'],
 ['Unknown','The reader has no verified match. A future signature update may identify the card.','No verified match']
]
const photos=[
 ['2.3','E-ink display','A hand holding the reader with the RRG crown on its display'],
 ['3.8','Side controls','Four physical buttons on the slim right edge of the reader'],
 ['0.16','Rear texture','Raised crown and diagonal pattern on the back panel'],
 ['4.85','USB-C port','USB-C connector on the bottom edge of the reader']
]
export function Product(){
 return <>
 <section className="pad" id="card-id">
 <div className="wrap split">
 <div>
 <p className="eyebrow"><i/>Card identification</p>
 <h2>Know your card.</h2>
 <p className="body">Select a result to see what it means. The reader identifies the chip type. Access permissions are a separate check.</p>
 <div className="classify" role="group" aria-label="Example results">
 {results.map(([name,copy,short],i)=><div key={name}><button type="button" className="result" aria-expanded={i===0} aria-controls={'info-'+i} data-note={short}><small>0{i+1}</small>{name}<Icon name="plus"/></button>
 <p id={'info-'+i}>{copy}</p></div>)}
 </div>
 </div>
 <div className="example">
 <span className="mono">Illustrative result</span>
 <div className="paper" aria-live="polite">
 <div className="screen-top">RFID Detective <Icon name="radio"/></div>
 <div className="screen-center"><span className="glyph">✓</span><strong>Genuine</strong><span>Original chip</span></div>
 <div className="screen-end">Card identification <span>01 / 04</span></div>
 </div>
 </div>
 </div>
 </section>
 <section className="hardware pad" id="hardware"><div className="wrap">
 <div className="section-title"><div><p className="eyebrow"><i/>Hardware</p><h2>In the hand.</h2></div>
 <button className="watch" data-film=""><span><Icon name="play"/></span>Play original footage</button></div>
 <div className="shots">
 {photos.map(([frame,title,alt],i)=><figure key={frame}><button type="button" className="photo" aria-label={'Enlarge '+title} data-caption={title} data-alt={alt} style={{backgroundImage:'url(/media/frame'+frame+'.webp)'}}><span><Icon name="plus"/></span></button><figcaption><small>0{i+1}</small>{title}</figcaption></figure>)}
 </div>
 <div className="specs" id="app">
 <article><h3>Inside the reader</h3><p>The Nordic nRF52833 processor works with an ST25R3916 high-frequency reader and a dedicated analog circuit for 125 kHz cards.</p></article>
 <article><h3>Mobile updates</h3><p>Use the iOS or Android companion app to update firmware and add new card signatures over Bluetooth Low Energy.</p></article>
 </div>
 </div></section>
 <dialog aria-label="Product media"><button className="dismiss" aria-label="Close viewer"><Icon name="close"/></button>
 <video hidden controls playsInline muted preload="none" src="/media/reader.mp4" aria-label="Silent handheld video of RFID Detective showing the front, edges and back"/>
 <div hidden className="enlarged" role="img"/><p className="caption"/></dialog>
 </>
}
