const $=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="34" r="17" fill="#231f20"/><path d="M18 88c0-20 14-33 32-33s32 13 32 33z" fill="#231f20"/></svg>');
const FONTS=['Arial','Poppins','Playfair Display','Cinzel','Bebas Neue','Pacifico','Georgia','Times New Roman','Courier New'];
const S={site:null,token:localStorage.getItem('fgo-token')||'',edit:false,sel:null,els:null,item:null,persist:true};
const admin=()=>{const e=+S.token.split('.')[0];return !!S.token&&e>Date.now()};
const T=o=>({id:uid(),type:'text',x:0,y:0,w:40,size:2,color:'#1da1f2',color2:'#ffffff',grad:false,font:'Arial',rotate:0,align:'left',opacity:1,z:2,text:'',...o});
const tpl=(title,n,cn)=>[T({x:10,y:1,w:80,size:6.5,align:'center',text:title}),T({x:43,y:44,w:45,size:4.4,rotate:-10,text:n}),T({x:56,y:56,w:35,size:3,rotate:-10,text:'CN : '+cn}),
{id:uid(),type:'shape',x:41,y:60,w:56,h:.35,color:'#1da1f2',color2:'#ffffff',grad:true,rotate:-10,opacity:1,z:1},T({x:44,y:70,w:34,size:1.7,align:'justify',text:'Deskripsi bisa diedit oleh admin dengan alignment justified rata kiri-kanan.'}),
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
async function upload(f,max=2200,raw=false){
  toast('Mengunggah…');const blob=raw?f:await shrink(f,max);
  if(S.persist){try{const r=await fetch('/api/upload?name='+encodeURIComponent((f.name||'icon').replace(/\.\w+$/,'')+'.webp'),{method:'POST',headers:{Authorization:'Bearer '+S.token,'Content-Type':'image/webp'},body:blob});
    if(r.ok)return(await r.json()).url;toast(r.status===401?'Sesi habis, login ulang':'Upload gagal')}catch{toast('Upload gagal')}return null}
  return new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(blob)});
}
const route=()=>{const h=location.hash.replace(/^#\/?/,'').split('/');return{page:h[0]||'home',pid:h[1],sec:h[2],iid:h[3]}};
const PRE=[['#0050c8','#1da1f2'],['#ff5fa2','#ffd1e8'],['#ff7e5f','#feb47b'],['#00c9a7','#845ec2'],['#f6d365','#fda085'],['#141e30','#3a6073']];
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const ca=(c,a)=>a==null||a>=1?c:rgba(c,a);
const sc=(c,a,n)=>n?rgba(c||'#ffffff',0):ca(c,a);
const G=e=>`${e.gt==='radial'?'radial-gradient(circle at center':`linear-gradient(${e.ang??90}deg`},${sc(e.color,e.a1,e.n1)},${e.g3?sc(e.color3||'#ffffff',e.a3,e.n3)+',':''}${sc(e.color2,e.a2,e.n2)})`;
const fx=e=>{if(!e.sh)return'';const d=`drop-shadow(${e.shX||0}cqw ${e.shY||0}cqw ${e.shB??1}cqw ${rgba(e.shC||'#1da1f2',e.shA??.8)})`;return`filter:${Array(e.shS||1).fill(d).join(' ')};`};
const tcss=(e,fs)=>`font-family:${e.font},sans-serif;font-size:${fs};text-align:${e.align};line-height:${e.lh??1.2};letter-spacing:${e.ls??0}em;word-spacing:${e.ws??0}em;${e.bold?'font-weight:700;':''}${e.ital?'font-style:italic;':''}${e.up?'text-transform:uppercase;':''}${e.sw?`-webkit-text-stroke:${e.sw}cqw ${e.sc||'#ffffff'};paint-order:stroke fill;`:''}${e.align==='justify'?'text-justify:inter-word;':''}white-space:pre-wrap;${e.grad?`background:${G(e)};-webkit-background-clip:text;background-clip:text;color:transparent`:`color:${e.color}`}`;
function elHTML(e,i=-1){
  const sel=S.edit&&S.sel===e.id;let inner;
  if(e.type==='text')inner=`<div style="${tcss(e,e.size+'cqw')}">${esc(e.text)}</div>`;
  else if(e.type==='image')inner=`<img src="${esc(e.src)}" draggable="false" class="block w-full select-none pointer-events-none" style="border-radius:${e.r||0}cqw">`;
  else inner=`<div style="height:${e.h}cqw;border-radius:${e.r||0}cqw;background:${e.grad?G(e):e.color}"></div>`;
  return`<div class="el ${S.edit?'ed':''} ${sel?'sel':''} ${i>=0?'fi':''}" data-id="${e.id}" style="left:${e.x}%;top:${e.y}%;width:${e.w}%;z-index:${e.z||1};opacity:${e.opacity??1};transform:rotate(${e.rotate||0}deg)${e.fx||e.fy?` scale(${e.fx?-1:1},${e.fy?-1:1})`:''};${e.type==='shape'&&!e.fx&&!e.fy?'transform-origin:0 50%;':''}${fx(e)}${i>=0?`animation-delay:${i*90}ms`:''}">${inner}${sel?'<i class="rh"></i>':''}</div>`;
}
const isMob=()=>matchMedia('(max-width:767px)').matches;
const stageD=els=>`<div class="stage ${S.edit?'ed':''}">${els.map((e,i)=>elHTML(e,S.edit?-1:i)).join('')}</div>`;
function stage(els,home){
  if(S.edit||!isMob())return stageD(els);
  const im=els.filter(e=>e.type==='image'),vis=els.filter(e=>e.type==='image'||(e.type==='shape'&&e.h>=2)),tx=els.filter(e=>e.type==='text').sort((a,b)=>a.y-b.y||a.x-b.x);
  const ft=e=>`<div class="fi ft" style="${tcss(e,`clamp(${e.size<1.3?10:14}px,${(e.size*2.3).toFixed(1)}vw,44px)`)};${e.align==='left'?'text-align:center;':''}${fx(e)}opacity:${e.opacity??1}">${esc(e.text)}</div>`;
  let st='',top=[],bot=tx;
  if(im.length){
    const x0=Math.max(0,Math.min(...im.map(e=>e.x))-3),x1=Math.min(100,Math.max(...im.map(e=>e.x+e.w))+3),k=Math.min(3,Math.max(1,100/(x1-x0))),ty=Math.min(60,Math.max(0,Math.min(...im.map(e=>e.y))-2));
    st=`<div class="mst" style="aspect-ratio:${125/(k*(100-ty))}"><div class="stage mi" style="left:${-x0*k}%;top:${-ty/(100-ty)*100}%;width:${k*100}%">${vis.map((e,i)=>elHTML(e,i)).join('')}</div></div>`;
    top=tx.filter(e=>e.size>=5);bot=tx.filter(e=>e.size<5);
  }
  return`<div class="mcard" style="--mo:${home?96:196}px"><div class="my-auto w-full space-y-4">${top.length?`<div class="space-y-2">${top.map(ft).join('')}</div>`:''}${st}${bot.length?`<div class="space-y-3">${bot.map(ft).join('')}</div>`:''}</div></div>`;
}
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
  const dias=items.map(i=>`<a href="#/p/${p.id}/${sec}/${i.id}" class="dia ${i===cur?'on':''} ${admin()?'adm':''}" draggable="false" ${admin()?'title="Tarik untuk mengubah urutan"':''}><div class="o"></div><img class="i" draggable="false" src="${esc(i.icon||PH)}"></div></a>`.replace('</div></a>','</a>')).join('');
  return`<div class="flex flex-col md:flex-row gap-2 p-3 md:p-6"><div class="flex md:flex-col gap-4 pt-2 md:pt-10 md:w-[110px] items-center flex-none overflow-x-auto md:overflow-visible pb-3 px-1">${dias}${admin()?`<button class="btn" data-act="addItem" data-pid="${p.id}" data-sec="${sec}" title="Tambah">＋</button>`:''}</div><div class="flex-1 min-w-0">${cur?stage(cur.elements):`<p class="p-10 text-center">Belum ada data.${admin()?' Klik ＋ untuk menambah.':''}</p>`}</div></div>`;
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
  else{S.els=S.site.home.elements;v=`<div class="p-3 md:p-8">${stage(S.els,1)}</div>`}
  let bar='';
  if(admin()&&(S.els||S.items)){
    const sec=r.sec||'characters',lbl=sec==='crew'?'Crew':'Karakter',
    addI=S.items?`<button class="btn g" data-act="addItem" data-pid="${r.pid}" data-sec="${sec}">＋ ${lbl}</button>`:'';
    bar=S.edit?`<div class="fixed top-3 right-3 z-50 flex flex-wrap gap-2 justify-end bg-white/80 backdrop-blur p-2 rounded-2xl shadow-lg border border-sky-100 max-w-[calc(100vw-1.5rem)]">${S.els?'<button class="btn g" data-act="addText">+ Teks</button><button class="btn g" data-act="addImg">+ Gambar</button><button class="btn g" data-act="addShape">+ Garis</button><button class="btn g" data-act="addGrad">+ Gradasi</button>':''}${addI}${S.item?'<button class="btn g" data-act="icon">Ganti Icon</button><button class="btn g" data-act="mv" data-dir="-1">↑</button><button class="btn g" data-act="mv" data-dir="1">↓</button><button class="btn g" data-act="delItem">Hapus Item</button>':''}<button class="btn" data-act="save">Simpan</button><button class="btn" data-act="done">Selesai</button></div>`
    :`<div class="fixed bottom-5 right-5 z-40 flex gap-2">${addI}${S.els?'<button class="btn" data-act="edit">✎ Edit Halaman</button>':''}</div>`;
  }
  $('#app').innerHTML=side(r)+`<main class="md:ml-[295px] pt-14 md:pt-0 min-h-screen ${anim?'pg':''}">${v}</main>`+bar;panel();requestAnimationFrame(fitMobile);
}
const selEl=()=>S.edit&&S.els?.find(x=>x.id===S.sel);
function refresh(){const st=$('.stage');if(st)st.innerHTML=S.els.map(e=>elHTML(e)).join('');panel()}
function panel(){
  const e=selEl(),p=$('#panel');if(!e){p.className='hidden';return}
  p.className='fixed right-3 bottom-3 z-50 w-80 max-h-[70vh] overflow-auto bg-white rounded-2xl border border-sky-100 p-4 text-sm space-y-2 shadow-2xl fi';
  const r=(k,l,a,b,s,d=a)=>`<label class="block">${l}<input data-k="${k}" type="range" min="${a}" max="${b}" step="${s}" value="${e[k]??d}" class="w-full"></label>`;
  const c=(k,l,d='#ffffff')=>`<label class="flex items-center gap-2">${l}<input data-k="${k}" type="color" value="${e[k]||d}"></label>`;
  const ck=(k,l)=>`<label class="flex items-center gap-1"><input type="checkbox" data-k="${k}" ${e[k]?'checked':''}> ${l}</label>`;
  const cn=(k,l,n,d)=>`<div class="flex items-center justify-between gap-2">${c(k,l,d)}${ck(n,'Tanpa warna')}</div>`;
  const sel=(k,o)=>`<select data-k="${k}" class="w-full">${o.map(([v,t])=>`<option value="${v}" ${v===e[k]?'selected':''}>${t}</option>`).join('')}</select>`;
  const h=t=>`<div class="pt-2 text-xs font-semibold uppercase tracking-wide text-sky-600">${t}</div>`;
  let x=`<b>${e.type.toUpperCase()}</b>`;
  if(e.type==='text')x+=h('Teks')+`<textarea data-k="text" rows="3" class="w-full">${esc(e.text)}</textarea>${sel('font',FONTS.map(f=>[f,f]))}${sel('align',[['left','Rata kiri'],['center','Tengah'],['right','Rata kanan'],['justify','Justify (rata kiri-kanan)']])}${r('size','Ukuran',.5,12,.1)}${r('lh','Jarak baris',.8,3,.05,1.2)}${r('ls','Jarak huruf',-.1,1,.01,0)}${r('ws','Jarak kata',0,1,.02,0)}<div class="flex gap-3">${ck('bold','Tebal')}${ck('ital','Miring')}${ck('up','KAPITAL')}</div>${r('sw','Outline',0,.6,.02,0)}${e.sw?c('sc','Warna outline'):''}`;
  if(e.type==='shape')x+=h('Bentuk')+r('h','Tinggi',.05,130,.05)+r('r','Sudut membulat',0,50,.5,0)+'<button class="btn g" data-act="fill">Penuhi halaman</button>';
  if(e.type==='image')x+=h('Gambar')+'<button class="btn g" data-act="swapImg">Ganti gambar</button>'+r('r','Sudut membulat',0,50,.5,0);
  if(e.type!=='image'){x+=h('Warna & Gradasi')+(e.grad?cn('color','Warna 1','n1'):c('color','Warna'))+ck('grad','Gunakan gradasi');
    if(e.grad)x+=cn('color2','Warna 2','n2','#1da1f2')+ck('g3','Tambah warna ke-3')+(e.g3?cn('color3','Warna 3','n3'):'')+sel('gt',[['linear','Gradasi linear'],['radial','Gradasi radial (lingkaran)']])+(e.gt==='radial'?'':r('ang','Sudut gradasi',0,360,1,90))+r('a1','Opacity warna 1',0,1,.05,1)+r('a2','Opacity warna 2',0,1,.05,1)+(e.g3?r('a3','Opacity warna 3',0,1,.05,1):'')+'<button class="btn g" data-act="fade">Preset fade putih → transparan</button>'+`<div class="flex gap-2 pt-1">${PRE.map((q,i)=>`<button data-act="preset" data-i="${i}" title="Preset ${i+1}" class="w-7 h-7 rounded-full border border-white shadow" style="background:linear-gradient(135deg,${q[0]},${q[1]})"></button>`).join('')}</div>`}
  x+=h('Posisi & Tampilan')+r('w','Lebar',2,100,.5)+r('rotate','Putar',-180,180,1,0)+'<div class="flex flex-wrap gap-1">'+[0,45,90,180].map(v=>`<button class="btn g" style="padding:4px 10px" data-act="rot" data-v="${v}">${v}°</button>`).join('')+'<button class="btn g" style="padding:4px 10px" data-act="flip" data-ax="x">⇋ Flip H</button><button class="btn g" style="padding:4px 10px" data-act="flip" data-ax="y">⇅ Flip V</button></div>'+r('opacity','Opacity',0,1,.05,1);
  x+=h('Glow / Shadow')+ck('sh','Aktifkan');
  if(e.sh)x+=`<div class="flex gap-2"><button class="btn g" data-act="shp" data-t="glow">Preset Glow</button><button class="btn g" data-act="shp" data-t="shadow">Preset Shadow</button></div>${c('shC','Warna','#1da1f2')}${r('shA','Intensitas',0,1,.05,.8)}${r('shB','Blur',0,6,.1,1)}${r('shX','Geser X',-4,4,.1,0)}${r('shY','Geser Y',-4,4,.1,0)}${r('shS','Kekuatan (lapis)',1,4,1,1)}`;
  x+=`<div class="flex gap-2 pt-2"><button class="btn g" data-act="front">▲ Depan</button><button class="btn g" data-act="back">▼ Belakang</button><button class="btn g" data-act="delEl">Hapus</button></div>`;
  p.innerHTML=x;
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
function cropIcon(file){return new Promise(async res=>{
  const bmp=await createImageBitmap(file),url=URL.createObjectURL(file),F=Math.min(320,innerWidth-80),min=F/Math.min(bmp.width,bmp.height);
  let z=1,s=min,ox=(F-bmp.width*s)/2,oy=(F-bmp.height*s)/2;const m=$('#modal');
  m.innerHTML=`<div class="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center fi"><div class="bg-white rounded-3xl p-6 space-y-3 shadow-2xl" style="width:${F+48}px"><h3 class="gt text-xl font-semibold">Crop Icon</h3><p class="text-xs text-slate-500">Geser gambar dan atur zoom. Bagian di dalam bentuk diamond yang akan tampil.</p><div id="cf" class="relative overflow-hidden rounded-2xl bg-slate-100 cursor-grab" style="width:${F}px;height:${F}px;touch-action:none"><img id="ci" src="${url}" draggable="false" class="absolute select-none" style="max-width:none"><svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full pointer-events-none"><path fill="rgba(0,20,50,.55)" fill-rule="evenodd" d="M0 0H100V100H0Z M50 0L100 50L50 100L0 50Z"/><path d="M50 0L100 50L50 100L0 50Z" fill="none" stroke="#fff" stroke-width=".8"/></svg></div><label class="block text-sm">Zoom<input id="cz" type="range" min="1" max="5" step=".01" value="1" class="w-full"></label><div class="flex gap-2 justify-end"><button class="btn g" id="cx">Batal</button><button class="btn" id="cs">Pakai</button></div></div></div>`;
  const im=$('#ci'),fr=$('#cf');
  const draw=()=>{ox=Math.min(0,Math.max(F-bmp.width*s,ox));oy=Math.min(0,Math.max(F-bmp.height*s,oy));Object.assign(im.style,{left:ox+'px',top:oy+'px',width:bmp.width*s+'px',height:bmp.height*s+'px'})};
  const zoom=v=>{const cx=(F/2-ox)/s,cy=(F/2-oy)/s;s=min*v;ox=F/2-cx*s;oy=F/2-cy*s;draw()};
  draw();$('#cz').oninput=e=>{z=+e.target.value;zoom(z)};
  fr.addEventListener('wheel',e=>{e.preventDefault();z=Math.min(5,Math.max(1,z-e.deltaY/500));$('#cz').value=z;zoom(z)},{passive:false});
  fr.onpointerdown=e=>{fr.setPointerCapture(e.pointerId);const x=e.clientX-ox,y=e.clientY-oy;fr.onpointermove=q=>{ox=q.clientX-x;oy=q.clientY-y;draw()};fr.onpointerup=()=>{fr.onpointermove=null}};
  const done=v=>{m.innerHTML='';URL.revokeObjectURL(url);res(v)};
  $('#cx').onclick=()=>done(null);
  $('#cs').onclick=()=>{const c=document.createElement('canvas');c.width=c.height=400;c.getContext('2d').drawImage(bmp,-ox/s,-oy/s,F/s,F/s,0,0,400,400);c.toBlob(b=>done(b),'image/webp',.92)};
})}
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
  if(a==='rot'&&e){e.rotate=+d.v;return refresh()}
  if(a==='flip'&&e){const k='f'+d.ax;e[k]=!e[k];return refresh()}
  if(a==='preset'&&e){[e.color,e.color2]=PRE[+d.i];e.grad=true;e.a1=e.a2=1;e.n1=e.n2=e.n3=false;return refresh()}
  if(a==='fade'&&e){Object.assign(e,{grad:true,color:'#ffffff',color2:'#ffffff',a1:0,a2:1,n1:false,n2:false,ang:180,gt:'linear'});return refresh()}
  if(a==='fill'&&e){Object.assign(e,{x:0,y:0,w:100,h:125,rotate:0,r:0});return refresh()}
  if(a==='shp'&&e){Object.assign(e,d.t==='glow'?{sh:true,shX:0,shY:0,shB:1.2,shA:.9,shS:2,shC:e.grad?e.color2:(e.color||'#1da1f2')}:{sh:true,shX:.3,shY:.5,shB:.6,shA:.5,shS:1,shC:'#000000'});return refresh()}
  if(a==='addGrad'){S.els.push({id:uid(),type:'shape',x:20,y:20,w:40,h:20,r:2,color:'#0050c8',color2:'#1da1f2',grad:true,ang:135,rotate:0,opacity:1,z:1});S.sel=S.els.at(-1).id;return refresh()}
  const add=o=>{S.els.push(o);S.sel=o.id;refresh()};
  if(a==='addText')return add(T({x:30,y:40,w:40,size:3,text:'Teks baru'}));
  if(a==='addShape')return add({id:uid(),type:'shape',x:20,y:50,w:60,h:.4,color:'#1da1f2',color2:'#ffffff',grad:true,rotate:0,opacity:1,z:1});
  if(a==='addImg'){const[f]=await pick();if(!f)return;const u=await upload(f);if(u)add({id:uid(),type:'image',src:u,x:30,y:10,w:35,rotate:0,opacity:1,z:1});return}
  if(a==='swapImg'&&e){const[f]=await pick();if(!f)return;const u=await upload(f);if(u){e.src=u;refresh()}return}
  if(a==='front'&&e){e.z++;return refresh()}if(a==='back'&&e){e.z=Math.max(1,e.z-1);return refresh()}
  if(a==='delEl'&&e){S.els.splice(S.els.indexOf(e),1);S.sel=null;return refresh()}
  if(a==='icon'){const[f]=await pick();if(!f)return;const b=await cropIcon(f);if(!b)return;const u=await upload(b,400,true);if(u){S.item.icon=u;render(false);save()}return}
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
matchMedia('(max-width:767px)').addEventListener('change',()=>{if(S.site)render(false)});
let dd=null,noClick=false;
document.addEventListener('pointerdown',ev=>{
  const el=ev.target.closest('.dia.adm');if(!el||ev.button>0)return;
  const col=[...document.querySelectorAll('.dia.adm')],i=col.indexOf(el);
  dd={el,col,i,j:i,x:ev.clientX,y:ev.clientY,go:false,c:col.map(d=>{const r=d.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})};
});
addEventListener('pointermove',ev=>{
  if(!dd)return;const dx=ev.clientX-dd.x,dy=ev.clientY-dd.y;
  if(!dd.go){if(Math.hypot(dx,dy)<6)return;dd.go=true;dd.el.style.transition='none';dd.el.style.zIndex=10}
  dd.el.style.transform=`translate(${dx}px,${dy}px) scale(1.12)`;
  const px=dd.c[dd.i][0]+dx,py=dd.c[dd.i][1]+dy;let j=0,b=1e9;
  dd.c.forEach((c,k)=>{const q=Math.hypot(c[0]-px,c[1]-py);if(q<b){b=q;j=k}});dd.j=j;
  const st=dd.col.length>1?[dd.c[1][0]-dd.c[0][0],dd.c[1][1]-dd.c[0][1]]:[0,0];
  dd.col.forEach((d,k)=>{if(k===dd.i)return;const m=dd.i<j&&k>dd.i&&k<=j?-1:dd.i>j&&k>=j&&k<dd.i?1:0;d.style.transform=m?`translate(${m*st[0]}px,${m*st[1]}px)`:''});
});
addEventListener('pointerup',()=>{
  if(!dd)return;const d=dd;dd=null;if(!d.go)return;noClick=true;setTimeout(()=>noClick=false,0);
  if(d.j!==d.i){const[m]=S.items.splice(d.i,1);S.items.splice(d.j,0,m);render(false);save()}else render(false);
});
addEventListener('pointercancel',()=>{if(dd){dd=null;render(false)}});
document.addEventListener('click',ev=>{if(noClick&&ev.target.closest('.dia')){ev.preventDefault();ev.stopPropagation()}},true);
let tm;
addEventListener('hashchange',()=>{
  const k=rk(),same=k===prev&&route().page==='p';
  if(k!==prev)S.edit=false;prev=k;S.sel=null;clearTimeout(tm);
  if(same){$('main')?.classList.add('leaving');tm=setTimeout(()=>render(false),170)}
  else{render();scrollTo(0,0)}
});
function fitMobile(){document.querySelectorAll('.mst').forEach(m=>{
  m.style.height='';m.style.width='';
  const W=m.clientWidth,inn=m.firstElementChild;let b=0;
  inn.querySelectorAll('.el').forEach(el=>{if(el.querySelector('img'))b=Math.max(b,inn.offsetTop+el.offsetTop+el.offsetHeight)});
  if(!b)return;b+=8;
  const card=m.closest('.mcard'),maxH=Math.max(240,(card?card.clientHeight:innerHeight)*.58);
  if(b>maxH){m.style.width=W*maxH/b+'px';m.style.height=Math.ceil(maxH)+'px'}else m.style.height=Math.ceil(b)+'px';
})}
addEventListener('resize',fitMobile);
document.addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.closest('.mst'))fitMobile()},true);
(async()=>{
  const t0=Date.now();S.site=await load();if(S.token&&!admin())S.token='';
  const sp=S.site.splash;$('#splash').innerHTML=`${sp.logo?`<img src="${esc(sp.logo)}" class="h-40 object-contain">`:''}<b class="gt" style="font-family:Poppins,sans-serif;font-weight:600;font-size:24px;text-align:center">${esc(sp.text)}</b><div class="sbar"></div>`;
  render();await new Promise(r=>setTimeout(r,Math.max(0,1800-(Date.now()-t0))));$('#splash').classList.add('out');
})();
