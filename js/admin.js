
// Admin panel: faqat admin roli bilan ochiladi (demo himoya)
document.addEventListener('DOMContentLoaded',()=>{
 if(document.body.dataset.view!='admin')return;
 if(sessionStorage.getItem('role')!='admin'){location.href='login.html';return}
 const app=document.getElementById('app');
 function draw(){const d=KGs();app.innerHTML=`<div class="wrap"><section><div class="admin-top"><h2>Admin panel</h2><button class="btn ghost" id="out">Chiqish</button></div>
 <div class="stats"><div class="stat"><b>${d.length}</b>Bog\u2018cha</div><div class="stat"><b>${d.reduce((a,b)=>a+(b.kids||0),0)}</b>Bolalar</div><div class="stat"><b>${JSON.parse(localStorage.getItem('users')||'[]').length}</b>Foydalanuvchi</div></div>
 <h2 style="margin-top:28px">Yangi bog\u2018cha</h2><div class="card admin-form"><input id="n" placeholder="Nom"><input id="t" placeholder="Tuman"><input id="y" type="number" placeholder="Ochilgan yil"><input id="k" type="number" placeholder="Bolalar soni"><input id="p" type="number" placeholder="Oylik narx (so\u2018m)"><button class="btn" id="add">Qo\u2018shish</button></div>
 <h2 style="margin-top:28px">Bog\u2018chalar</h2>${table([['Nom',r=>r.name],['Narx',r=>`<input type="number" value="${r.price??''}" data-p="${r.id}" style="min-width:130px">`],['Bolalar',r=>`<input type="number" value="${r.kids??''}" data-k="${r.id}" style="min-width:80px">`],['',r=>`<button class="mini del" data-d="${r.id}">O\u2018chirish</button>`]],d)}
 <button class="btn ghost" id="rs">Boshlang\u2018ich holatga qaytarish</button></section></div>`;
 document.getElementById('out').onclick=()=>{sessionStorage.clear();location.href='index.html'};
 document.getElementById('rs').onclick=()=>{try{localStorage.removeItem('kg3')}catch(e){}draw()};
 document.getElementById('add').onclick=()=>{const n=document.getElementById('n').value.trim(),p=+document.getElementById('p').value;if(!n||!p)return;
  const a=KGs();const item=mk(Date.now(),n,document.getElementById('t').value||'Toshkent',document.getElementById('addr')?document.getElementById('addr').value:'Toshkent',5,1,'Admin',null);item.year=+document.getElementById('y').value||2020;item.kids=+document.getElementById('k').value||50;item.price=p;item.daily=Math.round(p/22/1000)*1000;item.pros=['Yangi'];item.cons=['Ma\u2019lumot kiritilmagan'];a.push(item);saveKG(a);draw()};
 app.querySelectorAll('[data-p]').forEach(i=>i.onchange=()=>{const a=KGs();const x=a.find(z=>z.id==i.dataset.p);if(x){x.price=+i.value||null;x.daily=x.price?Math.round(x.price/22/1000)*1000:null;saveKG(a)}});
 app.querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>{const a=KGs();const x=a.find(z=>z.id==i.dataset.k);if(x){x.kids=+i.value||null;saveKG(a)}});
 app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{saveKG(KGs().filter(z=>z.id!=b.dataset.d));draw()})}
 draw();
});
