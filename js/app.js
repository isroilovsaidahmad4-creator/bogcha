(function(){let th='light';try{th=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}document.documentElement.dataset.theme=th})();
const PAGES=[['index.html','Bosh sahifa'],['bogchalar.html','Bog‘chalar'],['solishtirish.html','Solishtirish'],['narxlar.html','Narxlar'],['ovqatlanish.html','Ovqat'],['davomat.html','Davomat'],['sharhlar.html','Sharhlar'],['faktlar.html','100 fakt'],['statistika.html','Statistika'],['ko-mak.html','Ko‘proq']];
function nav(){
 const cur=location.pathname.split('/').pop()||'index.html',u=sessionStorage.getItem('user');
 document.body.insertAdjacentHTML('afterbegin',`<header class="bar"><div class="wrap"><a class="logo" href="index.html"><img src="img/logo.png" alt="Bog'chaTop" class="logo-img" style="height:64px;max-height:76px;width:auto;object-fit:contain;display:block"></a><nav id="mnav">${PAGES.map(p=>`<a class="${p[0]==cur?'on':''}" href="${p[0]}">${p[1]}</a>`).join('')}</nav><a class="btn" href="${u?(sessionStorage.getItem('role')=='admin'?'admin.html':'profil.html'):'login.html'}">${u?'Kabinet':'Kirish'}</a><button id="tgl" aria-label="Mavzu">🌓</button><button id="burger" aria-label="Menyu">☰</button></div></header><div class="blob" style="width:300px;height:300px;background:var(--a1);top:10%;left:-80px"></div><div class="blob" style="width:260px;height:260px;background:var(--a3);bottom:5%;right:-60px"></div>`);
 document.body.insertAdjacentHTML('beforeend','<footer>© 2026 BogchaPremium • Toshkent xususiy bog‘chalari — ota-onalar uchun qo‘llanma</footer>');
 document.getElementById('tgl').onclick=()=>{const t=document.documentElement.dataset.theme=='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
 const bg=document.getElementById('burger'),mn=document.getElementById('mnav');
 if(!bg||!mn)return;
 const closeM=()=>{mn.classList.remove('open');bg.textContent='☰';document.body.style.overflow=''};
 bg.onclick=()=>{const o=mn.classList.toggle('open');bg.textContent=o?'✕':'☰';document.body.style.overflow=o?'hidden':''};
 mn.addEventListener('click',e=>{if(e.target.closest('a'))closeM()});
 addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
 addEventListener('resize',()=>{if(innerWidth>900)closeM()});
}
const $=s=>document.querySelector(s);
const sc=x=>Object.values(x.f||{}).filter(v=>v===1).length;
const stars=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
const curKG=d=>d.find(i=>i.id==new URLSearchParams(location.search).get('id'))||d[0];
function card(x){return `<a class="card tilt" href="tanlash.html?id=${x.id}"><div class="art" style="background:linear-gradient(135deg,hsl(${x.hue},85%,70%),hsl(${(x.hue+50)%360},85%,60%))">${x.icon}</div><h3>${x.name}</h3><p class="meta">${x.district} \u2022 ${x.year?x.year+'-yildan':'yili noma\u2019lum'}</p><p class="meta"><span class="badge o">${x.rating?'\u2605 '+x.rating:'Baho yo\u2018q'}</span><span class="badge">${x.kids?x.kids+' bola':'bolalar: ?'}</span><span class="badge p">✔ ${sc(x)}/100</span></p><p class="meta">${x.price?'<b>'+fmt(x.price)+'</b>/oy':'Narx: bog\u2018chadan so\u2018rang'}${x.phone?' • 📞 '+x.phone:''}</p></a>`}
function table(cols,rows){return `<div class="scroll"><table><tr>${cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c[1](r)}</td>`).join('')}</tr>`).join('')}</table></div>`}
const CUBE=(a)=>`<div class="scene"><div class="cube">${a.map(e=>`<i>${e}</i>`).join('')}</div></div>`;

