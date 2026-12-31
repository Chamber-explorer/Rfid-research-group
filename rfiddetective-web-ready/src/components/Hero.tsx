import { Brand, Icon } from './Icons'
export function Hero(){
 return <>
 <a className="skip" href="#card-id">Skip to card identification</a>
 <header><div className="wrap bar">
 <Brand/>
 <button className="hamburger" aria-expanded="false" aria-controls="links" aria-label="Navigation menu"><Icon name="menu"/><Icon name="close"/></button>
 <nav id="links" aria-label="Sections">
 <a href="#card-id">Card ID</a><a href="#hardware">Hardware</a><a href="#editions">Editions</a><a href="#faq">FAQ</a>
 </nav>
 <a className="button compact" href="#purchase">Contact RRG <Icon name="out"/></a>
 </div></header>
 <section className="hero">
 <div className="wrap stage">
 <div className="intro">
 <p className="eyebrow"><i/>RFID / NFC card identifier</p>
 <h1>RFID<br/>Detective<span>.</span></h1>
 <p className="deck">Identify genuine, aftermarket and UID-changeable cards on both HF and LF. If the reader can’t verify a card, it shows “Unknown.”</p>
 <div className="actions"><a className="button" href="#editions">Compare editions <Icon name="arrow"/></a>
 <button className="watch" data-film=""><span><Icon name="play"/></span>Watch video</button></div>
 </div>
 <div className="viewer">
 <div className="dial" aria-hidden="true"><span/><span/><span/><span/></div>
 <div className="shadow"/>
 <div className="rotator" role="slider" aria-label="Rotate the illustrated reader" aria-valuemin={0} aria-valuemax={356} aria-valuenow={0} tabIndex={0}>
 <canvas width="640" height="640" aria-hidden="true"/>
 </div>
 <div className="controls"><button className="turn" aria-label="Play rotation" aria-pressed="false"><Icon name="play"/><Icon name="pause"/></button>
 <span>360° render</span><b/>Drag to rotate</div>
 </div>
 </div>
 </section>
 <div className="strip" id="frequencies"><div className="wrap metrics">
 {[
 ['radio','13.56 MHz','High frequency'],['wave','125 kHz','Low frequency'],['display','E-ink','Grayscale or four-color'],['bt','Bluetooth LE','Wireless updates']
 ].map(([icon,title,caption])=><div key={title}><Icon name={icon}/><div><strong>{title}</strong><small>{caption}</small></div></div>)}
 </div></div>
 </>
}
