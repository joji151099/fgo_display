const $=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="34" r="17" fill="#231f20"/><path d="M18 88c0-20 14-33 32-33s32 13 32 33z" fill="#231f20"/></svg>');
const FONTS=['Arial','Poppins','Playfair Display','Cinzel','Bebas Neue','Pacifico','Georgia','Times New Roman','Courier New'];
const S={site:null,token:localStorage.getItem('fgo-token')||'',edit:false,sel:null,els:null,item:null,persist:true};
const admin=()=>{const e=+S.token.split('.')[0];return !!S.token&&e>Date.now()};
const T=o=>({id:uid(),type:'text',x:0,y:0,w:40,size:2,color:'#1da1f2',color2:'#ffffff',grad:false,font:'Arial',rotate:0,align:'left',opacity:1,z:2,text:'',...o});
const tpl=(title,n,cn)=>[T({x:10,y:1,w:80,size:6.5,align:'center',text:title}),T({x:43,y:44,w:45,size:4.4,rotate:-10,text:n}),T({x:56,y:56,w:35,size:3,rotate:-10,text:'CN : '+cn}),
{id:uid(),type:'shape',x:41,y:60,w:56,h:.35,color:'#1da1f2',color2:'#ffffff',grad:true,rotate:-10,opacity:1,z:1},T({x:44,y:70,w:34,size:1.7,text:'Deskripsi bisa diedit oleh admin.'}),
T({x:30,y:96,w:40,size:.9,color:'#aaaaaa',align:'center',text:'©Fate/Grand Order Borneo 2026'})];
function norm(s){s.projects.forEach(p=>{p.gallery??=[];['characters','crew'].forEach(k=>(p[k]??=[]).forEach(i=>{if(!i.elements){i.elements=tpl(p.title,i.n||'Nama',i.cn||'-');delete i.n;delete i.cn}}))});return s}
async function load(){
  try{const j=await(await fetch('/api/data')).json();S.persist=j.persist;if(j.data)return norm(j.data);
    if(!j.persist){const l=localStorage.getItem('fgo-local');if(l)return norm(JSON.parse(l))}}catch{}
  return norm(await(await fetch('/seed.json')).json());
}
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2600)};
async function save(){
  try{const r=await fetch('/api/data',{method:'PUT',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.token},body:JSON.stringify(S.site)});
    if(r.ok)return toast('Tersimpan ✓');if(r.status===401)return toast('Sesi habis, silakan login ulang')}catch{}
  localStorage.setItem('fgo-local',JSON.stringify(S.site));toast('Tersimpan lokal (aktifkan Vercel Blob agar permanen)');
}
const pick=m=>new Promise(r=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=!!m;i.onchange=()=>r([...i.files]);i.click()});
async function shrink(f,max){const b=await createImageBitmap(f),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k|0;c.height=b.height*k|0;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/webp',.9))}
async function upload(f,max=2200){
  toast('Mengunggah…');const blob=await shrink(f,max);
  if(S.persist){try{const r=await fetch('/api/upload?name='+encodeURIComponent(f.name.replace(/\.\w+$/,'')+'.webp'),{method:'POST',headers:{Authorization:'Bearer '+S.token,'Content-Type':'image/webp'},body:blob});
    if(r.ok)return(await r.json()).url;toast(r.status===401?'Sesi habis, login ulang':'Upload gagal')}catch{toast('Upload gagal')}return null}
  return new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(blob)});
}
const route=()=>{const h=location.hash.replace(/^#\/?/,'').split('/');return{page:h[0]||'home',pid:h[1],sec:h[2],iid:h[3]}};
function elHTML(e,i=-1){
  const sel=S.edit&&S.sel===e.id;let inner;
  const g=`linear-gradient(90deg,${e.color},${e.color2})`;
  if(e.type==='text')inner=`<div style="font-family:${e.font},sans-serif;font-size:${e.size}cqw;text-align:${e.align};line-height:1.2;white-space:pre-wrap;${e.grad?`background:${g};-webkit-background-clip:text;background-clip:text;color:transparent`:`color:${e.color}`}">${esc(e.text)}</div>`;
  else if(e.type==='image')inner=`<img src="${esc(e.src)}" draggable="false" class="block w-full select-none pointer-events-none">`;
  else inner=`<div style="height:${e.h}cqw;background:${e.grad?g:e.color}"></div>`;
  return`<div class="el ${S.edit?'ed':''} ${sel?'sel':''} ${i>=0?'fi':''}" data-id="${e.id}" style="left:${e.x}%;top:${e.y}%;width:${e.w}%;z-index:${e.z||1};opacity:${e.opacity??1};transform:rotate(${e.rotate||0}deg);${e.type==='shape'?'transform-origin:0 50%;':''}${i>=0?`animation-delay:${i*90}ms`:''}">${inner}${sel?'<i class="rh"></i>':''}</div>`;
}
const stage=els=>`<div class="stage ${S.edit?'ed':''}">${els.map((e,i)=>elHTML(e,S.edit?-1:i)).join('')}</div>`;
function side(r){
  const P=S.site.projects,a=(h,t,l,on)=>`<a href="${h}" class="nv l${l} ${on?'on':''}">${t}</a>`;
  let n=a('#/home','Homepage',0,r.page==='home')+a('#/projects','Projects',0,r.page==='projects');
  P.forEach(p=>{const on=r.page==='p'&&r.pid===p.id;n+=a(`#/p/${p.id}/characters`,esc(p.title),1,on);
    if(on)n+=[['characters','Characters'],['crew','Crew'],['gallery','Gallery']].map(([k,t])=>a(`#/p/${p.id}/${k}`,t,2,(r.sec||'characters')===k)).join('')});
  if(admin())n+=a('#/setup','Page Setup',0,r.page==='setup');
  const logo=S.site.logo?`<img src="${esc(S.site.logo)}" class="h-12 object-contain">`:`<b class="gt" style="font-family:Poppins,sans-serif;font-size:16px;font-weight:600">${esc(S.site.name)}</b>`;
  return`<aside class="fixed left-0 top-0 h-full w-[295px] bg-white z-30 flex flex-col"><div class="p-5 h-24">${logo}</div><nav class="mt-4 flex-1 overflow-auto">${n}</nav>
  <div class="pb-6 text-center"><a href="#" data-act="${admin()?'logout':'login'}" class="btn" style="display:inline-block;padding:10px 32px">${admin()?'Logout':'Login'}</a></div></aside>
  <button id="burger" class="md:hidden fixed top-3 left-3 z-20 btn" data-act="burger">☰</button>`;
}
function projectsV(){return`<div class="p-8 md:p-12"><h1 class="gt text-4xl md:text-5xl font-semibold text-center mb-10">Projects</h1><div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">${S.site.projects.map((p,i)=>`<a href="#/p/${p.id}/characters" class="fi block rounded-3xl overflow-hidden bg-white border border-sky-100 shadow-lg shadow-sky-100 hover:shadow-2xl hover:shadow-sky-200 hover:-translate-y-2 transition duration-500" style="animation-delay:${i*100}ms"><div class="aspect-[4/3] bg-gradient-to-br from-[#0050c8] to-[#1da1f2]">${p.cover?`<img src="${esc(p.cover)}" class="w-full h-full object-cover">`:''}</div><div class="p-4 text-lg font-semibold">${esc(p.title)}</div></a>`).join('')||'<p class="text-center">Belum ada project.</p>'}</div></div>`}
function projectV(r){
  const p=S.site.projects.find(x=>x.id===r.pid),sec=r.sec||'characters';
  if(sec==='gallery')return`<div class="p-6 md:p-10"><h2 class="gt text-center text-4xl md:text-5xl font-semibold mb-8">${esc(p.title)}</h2>${admin()?`<div class="mb-4 flex gap-2"><button class="btn" data-act="addPhotos" data-pid="${p.id}">+ Tambah Foto</button></div>`:''}<div class="columns-2 md:columns-3 gap-4">${p.gallery.map((u,i)=>`<div class="relative mb-4 break-inside-avoid fi" style="animation-delay:${i*60}ms"><img src="${esc(u)}" data-lb="${esc(u)}" class="w-full rounded-2xl shadow-md cursor-zoom-in transition duration-500 hover:scale-[1.02] hover:shadow-xl">${admin()?`<button class="btn absolute top-2 right-2" data-act="delPhoto" data-pid="${p.id}" data-i="${i}">×</button>`:''}</div>`).join('')}</div>${p.gallery.length?'':'<p class="text-center">Belum ada foto.</p>'}</div>`;
  const items=p[sec],cur=items.find(i=>i.id===r.iid)||items[0];S.item=cur;S.els=cur?.elements||null;S.items=items;
  const dias=items.map(i=>`<a href="#/p/${p.id}/${sec}/${i.id}" class="dia ${i===cur?'on':''}"><div class="o"></div><img class="i" src="${esc(i.icon||PH)}"></div></a>`.replace('</div></a>','</a>')).join('');
  return`<div class="flex gap-2 p-3 md:p-6"><div class="flex flex-col gap-4 pt-10 w-[110px] items-center flex-none">${dias}${admin()?`<button class="btn" data-act="addItem" data-pid="${p.id}" data-sec="${sec}" title="Tambah">＋</button>`:''}</div><div class="flex-1 min-w-0">${cur?stage(cur.elements):`<p class="p-10 text-center">Belum ada data.${admin()?' Klik ＋ untuk menambah.':''}</p>`}</div></div>`;
}
function setupV(){const s=S.site;return`<div class="p-8 md:p-12 max-w-3xl space-y-4"><h1 class="gt text-4xl font-semibold">Page Setup</h1>
<label class="block">Nama situs<input data-set="name" value="${esc(s.name)}" class="w-full"></label>
<label class="block">Teks splash<input data-set="splash.text" value="${esc(s.splash.text)}" class="w-full"></label>
<div class="flex gap-2"><button class="btn g" data-act="upLogo">Upload logo header</button><button class="btn g" data-act="upSplash">Upload logo splash</button></div>
<h2 class="text-2xl pt-4">Projects</h2>${s.projects.map(p=>`<div class="flex gap-2 items-center"><input data-pt="${p.id}" value="${esc(p.title)}" class="flex-1"><button class="btn g" data-act="cover" data-pid="${p.id}">Cover</button><button class="btn g" data-act="delProject" data-pid="${p.id}">Hapus</button></div>`).join('')}
<div class="flex gap-2 pt-2"><button class="btn" data-act="addProject">+ Project</button><button class="btn" data-act="save">Simpan</button></div></div>`}
function render(anim=true){
  const r=route();S.els=null;S.item=null;S.items=null;
  if(r.page==='setup'&&!admin()){location.hash='#/home';return}
  let v;
  if(r.page==='projects')v=projectsV();else if(r.page==='setup')v=setupV();
  else if(r.page==='p'&&S.site.projects.find(x=>x.id===r.pid))v=projectV(r);
  else{S.els=S.site.home.elements;v=`<div class="p-3 md:p-8">${stage(S.els)}</div>`}
  let bar='';
  if(admin()&&(S.els||S.items)){
    const sec=r.sec||'characters',lbl=sec==='crew'?'Crew':'Karakter',
    addI=S.items?`<button class="btn g" data-act="addItem" data-pid="${r.pid}" data-sec="${sec}">＋ ${lbl}</button>`:'';
    bar=S.edit?`<div class="fixed top-3 right-3 z-50 flex flex-wrap gap-2 justify-end bg-white/80 backdrop-blur p-2 rounded-2xl shadow-lg border border-sky-100 max-w-[calc(100vw-1.5rem)]">${S.els?'<button class="btn g" data-act="addText">+ Teks</button><button class="btn g" data-act="addImg">+ Gambar</button><button class="btn g" data-act="addShape">+ Garis/Gradasi</button>':''}${addI}${S.item?'<button class="btn g" data-act="icon">Ganti Icon</button><button class="btn g" data-act="mv" data-dir="-1">↑</button><button class="btn g" data-act="mv" data-dir="1">↓</button><button class="btn g" data-act="delItem">Hapus Item</button>':''}<button class="btn" data-act="save">Simpan</button><button class="btn" data-act="done">Selesai</button></div>`
    :`<div class="fixed bottom-5 right-5 z-40 flex gap-2">${addI}${S.els?'<button class="btn" data-act="edit">✎ Edit Halaman</button>':''}</div>`;
  }
  $('#app').innerHTML=side(r)+`<main class="md:ml-[295px] min-h-screen ${anim?'pg':''}">${v}</main>`+bar;panel();
}
const selEl=()=>S.edit&&S.els?.find(x=>x.id===S.sel);
function refresh(){const st=$('.stage');if(st)st.innerHTML=S.els.map(e=>elHTML(e)).join('');panel()}
function panel(){
  const e=selEl(),p=$('#panel');if(!e){p.className='hidden';return}
  p.className='fixed right-3 bottom-3 z-50 w-72 max-h-[62vh] overflow-auto bg-white rounded-2xl border border-sky-100 p-4 text-sm space-y-2 shadow-2xl fi';
  const r=(k,l,a,b,s)=>`<label class="block">${l}<input data-k="${k}" type="range" min="${a}" max="${b}" step="${s}" value="${e[k]}" class="w-full"></label>`;
  const c=(k,l)=>`<label class="flex items-center gap-2">${l}<input data-k="${k}" type="color" value="${e[k]||'#ffffff'}"></label>`;
  const sel=(k,o)=>`<select data-k="${k}" class="w-full">${o.map(f=>`<option ${f===e[k]?'selected':''}>${f}</option>`).join('')}</select>`;
  p.innerHTML=`<b>${e.type.toUpperCase()}</b>`+(e.type==='text'?`<textarea data-k="text" rows="3" class="w-full">${esc(e.text)}</textarea>${sel('font',FONTS)}${sel('align',['left','center','right'])}${r('size','Ukuran',.5,12,.1)}`:'')+
  (e.type==='shape'?r('h','Tebal',.05,5,.05):'')+(e.type!=='image'?c('color','Warna')+`<label><input type="checkbox" data-k="grad" ${e.grad?'checked':''}> Gradasi</label>`+(e.grad?c('color2','Warna 2'):''):'<button class="btn g" data-act="swapImg">Ganti gambar</button>')+
  r('w','Lebar',2,100,.5)+r('rotate','Putar',-180,180,1)+r('opacity','Opacity',0,1,.05)+`<div class="flex gap-2"><button class="btn g" data-act="front">▲ Depan</button><button class="btn g" data-act="back">▼ Belakang</button><button class="btn g" data-act="delEl">Hapus</button></div>`;
}
$('#panel').addEventListener('input',ev=>{const t=ev.target,k=t.dataset.k,e=selEl();if(!k||!e)return;
  e[k]=t.type==='checkbox'?t.checked:(t.type==='range'||t.type==='number')?+t.value:t.value;
  const n=document.querySelector(`[data-id="${e.id}"]`);if(n)n.outerHTML=elHTML(e);if(t.type==='checkbox')panel()});
document.addEventListener('pointerdown',ev=>{
  const st=S.edit&&ev.target.closest('.stage');if(!st)return;const n0=ev.target.closest('.el');
  if(!n0){S.sel=null;refresh();return}
  const id=n0.dataset.id,rz=ev.target.classList.contains('rh');
  if(S.sel!==id){S.sel=id;refresh()}
  const e=S.els.find(x=>x.id===id),n=st.querySelector(`[data-id="${id}"]`),R=st.getBoundingClientRect(),s={x:ev.clientX,y:ev.clientY,ex:e.x,ey:e.y,ew:e.w};
  const mv=m=>{const dx=(m.clientX-s.x)/R.width*100,dy=(m.clientY-s.y)/R.height*100;
    if(rz){e.w=Math.max(2,+(s.ew+dx).toFixed(2));n.style.width=e.w+'%'}else{e.x=+(s.ex+dx).toFixed(2);e.y=+(s.ey+dy).toFixed(2);n.style.left=e.x+'%';n.style.top=e.y+'%'}};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up);
});
addEventListener('keydown',e=>{if(e.key==='Delete'&&selEl()&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))act('delEl',{})});
function login(){$('#modal').innerHTML=`<div class="fixed inset-0 z-[90] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center fi" id="mb"><div class="bg-white rounded-3xl p-7 w-80 space-y-4 shadow-2xl"><h3 class="gt text-2xl font-semibold">Login Admin</h3><input id="pw" type="password" placeholder="Password" class="w-full"><button class="btn w-full" data-act="doLogin">Masuk</button></div></div>`;$('#pw').focus();$('#pw').addEventListener('keydown',e=>{if(e.key==='Enter')act('doLogin',{})})}
async function act(a,d){
  const P=S.site.projects,pr=P.find(p=>p.id===d.pid),e=selEl();
  if(a==='burger')return $('aside').classList.toggle('open');
  if(a==='login')return login();
  if(a==='logout'){S.token='';S.edit=false;localStorage.removeItem('fgo-token');location.hash='#/home';return render()}
  if(a==='doLogin'){const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:$('#pw').value})});
    if(!r.ok)return toast('Password salah');S.token=(await r.json()).token;localStorage.setItem('fgo-token',S.token);$('#modal').innerHTML='';toast('Login berhasil');return render()}
  if(a==='edit'){S.edit=true;return render(false)}
  if(a==='done'){S.edit=false;S.sel=null;return render(false)}
  if(a==='save')return save();
  const add=o=>{S.els.push(o);S.sel=o.id;refresh()};
  if(a==='addText')return add(T({x:30,y:40,w:40,size:3,text:'Teks baru'}));
  if(a==='addShape')return add({id:uid(),type:'shape',x:20,y:50,w:60,h:.4,color:'#1da1f2',color2:'#ffffff',grad:true,rotate:0,opacity:1,z:1});
  if(a==='addImg'){const[f]=await pick();if(!f)return;const u=await upload(f);if(u)add({id:uid(),type:'image',src:u,x:30,y:10,w:35,rotate:0,opacity:1,z:1});return}
  if(a==='swapImg'&&e){const[f]=await pick();if(!f)return;const u=await upload(f);if(u){e.src=u;refresh()}return}
  if(a==='front'&&e){e.z++;return refresh()}if(a==='back'&&e){e.z=Math.max(1,e.z-1);return refresh()}
  if(a==='delEl'&&e){S.els.splice(S.els.indexOf(e),1);S.sel=null;return refresh()}
  if(a==='icon'){const[f]=await pick();if(!f)return;const u=await upload(f,400);if(u){S.item.icon=u;render(false)}return}
  if(a==='delItem'){if(!confirm('Hapus item ini?'))return;const r=route(),l=S.items;l.splice(l.indexOf(S.item),1);location.hash=`#/p/${r.pid}/${r.sec||'characters'}`;save();return render(false)}
  if(a==='mv'){const l=S.items,i=l.indexOf(S.item),j=i+ +d.dir;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];render(false);return save()}
  if(a==='addItem'){const it={id:uid(),icon:'',elements:tpl(pr.title,'Nama','Cosplayer')};pr[d.sec].push(it);S.edit=true;save();location.hash=`#/p/${pr.id}/${d.sec}/${it.id}`;return}
  if(a==='addPhotos'){for(const f of await pick(true)){const u=await upload(f);if(u)pr.gallery.push(u)}render(false);return save()}
  if(a==='delPhoto'){pr.gallery.splice(+d.i,1);render(false);return save()}
  if(a==='upLogo'||a==='upSplash'){const[f]=await pick();if(!f)return;const u=await upload(f,800);if(u){a==='upLogo'?S.site.logo=u:S.site.splash.logo=u;render(false);save()}return}
  if(a==='cover'){const[f]=await pick();if(!f)return;const u=await upload(f,1200);if(u){pr.cover=u;save()}return}
  if(a==='addProject'){P.push({id:uid(),title:'Project Baru',cover:'',gallery:[],characters:[],crew:[]});render(false);return save()}
  if(a==='delProject'){if(confirm('Hapus project beserta isinya?')){P.splice(P.indexOf(pr),1);render(false);save()}}
}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-act]');if(b){ev.preventDefault();return act(b.dataset.act,b.dataset)}
  const lb=ev.target.closest('[data-lb]');if(lb){$('#modal').innerHTML=`<div class="fixed inset-0 z-[90] bg-black/85 flex items-center justify-center p-4 fi cursor-zoom-out" onclick="this.remove()"><img src="${esc(lb.dataset.lb)}" class="max-w-full max-h-full rounded-lg"></div>`}
});
document.addEventListener('input',ev=>{const t=ev.target;
  if(t.dataset.set){const k=t.dataset.set.split('.');k.length>1?S.site[k[0]][k[1]]=t.value:S.site[k[0]]=t.value}
  if(t.dataset.pt)S.site.projects.find(p=>p.id===t.dataset.pt).title=t.value});
const rk=()=>{const r=route();return r.page==='p'&&r.sec!=='gallery'?r.pid+'/'+(r.sec||'characters'):r.page};let prev=rk();
addEventListener('hashchange',()=>{const k=rk();if(k!==prev)S.edit=false;prev=k;S.sel=null;render();scrollTo(0,0)});
(async()=>{
  const t0=Date.now();S.site=await load();if(S.token&&!admin())S.token='';
  const sp=S.site.splash;$('#splash').innerHTML=`${sp.logo?`<img src="${esc(sp.logo)}" class="h-40 object-contain">`:''}<b class="gt" style="font-family:Poppins,sans-serif;font-weight:600;font-size:24px;text-align:center">${esc(sp.text)}</b><div class="sbar"></div>`;
  render();await new Promise(r=>setTimeout(r,Math.max(0,1800-(Date.now()-t0))));$('#splash').classList.add('out');
})();