function factsBlock(x){const f=x.f||{};let y=0,n=0,u=0;FACTS.forEach((_,i)=>{f[i]===1?y++:f[i]===0?n++:u++});
 return `<h2 style="margin-top:30px">100 fakt bo\u2018yicha moslik</h2><div class="stats"><div class="stat"><b>${y}</b>Bor</div><div class="stat"><b>${n}</b>Yo\u2018q</div><div class="stat"><b>${u}</b>Noma\u2018lum</div><div class="stat"><b>${y+n?Math.round(y/(y+n)*100)+'%':'?'}</b>Tasdiqlanganlardan mos</div></div><p style="margin:12px 0">Noma\u2019lum \u2014 rasmiy manbada tasdiqlanmagan. Bog\u2018cha bilan gaplashib aniqlang.</p><button class="btn" onclick="cpQ(${x.id})">Noma\u2019lum savollarni nusxalash</button><div class="grid" style="margin-top:16px">${FACTS.map((t,i)=>`<div class="card"><span class="badge ${f[i]===1?'':f[i]===0?'p':'o'}">${f[i]===1?'\u2705 Bor':f[i]===0?'\u274c Yo\u2018q':'\u2754 Noma\u2018lum'}</span> <b>${i+1}. ${t[0]}</b><p>${t[1]}</p></div>`).join('')}</div>`}
function cpQ(id){const x=KGs().find(z=>z.id==id),t='\u201c'+x.name+'\u201d bog\u2018chasidan so\u2018rang:\n'+FACTS.map((t,i)=>[i,t]).filter(a=>(x.f||{})[a[0]]==null).map(a=>(a[0]+1)+'. '+a[1][0]+'?').join('\n');try{navigator.clipboard.writeText(t).then(()=>alert('Nusxalandi'))}catch(e){prompt('Nusxa oling:',t)}}

