
// Login / ro'yxatdan o'tish. DIQQAT: bu faqat frontend demo; haqiqiy himoya uchun server kerak.
const ADMIN_EMAIL='isroilovsaidahmad4@gmail.com',ADMIN_PASS='said@2013$';
function users(){try{return JSON.parse(localStorage.getItem('users'))||[]}catch(e){return[]}}
function loginForm(){return `<div class="wrap"><div class="auth card"><h2>Kirish</h2><input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Parol"><button class="btn" id="go">Kirish</button><div class="msg" id="er"></div><p style="margin-top:14px">Akkount yo\u2018qmi? <a href="register.html"><b>Ro\u2018yxatdan o\u2018ting</b></a></p></div></div>`}
function regForm(){return `<div class="wrap"><div class="auth card"><h2>Ro\u2018yxatdan o\u2018tish</h2><input id="nm" placeholder="Ism"><input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Parol (6+ belgi)"><button class="btn" id="go">Yaratish</button><div class="msg" id="er"></div></div></div>`}
function err(t){const e=document.getElementById('er');e.textContent=t;e.style.display='block'}
document.addEventListener('DOMContentLoaded',()=>{
 const v=document.body.dataset.view,app=document.getElementById('app');
 if(v=='login'){app.innerHTML=loginForm();document.getElementById('go').onclick=()=>{
  const e=document.getElementById('em').value.trim().toLowerCase(),p=document.getElementById('pw').value;
  if(e==ADMIN_EMAIL&&p==ADMIN_PASS){sessionStorage.setItem('user',e);sessionStorage.setItem('role','admin');location.href='admin.html';return}
  const u=users().find(x=>x.email==e&&x.pass==p);
  if(u){sessionStorage.setItem('user',u.name);sessionStorage.setItem('role','user');location.href='profil.html'}else err('Email yoki parol noto\u2018g\u2018ri.')}}
 if(v=='register'){app.innerHTML=regForm();document.getElementById('go').onclick=()=>{
  const n=document.getElementById('nm').value.trim(),e=document.getElementById('em').value.trim().toLowerCase(),p=document.getElementById('pw').value;
  if(!n||!e.includes('@')||p.length<6)return err('Barcha maydonni to\u2018g\u2018ri to\u2018ldiring (parol 6+ belgi).');
  const a=users();if(a.some(x=>x.email==e))return err('Bu email band.');
  a.push({name:n,email:e,pass:p});try{localStorage.setItem('users',JSON.stringify(a))}catch(x){}
  location.href='login.html'}}
 if(v=='profile'){const u=sessionStorage.getItem('user');if(!u){location.href='login.html';return}
  app.innerHTML=`<div class="wrap"><section><h2>Salom, ${u}!</h2><p>Bu sizning shaxsiy kabinetingiz.</p><button class="btn" id="out" style="margin-top:16px">Chiqish</button></section></div>`;
  document.getElementById('out').onclick=()=>{sessionStorage.clear();location.href='index.html'}}
});
