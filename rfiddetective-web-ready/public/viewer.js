(() => {
 const $=s=>document.querySelector(s);
 const menu=$('.hamburger');
 const closeMenu=()=>menu.setAttribute('aria-expanded','false');
 menu.onclick=()=> menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
 });
 document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenu()});
 const results=[...document.querySelectorAll('.result')];
 results.forEach((button,i)=>button.onclick=()=>{
   results.forEach(b=>b.setAttribute('aria-expanded',String(b===button)));
   $('.screen-center strong').textContent=button.childNodes[1].textContent;
   $('.screen-center span:last-child').textContent=button.dataset.note;
   $('.glyph').textContent=['✓','=','↻','?'][i];
   $('.screen-end span').textContent='0'+(i+1)+' / 04';
 });
 const dialog=$('dialog'),film=$('video'),photo=$('.enlarged');
 document.querySelectorAll('[data-film]').forEach(btn=>btn.onclick=()=>{
   film.hidden=false;photo.hidden=true;$('.caption').textContent='RFID Detective · Prototype video';
   dialog.showModal();film.currentTime=0;film.play().catch(()=>{});
 });
 document.querySelectorAll('.photo').forEach(btn=>btn.onclick=()=>{
   film.hidden=true;photo.hidden=false;
   photo.style.backgroundImage=btn.style.backgroundImage;
   photo.setAttribute('aria-label',btn.dataset.alt);
   $('.caption').textContent=btn.dataset.caption;dialog.showModal();
 });
 $('.dismiss').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.addEventListener('close',()=>film.pause());
 const area=$('.rotator'),ctx=$('canvas').getContext('2d'),turn=$('.turn');
 const images=new Map();
 let index=0,drag,playing=false,visible=true,timer,started=false,interacted=false;
 function load(n){
   if(images.has(n))return images.get(n);
   const image=new Image();images.set(n,image);
   image.onload=()=>{if(Math.floor(index/9)===n)draw(index)};
   image.onerror=()=>{images.delete(n);setPlay(false);area.classList.remove('ready');turn.title='Could not load a view. Retry rotation.'};
   image.src=window.readerSheets?.[n] || '/media/spin-'+n+'.webp';
   return image;
 }
 function draw(next){
   index=(next%90+90)%90;
   const im=load(Math.floor(index/9));
   if(!im.complete||!im.naturalWidth)return;
   ctx.clearRect(0,0,640,640);
   ctx.drawImage(im,(index%3)*640,Math.floor((index%9)/3)*640,640,640,0,0,640,640);
   area.classList.add('ready');area.setAttribute('aria-valuenow',String(index*4));
   area.setAttribute('aria-valuetext',(index*4)+' degrees from initial view');
 }
 function warm(){
   if(started)return;
   started=true;
   for(let n=0;n<10;n++)load(n);
 }
 function setPlay(on){
   playing=on;clearInterval(timer);
   turn.setAttribute('aria-pressed',String(on));
   turn.setAttribute('aria-label',on?'Pause rotation':'Play rotation');
   if(on){
     warm();
     timer=setInterval(()=>{
       if(!visible || document.hidden ||dialog.open)return;
       const im=load(Math.floor(((index+1)%90)/9));
       if(im.complete && im.naturalWidth)draw(index+1);
     },60);
   }
 }
 turn.onclick=()=>{interacted=true;setPlay(!playing)};
 area.onpointerdown=e=>{
   if(!e.isPrimary)return;
   interacted=true;warm();setPlay(false);
   area.setPointerCapture(e.pointerId);drag=[e.clientX,index];
 };
 area.onpointermove=e=>{if(drag && e.isPrimary)draw(drag[1]+Math.round((drag[0]-e.clientX)*90/area.offsetWidth))};
 area.onlostpointercapture=()=>{drag=null};
 area.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','Home','End',' '].includes(e.key))return;
   e.preventDefault();interacted=true;warm();
   if(e.key===' '){setPlay(!playing);return}
   setPlay(false);draw(e.key==='Home'?0:e.key==='End'?89:index+(e.key==='ArrowLeft'?-1:1));
 };
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting});
 observer.observe(area);
 reduced.addEventListener('change',()=>{if(reduced.matches)setPlay(false)});
 // One full turn on entry, then hold the front angle.
 if(!reduced.matches && !navigator.connection?.saveData){
  setTimeout(()=>{
   if(interacted||!visible||reduced.matches)return;
   setPlay(true);
   let moved=false;
   const stop=setInterval(()=>{
    if(interacted||!playing){clearInterval(stop);return}
    if(index>0)moved=true;
    if(moved && index===0){setPlay(false);clearInterval(stop)}
   },30);
  },2200);
 }
})();
