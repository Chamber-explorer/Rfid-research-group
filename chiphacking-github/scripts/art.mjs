import {writeFileSync} from 'node:fs';
const colors=['#65f8a0','#5bd6d2','#a29dfc','#8db8ff','#63eac0','#f3bf77'];
for(const [i,name] of ['traces','coil','layers','package','wave','grid'].entries()){
 const c=colors[i]; let shapes='';
 for(let j=0;j<14;j++){
  let y=20+j*24, x=35+(j%5)*24;
  shapes+=`<path d="M0 ${y} H${x} l38 38 H${180+j*8}" opacity=".55"/><circle cx="${180+j*8}" cy="${y+38}" r="3" fill="${c}"/>`;
 }
 let center='';
 if(i===1){for(let j=0;j<6;j++)center+=`<rect x="${285+j*11}" y="${30+j*11}" width="${315-j*22}" height="${290-j*22}" rx="25"/>`;}
 else if(i===4){for(let j=0;j<5;j++)center+=`<path d="M230 ${90+j*37} q45 -60 90 0 t90 0 t90 0 t90 0 t90 0"/>`;}
 else{for(let j=0;j<12;j++){let x=314+j*23;center+=`<path d="M${x} 61 v33 M${x} 252 v33 M280 ${95+j*14} h34 M568 ${95+j*14} h34"/>`;}
 center+='<rect x="314" y="94" width="254" height="158" rx="9" fill="#172725"/><rect x="331" y="110" width="220" height="126" rx="5" fill="#101c1c"/><path d="M356 202 l32 -53 29 35 35 -58 47 65 27 -23"/>';}
 writeFileSync('public/art/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350"><defs><radialGradient id="g"><stop stop-color="#1c3530"/><stop offset="1" stop-color="#080f10"/></radialGradient></defs><path fill="url(#g)" d="M0 0h640v350H0z"/><g stroke="${c}" stroke-width="2" fill="none">${shapes}${center}</g></svg>`);
}
