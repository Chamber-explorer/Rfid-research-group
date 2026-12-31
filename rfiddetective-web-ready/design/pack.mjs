import sharp from 'sharp';
const d='public/media/';
const frame=i=>'frames/'+String(i).padStart(3,'0')+'.png';
(async()=>{
await sharp(d+'rrg.webp').extract({left:113,top:92,width:276,height:276}).resize(192).png().toFile(d+'crown.png');
await sharp(frame(0)).median(3).webp({quality:94}).toFile(d+'reader.webp');
for(let i=0;i<10;i++){
 const arr=[];
 for(let j=0;j<9;j++)arr.push({input:await sharp(frame(i*9+j)).median(3).resize(640,640).png().toBuffer(),left:(j%3)*640,top:Math.floor(j/3)*640});
 await sharp({create:{width:1920,height:1920,channels:4,background:'#00000000'}}).composite(arr).webp({quality:85}).toFile(d+'spin-'+i+'.webp');
 console.log('Built sheet',i)
}
})();
