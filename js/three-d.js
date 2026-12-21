
// 3D: tilt + yaltirash, orbita, parallax, hisoblagich, scroll reveal
function initTilt(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.querySelectorAll('.tilt:not([data-t])').forEach(el=>{
  el.dataset.t=1;
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   el.style.transform=`perspective(800px) rotateY(${x*18}deg) rotateX(${-y*18}deg) translateZ(14px) scale(1.04)`;
   el.style.setProperty('--gx',(x+.5)*100+'%');el.style.setProperty('--gy',(y+.5)*100+'%')});
  el.addEventListener('mouseleave',()=>el.style.transform='');
 });
}
document.addEventListener('DOMContentLoaded',()=>{
 initTilt();
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 // orbita: kub atrofida aylanuvchi emojilar
 document.querySelectorAll('.scene').forEach(sc=>{
  const o=document.createElement('div');o.className='orbit';
  ['\ud83c\udf4e','\ud83d\udcda','\ud83c\udfa8','\ud83e\uddf8','\u2b50','\ud83c\udfb6','\ud83e\udde9','\ud83d\ude82'].forEach((e,i)=>{const s=document.createElement('span');s.textContent=e;s.style.setProperty('--i',i);o.appendChild(s)});
  sc.appendChild(o);
  // sichqoncha bilan butun sahnani burish
  addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;sc.style.transform=`rotateY(${x*24}deg) rotateX(${-y*18}deg)`});
 });
 // parallax bloblar
 addEventListener('scroll',()=>{document.querySelectorAll('.blob').forEach((b,i)=>b.style.translate=`0 ${scrollY*(i?-.12:.18)}px`)},{passive:true});
 // raqam hisoblagich
 document.querySelectorAll('.stat b').forEach(b=>{const n=+b.textContent;if(!/^\d+$/.test(b.textContent))return;let c=0;const st=Math.max(1,Math.ceil(n/50));const t=setInterval(()=>{c=Math.min(n,c+st);b.textContent=c;if(c>=n)clearInterval(t)},25)});
 // scroll reveal (3D ochilish)
 if(!window.IntersectionObserver){document.querySelectorAll('section h2,.stats').forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('section h2,.stats').forEach(el=>{el.classList.add('rv');io.observe(el)});
});