const V={
home(d){return `<div class="wrap"><div class="hero"><div><h1>Toshkentdagi eng yaxshi bog‘chani toping</h1><p style="margin:16px 0 24px;font-size:1.15rem">Ota-onalar uchun: narx, ovqat, davomat, sharhlar va 100 ta sharoit bo‘yicha tekshiruv — hammasi bir joyda.</p><a class="btn" href="bogchalar.html">Bog‘chalarni ko‘rish</a> <a class="btn ghost" href="solishtirish.html">Solishtirish</a></div>${CUBE(['🧸','🎨','📚','🍎','⭐','🎶'])}</div>
 <div class="stats"><div class="stat tilt"><b>${d.length}</b>Bog‘cha</div><div class="stat tilt"><b>${d.reduce((a,b)=>a+(b.kids||0),0)}</b>Bola</div><div class="stat tilt"><b>${d.reduce((a,b)=>a+(b.staff||0),0)}</b>Xodim</div><div class="stat tilt"><b>${(d.filter(x=>x.rating).length?d.reduce((a,b)=>a+(b.rating||0),0)/d.filter(x=>x.rating).length:0).toFixed(1)}</b>O‘rtacha reyting</div></div>
 <section><h2>Eng yuqori baholanganlar</h2><div class="grid">${[...d].sort((a,b)=>(b.rating||0)-(a.rating||0)).slice(0,6).map(card).join('')}</div></section></div>`},
list(d){return `<div class="wrap"><section><h2>Barcha xususiy bog‘chalar</h2><div class="tools"><input id="q" placeholder="Nom yoki tuman..."><select id="s"><option value="rating">Reyting</option><option value="price">Narx</option><option value="kids">Bolalar soni</option><option value="score">Sharoit bali (100 fakt)</option><option value="year">Ochilgan yil</option></select><select id="dt"><option value="">Barcha tumanlar</option>${[...new Set(d.map(x=>x.district))].map(t=>`<option>${t}</option>`).join('')}</select><select id="bd"><option value="">Har qanday narx</option><option value="3000000">3 mln gacha</option><option value="4000000">4 mln gacha</option><option value="5000000">5 mln gacha</option></select></div><p id="cnt" style="margin-bottom:12px;font-weight:800"></p><div class="grid" id="g"></div><div style="text-align:center;margin-top:26px"><button class="btn" id="more" style="display:none">Yana ko‘rsatish</button></div></section></div>`},
detail(d){const x=curKG(d);return `<div class="wrap"><section><div class="hero"><div><h1>${x.name}</h1><p>${x.district} \u2022 ${x.year?x.year+'-yilda ochilgan':'ochilgan yili tasdiqlanmagan'}</p><p>\ud83d\udccd ${x.addr}</p><p>${x.phone?`\ud83d\udcde <a href="tel:${x.phone.replace(/\s/g,'')}"><b>${x.phone}</b></a>`:`\ud83d\udcde <a href="https://2gis.uz/tashkent/search/${encodeURIComponent(x.name)}" target="_blank" rel="noopener"><b>Telefonni 2GIS da ko\u2018rish</b></a>`}</p><p><small>Manba: ${x.src}</small></p><p><span class="badge o">${x.rating?stars(x.rating)+' '+x.rating:'Baho yo\u2018q'}</span><span class="badge">${x.age}</span><span class="badge p">${x.hours}</span></p></div>${CUBE([x.icon,'📚','🍎','🎨','⭐','🎶'])}</div>
 <div class="stats"><div class="stat"><b>${x.kids??'—'}</b>Bola</div><div class="stat"><b>${x.staff??'—'}</b>Xodim</div><div class="stat"><b>${x.att?x.att+'%':'—'}</b>Davomat</div><div class="stat"><b>${fmt(x.price)}</b>Oylik</div><div class="stat"><b>${fmt(x.daily)}</b>Kunlik</div></div>
 <div class="card" style="margin-top:24px"><h3>📞 Aloqa</h3><p><b style="font-size:1.4rem">${x.phone||"Raqam hali kiritilmagan"}</b></p><p>${x.district} tumani • ${x.hours} • ${x.age}</p><p style="opacity:.7;font-size:.85rem">Raqamni bog‘cha bilan tekshirib oling.</p></div>
 <h2 style="margin-top:30px">100 ta fakt bo‘yicha moslik: ${sc(x)} / 100</h2><div class="bar2 b3d"><i style="width:${sc(x)}%"></i></div><div class="tools" id="fb" style="margin-top:14px"></div><div id="fx"></div>
 <div class="two" style="margin-top:24px"><div class="card pro"><h3>Afzalliklari</h3>${x.pros.map(p=>`<p>✅ ${p}</p>`).join('')}</div><div class="card con"><h3>Kamchiliklari</h3>${x.cons.map(p=>`<p>⚠️ ${p}</p>`).join('')}</div></div>
 <h2 style="margin-top:30px">Ovqatlanish</h2><div class="card">${x.meals.map(m=>`<p>🍽️ ${m}</p>`).join('')}</div>
 <h2 style="margin-top:30px">Sharhlar</h2>${x.reviews.map(r=>`<div class="card rev"><b>${r.n}</b> <span class="st">${stars(r.s)}</span><p>${r.t}</p></div>`).join('')}${factsBlock(x)}</section></div>`},
compare(d){const o=i=>d.map((x,j)=>`<option value="${x.id}" ${j==i?'selected':''}>${x.name}</option>`).join('');return `<div class="wrap"><section><h2>Bog‘chalarni solishtirish</h2><p>3 tagacha tanlang:</p><div class="tools"><select class="cs">${o(0)}</select><select class="cs">${o(1)}</select><select class="cs">${o(2)}</select></div><div id="ct"></div></section></div>`},
prices(d){
  const list=Array.isArray(d)&&d.length?d:KG0;
  const rows=[...list].filter(Boolean).sort((a,b)=>(Number(a.price)||1e12)-(Number(b.price)||1e12));
  return `<div class="wrap"><section><h2>Narxlar va kunlik to‘lovlar</h2>${table([
    ['Bog‘cha',r=>r.name||'—'],
    ['Oylik',r=>fmt(r.price)],
    ['Kunlik',r=>fmt(r.daily||(r.price?Math.round(Number(r.price)/22/1000)*1000:null))],
    ['Yillik',r=>r.price?fmt(Number(r.price)*12):'—']
  ],rows)}</section></div>`;
},
meals(d){return `<div class="wrap"><section><h2>Ovqatlanish tartibi</h2><div class="grid">${d.map(x=>`<div class="card tilt"><h3>${x.icon} ${x.name}</h3>${x.meals.map(m=>`<p>🍽️ ${m}</p>`).join('')}</div>`).join('')}</div></section></div>`},
attend(d){
  const list=Array.isArray(d)&&d.length?d:KG0;
  const rows=[...list].filter(Boolean).sort((a,b)=>(Number(b.att)||0)-(Number(a.att)||0));
  return `<div class="wrap"><section><h2>Davomat</h2>${table([
    ['Bog‘cha',r=>r.name||'—'],
    ['Davomat',r=>{const p=Math.max(0,Math.min(100,Number(r.att)||0));return `<div class="bar2" style="width:100%;min-width:120px;background:rgba(128,128,128,.18);border-radius:999px;overflow:hidden;height:14px"><i style="display:block;height:100%;width:${p}%;background:var(--a1,#3b82f6);border-radius:999px"></i></div>`}],
    ['%',r=>`${Math.max(0,Math.min(100,Number(r.att)||0))}%`]
  ],rows)}</section></div>`;
},
reviews(d){return `<div class="wrap"><section><h2>Ota-onalar sharhlari</h2><div class="grid">${d.flatMap(x=>x.reviews.map(r=>`<div class="card tilt rev"><b>${x.name}</b><br><span class="st">${stars(r.s)}</span><p>${r.t}</p><small>— ${r.n}</small></div>`)).join('')}</div></section></div>`},
stats(d){return `<div class="wrap"><section><h2>Statistika</h2>${table([['Bog‘cha',r=>r.name],['Tuman',r=>r.district||'Noma’lum'],['Ochilgan',r=>r.year||'—'],['Bolalar',r=>r.kids??'—'],['Xodimlar',r=>r.staff??'—'],['1 xodimga bola',r=>(r.kids&&r.staff?(r.kids/r.staff).toFixed(1):'—')],['Telefon',r=>r.phone||'Kiritilmagan']],d)}</section></div>`},
pros(d){return `<div class="wrap"><section><h2>Afzalliklar</h2><div class="grid">${d.map(x=>`<div class="card pro"><h3>${x.name}</h3>${x.pros.map(p=>`<p>✅ ${p}</p>`).join('')}</div>`).join('')}</div></section></div>`},
cons(d){return `<div class="wrap"><section><h2>Kamchiliklar</h2><div class="grid">${d.map(x=>`<div class="card con"><h3>${x.name}</h3>${x.cons.map(p=>`<p>⚠️ ${p}</p>`).join('')}</div>`).join('')}</div></section></div>`},
history(d){return `<div class="wrap"><section><h2>Ochilgan yillar</h2>${table([['Yil',r=>r.year||'—'],['Bog‘cha',r=>r.name],['Tajriba',r=>(r.year?(2026-r.year)+' yil':'—')]],[...d].sort((a,b)=>(a.year||9999)-(b.year||9999)))}</section></div>`},
districts(d){const g={};d.forEach(x=>(g[x.district]=g[x.district]||[]).push(x));return `<div class="wrap"><section><h2>Tumanlar bo‘yicha</h2><div class="grid">${Object.keys(g).map(t=>`<div class="card tilt"><h3>📍 ${t} (${g[t].length})</h3>${g[t].slice(0,12).map(x=>`<p><a href="tanlash.html?id=${x.id}">${x.name}</a></p>`).join('')}<p><a href="bogchalar.html"><b>Hammasi →</b></a></p></div>`).join('')}</div></section></div>`},
facts(){return `<div class="wrap"><section><h2>Xususiy bog‘chalarda 100 ta asosiy fakt</h2><p style="margin-bottom:14px">Umumiy ma’lumot. Aniq sharoit har bir bog‘chada farq qiladi — shartnomadan oldin so‘rab oling. Soliq va qonuniy bandlarni rasmiy manbada tekshiring.</p><div class="tools"><input id="fq" placeholder="Fakt bo‘yicha qidirish..."></div><div class="tools" id="fc"></div><div class="grid" id="fg"></div></section></div>`},
text(d,key,title){return `<div class="wrap"><section><h2>${title}</h2><div class="grid">${TXT[key].map(s=>{const p=s.split('|');return `<div class="card tilt"><h3>${p[0]}</h3><p>${p[1]}</p></div>`}).join('')}</div></section></div>`},
more(){const L=[['faktlar.html','100 ta fakt'],['tarix.html','Tarix'],['tumanlar.html','Tumanlar'],['afzalliklar.html','Afzalliklar'],['kamchiliklar.html','Kamchiliklar'],['faq.html','Savollar'],['dasturlar.html','Dasturlar'],['xavfsizlik.html','Xavfsizlik'],['maslahatlar.html','Maslahatlar'],['yangiliklar.html','Yangiliklar'],['hujjatlar.html','Hujjatlar'],['haqimizda.html','Biz haqimizda'],['aloqa.html','Aloqa'],['register.html','Ro‘yxatdan o‘tish']];return `<div class="wrap"><section><h2>Ko‘proq</h2><div class="grid">${L.map(l=>`<a class="card tilt" href="${l[0]}"><h3>${l[1]}</h3></a>`).join('')}</div></section></div>`}
};
function mount(){
 try{nav();}catch(e){console.error(e)}
 const v=document.body.dataset.view,app=$('#app');
 if(!app)return;
 let d=[];
 try{d=KGs()||KG0||[];}catch(e){console.error(e);d=KG0||[];}
 if(!Array.isArray(d)||!d.length)d=KG0||[];
 const T={faq:'Ko‘p so‘raladigan savollar',about:'Biz haqimizda',contact:'Aloqa',tips:'Maslahatlar',news:'Yangiliklar',docs:'Kerakli hujjatlar',programs:'Ta’lim dasturlari',safety:'Xavfsizlik'};
 const M={home:'home',list:'list',detail:'detail',compare:'compare',prices:'prices',meals:'meals',attend:'attend',reviews:'reviews',stats:'stats',pros:'pros',cons:'cons',history:'history',districts:'districts',facts:'facts',more:'more'};
 if(M[v]){
  try{app.innerHTML=V[M[v]](d);}catch(e){console.error(e);app.innerHTML=V[M[v]](KG0);}
}else if(T[v]){
  app.innerHTML=V.text(d,v,T[v]);
}
if(!app.innerHTML.trim()&&(v==='prices'||v==='attend')){
  app.innerHTML=V[v==='prices'?'prices':'attend'](KG0);
}
 if(v=='list'){let n=24;const r=reset=>{if(reset!==false)n=24;const q=$('#q').value.toLowerCase(),s=$('#s').value,t=$('#dt').value,b=+$('#bd').value||1e12;
  const L=d.filter(x=>(x.name+x.district).toLowerCase().includes(q)&&(!t||x.district==t)&&(b>=1e12||x.price==null||x.price<=b)).sort((a,c)=>s=='score'?sc(c)-sc(a):s=='price'?(a.price||1e12)-(c.price||1e12):s=='year'?(a.year||9999)-(c.year||9999):(c[s]||0)-(a[s]||0));
  $('#cnt').textContent=L.length+' ta bog‘cha topildi';$('#g').innerHTML=L.slice(0,n).map(card).join('')||'<p>Hech narsa topilmadi.</p>';$('#more').style.display=L.length>n?'inline-block':'none';window.initTilt&&initTilt()};
  ['#q'].forEach(i=>$(i).oninput=()=>r());['#s','#dt','#bd'].forEach(i=>$(i).onchange=()=>r());$('#more').onclick=()=>{n+=24;r(false)};r()}
 if(v=='facts'){let cat=-1;const st=FCATS.map((x,i)=>FCATS.slice(0,i).reduce((s,y)=>s+y[2],0));
  const r=()=>{const q=$('#fq').value.toLowerCase();$('#fc').innerHTML=`<button class="mini" data-c="-1" style="${cat<0?'':'opacity:.6'}">Hammasi (100)</button>`+FCATS.map((x,i)=>`<button class="mini" data-c="${i}" style="${cat==i?'':'opacity:.6'}">${x[1]} ${x[0]} (${x[2]})</button>`).join('');
   $('#fg').innerHTML=FACTS.map((f,i)=>({f,n:i+1,c:st.filter(s=>s<=i).length-1})).filter(o=>(cat<0||o.c==cat)&&o.f.join(' ').toLowerCase().includes(q)).map(o=>`<div class="card tilt"><span class="badge p">${FCATS[o.c][1]} ${o.n}</span><h3 style="margin:8px 0">${o.f[0]}</h3><p>${o.f[1]}</p></div>`).join('')||'<p>Hech narsa topilmadi.</p>';
   document.querySelectorAll('#fc [data-c]').forEach(b=>b.onclick=()=>{cat=+b.dataset.c;r()});window.initTilt&&initTilt()};$('#fq').oninput=r;r()}
 if(v=='detail'){const x=curKG(d);let m='all';const N0=Object.values(x.f||{}).filter(v=>v===0).length;
  const r=()=>{$('#fb').innerHTML=[['all','Hammasi (100)'],['yes','✅ Bor ('+sc(x)+')'],['no','❌ Yo‘q ('+N0+')'],['unk','❓ Noma’lum ('+(100-sc(x)-N0)+')']].map(b=>`<button class="mini" data-m="${b[0]}" style="${m==b[0]?'':'opacity:.6'}">${b[1]}</button>`).join('');
   let i0=0;$('#fx').innerHTML=FCATS.map(c=>{const xf=x.f||{};const it=FACTS.slice(i0,i0+c[2]).map((f,j)=>({f,ok:xf[i0+j]===1?1:xf[i0+j]===0?0:2,n:i0+j+1})).filter(o=>m=='all'||m==['no','yes','unk'][o.ok]);i0+=c[2];
    return it.length?`<h3 style="margin:22px 0 10px">${c[1]} ${c[0]}</h3><div class="grid">${it.map(o=>`<div class="card tilt ${['fn','fy','fu'][o.ok]}"><span class="badge ${o.ok==1?'':'p'}">${['❌ Yo‘q','✅ Bor','❓ Noma’lum'][o.ok]} • ${o.n}</span><h3 style="margin:6px 0">${o.f[0]}</h3><p>${o.f[1]}</p></div>`).join('')}</div>`:''}).join('');
   document.querySelectorAll('#fb [data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;r()});window.initTilt&&initTilt()};r()}
 if(v=='compare'){const rows=[['Tuman',x=>x.district||'Noma’lum'],['Ochilgan',x=>x.year||'—'],['Bolalar',x=>x.kids??'—'],['Xodimlar',x=>x.staff??'—'],['Oylik',x=>fmt(x.price)],['Kunlik',x=>fmt(x.daily)],['Davomat',x=>x.att?x.att+'%':'—'],['Reyting',x=>x.rating??'Baho yo‘q'],['Sharoit bali',x=>sc(x)+' / 100'],['Telefon',x=>x.phone||'Kiritilmagan'],['Afzallik',x=>(x.pros||[]).join(', ')||'—'],['Kamchilik',x=>(x.cons||[]).join(', ')||'—']];
  const r=()=>{const c=[...document.querySelectorAll('.cs')].map(s=>d.find(x=>x.id==s.value)).filter(Boolean);$('#ct').innerHTML=table([['',z=>z.l]].concat(c.map(x=>[x.name,z=>z.f(x)])),rows.map(z=>({l:z[0],f:z[1]})))};
  document.querySelectorAll('.cs').forEach(s=>s.onchange=r);r()}
}
document.addEventListener('DOMContentLoaded',()=>{
 try{mount();}catch(err){
  console.error(err);
  const el=document.querySelector('#app');
  if(el)el.innerHTML='<div class="wrap"><section class="card"><h2>Sahifani yuklashda xatolik</h2><p>'+String(err.message||err)+'</p></section></div>';
 }
 try{window.initTilt&&initTilt();}catch(e){}
});
