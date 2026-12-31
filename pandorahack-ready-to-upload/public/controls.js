(()=>{
const products=JSON.parse(document.body.dataset.series);
const q=s=>document.querySelector(s);
function close(){q('.menu')?.setAttribute('aria-expanded','false')}
function view(box,index,open){
 const p=products[index],image=box.querySelector('img'),toggle=box.querySelector('.separate');
 box.dataset.index=String(index);
 toggle.setAttribute('aria-pressed',String(open));
 toggle.querySelector('span').textContent=open?'Assembled view':'Exploded view';
 image.src=window.previewArt?.[p.slug+(open?'-open':'')]||'/'+p.slug+(open?'-open':'')+'.webp';
 image.alt=(open?p.parts:p.alt)+' — concept illustration';
 box.querySelector('strong').textContent=p.name;
 box.querySelector('small').textContent=open?p.parts:p.category;
 const link=q('.chosen');
 if(link){
 link.href='/series/'+p.slug;
 link.firstChild.textContent='View '+p.name+' ';
 }
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)image.animate([{opacity:.35,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:280});
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(button?.matches('.menu')){
 button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'));return}
 close();
 const box=button?.closest('.viewer');
 if(!box)return;
 const i=Number(box.dataset.index);
 if(button.matches('.separate'))view(box,i,button.getAttribute('aria-pressed')!=='true');
 else view(box,(i+(button.matches('.next')?1:products.length-1))%products.length,false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&q('.menu')?.getAttribute('aria-expanded')==='true'){close();q('.menu').focus()}
 const box=e.target.closest('.viewer');
 if(box&&['ArrowRight','ArrowLeft'].includes(e.key))box.querySelector(e.key==='ArrowLeft'?'.previous':'.next')?.click();
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))close()});
let origin;
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('.art'))origin=[e.clientX,e.clientY];else origin=null
});
document.addEventListener('pointercancel',()=>origin=null);
document.addEventListener('pointerup',e=>{
 if(!origin)return;
 const x=e.clientX-origin[0],y=e.clientY-origin[1];origin=null;
 if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y)*1.5)q(x>0?'.previous':'.next')?.click()
});
})();
