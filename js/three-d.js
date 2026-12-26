function initTilt(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.querySelectorAll('.tilt:not([data-t])').forEach(el=>{
  el.dataset.t=1;
  let raf=0,lx=0,ly=0;
  el.addEventListener('mousemove',e=>{
   lx=e.clientX;ly=e.clientY;
   if(raf)return;
   raf=requestAnimationFrame(()=>{
    raf=0;
    const r=el.getBoundingClientRect(),x=(lx-r.left)/r.width-.5,y=(ly-r.top)/r.height-.5;
    el.style.transform=`perspective(800px) rotateY(${x*18}deg) rotateX(${-y*18}deg) translateZ(14px) scale(1.04)`;
    el.style.setProperty('--gx',(x+.5)*100+'%');
    el.style.setProperty('--gy',(y+.5)*100+'%');
   });
  },{passive:true});
  el.addEventListener('mouseleave',()=>{if(raf){cancelAnimationFrame(raf);raf=0}el.style.transform=''});
 });
}
document.addEventListener('DOMContentLoaded',()=>{
 initTilt();
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const scenes=document.querySelectorAll('.scene');
 if(scenes.length){
  scenes.forEach(sc=>{
   const o=document.createElement('div');o.className='orbit';
   ['\ud83c\udf4e','\ud83d\udcda','\ud83c\udfa8','\ud83e\uddf8','\u2b50','\ud83c\udfb6','\ud83e\udde9','\ud83d\ude82'].forEach((e,i)=>{const s=document.createElement('span');s.textContent=e;s.style.setProperty('--i',i);o.appendChild(s)});
   sc.appendChild(o);
  });
  let sraf=0,sx=0,sy=0;
  addEventListener('mousemove',e=>{
   sx=e.clientX;sy=e.clientY;
   if(sraf)return;
   sraf=requestAnimationFrame(()=>{
    sraf=0;
    const x=sx/innerWidth-.5,y=sy/innerHeight-.5;
    scenes.forEach(sc=>sc.style.transform=`rotateY(${x*24}deg) rotateX(${-y*18}deg)`);
   });
  },{passive:true});
 }
 const blobs=document.querySelectorAll('.blob');
 if(blobs.length){
  let braf=0;
  addEventListener('scroll',()=>{
   if(braf)return;
   braf=requestAnimationFrame(()=>{
    braf=0;
    const y=scrollY;
    blobs.forEach((b,i)=>b.style.transform=`translate3d(0,${y*(i?-.12:.18)}px,0)`);
   });
  },{passive:true});
 }
 document.querySelectorAll('.stat b').forEach(b=>{const n=+b.textContent;if(!/^\d+$/.test(b.textContent))return;let c=0;const st=Math.max(1,Math.ceil(n/50));const t=setInterval(()=>{c=Math.min(n,c+st);b.textContent=c;if(c>=n)clearInterval(t)},25)});
 if(!window.IntersectionObserver){document.querySelectorAll('section h2,.stats').forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('section h2,.stats').forEach(el=>{el.classList.add('rv');io.observe(el)});
});
const textureLoader = new THREE.TextureLoader();
const logoTexture = textureLoader.load('img/Логотип Bog\'chaTop с детьми и домиком.png');
// Silliq aylanish (60 FPS ga mos)
let clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  cube.rotation.y = t * 0.4;                 // sekin, silliq aylanish
  cube.rotation.x = Math.sin(t * 0.6) * 0.2; // yumshoq tebranish
  renderer.render(scene, camera);
}
animate();