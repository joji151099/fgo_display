const $=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PH='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="34" r="17" fill="#231f20"/><path d="M18 88c0-20 14-33 32-33s32 13 32 33z" fill="#231f20"/></svg>');
const FONTS=['Arial','Poppins','Playfair Display','Cinzel','Bebas Neue','Pacifico','Georgia','Times New Roman','Courier New'];
const FOOT0={on:true,h:110,c:'#ffffff',a:1,s:20,text:'©Fate/Grand Order Borneo 2026',tc:'#8aa4bd',ts:13},FOOT_OLD='©Fate/Grand Order Borneo 2026';
const S={bgT:null,site:null,token:localStorage.getItem('fgo-token')||'',edit:false,sel:null,els:null,item:null,persist:true};
let _sel=null;S.ms=[];S.adv=false;S.txe=false;
Object.defineProperty(S,'sel',{get:()=>_sel,set(v){_sel=v;S.ms=v?[v]:[];S.txe=false},configurable:true,enumerable:true});
const setMulti=l=>{S.ms=l;_sel=l.at(-1)||null};
const H={l:[],i:0,k:'',t:0,els:null};
function updUndo(){const u=$('#undoBtn'),r=$('#redoBtn'),ok=S.els&&S.els===H.els;if(u)u.disabled=!ok||H.i<=0;if(r)r.disabled=!ok||H.i>=H.l.length-1}
function hSnap(kind=''){if(!S.els||S.els!==H.els)return;const s=JSON.stringify(S.els);if(s===H.l[H.i])return;const n=Date.now();
  if(kind&&kind===H.k&&n-H.t<700&&H.i>0){H.l.length=H.i+1;H.l[H.i]=s}else{H.l.length=H.i+1;H.l.push(s);if(H.l.length>100)H.l.shift();H.i=H.l.length-1}
  H.k=kind;H.t=n;updUndo()}
function hGo(d){const j=H.i+d;if(!S.els||S.els!==H.els||j<0||j>=H.l.length)return toast(d<0?'Nothing to undo':'Nothing to redo');
  H.i=j;H.k='';S.els.splice(0,S.els.length,...JSON.parse(H.l[j]));setMulti(S.ms.filter(id=>S.els.some(x=>x.id===id)));refresh();toast(d<0?'↶ Undo':'↷ Redo')}
const admin=()=>{const e=+S.token.split('.')[0];return !!S.token&&e>Date.now()};
const T=o=>({id:uid(),type:'text',x:0,y:0,w:40,size:2,color:'#1da1f2',color2:'#ffffff',grad:false,font:'Arial',rotate:0,align:'left',opacity:1,z:2,text:'',...o});
const tpl=(title,n,cn)=>[T({x:10,y:1,w:80,size:6.5,align:'center',role:'title',text:title}),T({x:43,y:44,w:45,size:4.4,rotate:-10,role:'name',text:n}),T({x:56,y:56,w:35,size:3,rotate:-10,role:'cn',text:'CN : '+cn}),
{id:uid(),type:'shape',x:41,y:60,w:56,h:.35,color:'#1da1f2',color2:'#ffffff',grad:true,rotate:-10,opacity:1,z:1},T({x:44,y:70,w:34,size:1.7,align:'justify',role:'desc',text:'Add a short description.'})];
const introTpl=title=>[T({x:10,y:6,w:80,size:6.5,align:'center',role:'title',font:'Poppins',bold:true,text:title}),
{id:uid(),type:'shape',x:30,y:20,w:40,h:.35,color:'#1da1f2',color2:'#ffffff',grad:true,rotate:0,opacity:1,z:1},
T({x:20,y:24,w:60,size:3,align:'center',font:'Poppins',text:'Introduction'}),
T({x:12,y:36,w:76,size:1.9,align:'justify',text:'Introduce the project: its background, concept, theme and story.'})];
const M2=d=>d+`<g transform="matrix(-1 0 0 1 400 0)">${d}</g>`,dm=(x,r,f=1)=>`<path d="M${x-r} 12L${x} ${12-r}L${x+r} 12L${x} ${12+r}Z" ${f?'':'fill="none" stroke="#000" stroke-width="1.6"'}/>`,ci=(x,r)=>`<circle cx="${x}" cy="12" r="${r}"/>`,ln=(a,b,y=12)=>`<path d="M${a} ${y}H${b}" stroke="#000" stroke-width="1.4"/>`,st=(r,q)=>`<path d="M200 ${12-r}L${200+q} ${12-q}L${200+r} 12L${200+q} ${12+q}L200 ${12+r}L${200-q} ${12+q}L${200-r} 12L${200-q} ${12-q}Z"/>`,tp=(a,b)=>`<path d="M${a} 12L${b} 9.5V14.5Z"/>`;
const LINES={
 diamond:['Diamond',M2(ln(10,180)+dm(10,4)+ci(172,2))+dm(200,10)],
 trio:['Trio',M2(ln(8,160)+dm(174,8,0))+dm(200,10,0)],
 star:['Star',M2(tp(4,172)+ci(181,2))+st(12,3)],
 compass:['Compass',M2(ci(12,2.5)+ci(22,2.5)+ci(32,3.5)+tp(40,168)+dm(178,4))+st(11,2)+`<path d="M193 5L207 19M207 5L193 19" stroke="#000" stroke-width="1.4"/>`],
 moon:['Moons',M2(ln(10,152)+ci(10,3)+`<path d="M170 4a8 8 0 1 0 0 16a10 10 0 0 1 0-16z"/>`)+ci(200,6)],
 arrow:['Arrows',M2(ln(14,184)+`<path d="M4 12L18 7V17Z"/><path d="M150 6l8 6-8 6M162 6l8 6-8 6" fill="none" stroke="#000" stroke-width="1.6"/>`)+`<circle cx="200" cy="12" r="8" fill="none" stroke="#000" stroke-width="2"/>`],
 curl:['Curl',M2(`<path d="M20 12H158C178 12 188 2 180 2S174 12 190 10" fill="none" stroke="#000" stroke-width="1.6"/>`+ci(20,3))+dm(200,7)],
 laurel:['Laurel',M2(ln(10,140)+[150,164,178].map(x=>`<path d="M${x} 12q4-10 15-9q-3 9-15 9q4 10 15 9q-3-9-15-9z"/>`).join(''))+ci(200,4)],
 peak:['Peaks',M2(ln(10,158)+ci(166,2))+`<path d="M174 20L191 4L199 12L207 7L226 20Z"/>`],
 frame:['Frame',M2(ln(6,180)+ln(110,180,5)+ln(110,180,19)+ci(110,2))+dm(200,11,0)+dm(200,4)],
 dots:['Dots',M2([18,40,64,90,118,148,180].map((x,i)=>ci(x,1.2+i*.5)).join(''))+st(10,3)]
};
const mask=k=>{const u=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 24' preserveAspectRatio='none'>${LINES[k][1].replace(/"/g,"'")}</svg>`)}") center/100% 100% no-repeat`;return`-webkit-mask:${u};mask:${u};`};
const newLine=k=>({id:uid(),type:'shape',ln:k,x:20,y:50,w:60,h:.4,color:'#1da1f2',color2:'#0050c8',grad:!!k,rotate:0,opacity:1,z:1});
function linePick(cur){const m=$('#modal'),card=(k,t,p)=>`<button type="button" class="lp ${cur&&(cur.ln||'')===k?'on':''}" data-k="${k}">${p}<span>${t}</span></button>`;
  m.innerHTML=`<div class="sheetbg"><div class="sheet fi"><div class="flex justify-between items-center"><b>Line style</b><button class="btn g" data-x>✕</button></div><div class="lpg">${card('','Simple','<i style="height:2px;background:currentColor"></i>')}${Object.entries(LINES).map(([k,v])=>card(k,v[0],`<i style='height:18px;background:currentColor;${mask(k).replace(/'/g,'&#39;')}'></i>`)).join('')}</div></div></div>`;
  m.onclick=ev=>{const b=ev.target.closest('.lp');if(b){const k=b.dataset.k;if(cur){cur.ln=k;refresh()}else{const o=newLine(k);S.els.push(o);S.sel=o.id;refresh()}}if(b||ev.target.closest('[data-x]')||ev.target.classList.contains('sheetbg')){m.innerHTML='';m.onclick=null}}}
const fixEl=e=>{e.w=Math.max(2,Math.min(+e.w||40,100));e.x=Math.max(0,Math.min(+e.x||0,100-e.w));e.y=Math.max(0,+e.y||0);return e};
function legacyRoles(i){const E=i.elements;if(E.length>=6&&!E.some(e=>e.role)&&E[0].type==='text'&&E[1].type==='text'&&E[2].type==='text'&&E[3].type==='shape')['title','name','cn',0,'desc','foot'].forEach((r,k)=>{if(r&&E[k]?.type==='text')E[k].role=r})}
const cloneEls=(src,p)=>src.map(e=>{const n=JSON.parse(JSON.stringify(e));n.id=uid();if(n.type==='text'){if(n.role==='name')n.text='Name';else if(n.role==='cn'){const m=(n.text||'').match(/^[^:]*:\s*/);n.text=(m?m[0]:'')+'Cosplayer'}else if(n.role==='title')n.text=p.title}return n});
function norm(s){(s.home.elements||[]).forEach(fixEl);s.projects.forEach(p=>{p.gallery??=[];p.intro??={elements:introTpl(p.title)};(p.intro.elements??=[]).forEach(fixEl);['characters','crew'].forEach(k=>(p[k]??=[]).forEach(i=>{if(!i.elements){i.elements=tpl(p.title,i.n||'Name',i.cn||'-');delete i.n;delete i.cn}legacyRoles(i);i.elements=i.elements.filter(e=>!(e.role==='foot'&&e.text===FOOT_OLD));i.elements.forEach(fixEl)}))});s.footer={...FOOT0,...(s.footer||{})};normMenu(s);return s}
function normMenu(s){
  const M=(s.menu||[]).filter(m=>m&&m.k&&(!m.k.startsWith('p:')||s.projects.some(p=>'p:'+p.id===m.k))),has=k=>M.some(m=>m.k===k);
  if(!has('home'))M.unshift({k:'home',t:'Homepage'});
  if(!has('projects'))M.splice(1,0,{k:'projects',t:'Projects'});
  s.projects.forEach(p=>{if(!has('p:'+p.id)){let at=M.map(m=>m.k.startsWith('p:')).lastIndexOf(true);if(at<0)at=M.findIndex(m=>m.k==='projects');M.splice(at+1,0,{k:'p:'+p.id,t:p.title})}});
  if(!has('setup'))M.push({k:'setup',t:'Page Setup'});
  s.menu=M;const D={intro:'Introduction',characters:'Characters',crew:'Crew',gallery:'Gallery'};
  s.secs=(s.secs||[]).filter(x=>D[x.k]);Object.keys(D).forEach(k=>{if(!s.secs.some(x=>x.k===k))k==='intro'?s.secs.unshift({k,t:D[k]}):s.secs.push({k,t:D[k]})});
}
async function load(){
  try{const j=await(await fetch('/api/data')).json();S.persist=j.persist;if(j.data)return norm(j.data);
    if(!j.persist){const l=localStorage.getItem('fgo-local');if(l)return norm(JSON.parse(l))}}catch{}
  return norm(await(await fetch('/seed.json')).json());
}
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2600)};
async function save(){
  try{const r=await fetch('/api/data',{method:'PUT',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.token},body:JSON.stringify(S.site)});
    if(r.ok)return toast('Saved ✓');if(r.status===401)return toast('Session expired. Log in again')}catch{}
  localStorage.setItem('fgo-local',JSON.stringify(S.site));toast('Saved on this device only. Enable Vercel Blob to keep it');
}
const pick=m=>new Promise(r=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=!!m;i.onchange=()=>r([...i.files]);i.click()});
async function shrink(f,max){const b=await createImageBitmap(f),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k|0;c.height=b.height*k|0;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/webp',.9))}
async function upload(f,max=2200,raw=false){
  toast('Uploading…');const blob=raw?f:await shrink(f,max);
  if(S.persist){try{const r=await fetch('/api/upload?name='+encodeURIComponent((f.name||'icon').replace(/\.\w+$/,'')+'.webp'),{method:'POST',headers:{Authorization:'Bearer '+S.token,'Content-Type':'image/webp'},body:blob});
    if(r.ok)return(await r.json()).url;toast(r.status===401?'Session expired. Log in again':'Upload failed')}catch{toast('Upload failed')}return null}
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
const fadeCSS=e=>{const t=+e.fT||0,b=+e.fB||0,l=+e.fL||0,r=+e.fR||0;if(!(t||b||l||r))return'';
  const v=`linear-gradient(to bottom,transparent 0,#000 ${t}%,#000 ${100-b}%,transparent 100%)`,h=`linear-gradient(to right,transparent 0,#000 ${l}%,#000 ${100-r}%,transparent 100%)`;
  return`-webkit-mask-image:${v},${h};mask-image:${v},${h};-webkit-mask-composite:source-in;mask-composite:intersect;`};
const igUser=u=>{u=String(u||'').trim();const m=u.match(/instagram\.com\/(?!p\/|reel\/|reels\/|tv\/|stories\/|explore\/)@?([A-Za-z0-9._]{1,30})/i)||u.match(/^@?([A-Za-z0-9._]{1,30})$/);return m?m[1].replace(/\.$/,''):null};
const IGSVG='<svg viewBox="0 0 24 24" width="1.25em" height="1.25em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>';
const igInner=(e,fs)=>{const st=`display:inline-flex;align-items:center;gap:.5em;max-width:100%;padding:.4em .95em;border-radius:999px;background:rgba(255,255,255,.88);border:1px solid #bfe0fb;color:${e.color||'#0050c8'};font-family:Inter,Poppins,Arial,sans-serif;font-weight:500;font-size:${fs};line-height:1.2;text-decoration:none;white-space:nowrap`,c=`${IGSVG}<span style="overflow:hidden;text-overflow:ellipsis">${esc(e.user)}</span>`;
  return S.edit?`<span style="${st}">${c}</span>`:`<a href="${esc(e.url||'https://instagram.com/'+e.user)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram: ${esc(e.user)}" style="${st}">${c}</a>`};
/* gradient overlay pada gambar: warna / transparan per titik, tipe, dan sudut */
const IGK=e=>({gt:e.igt||'linear',ang:e.iang??90,color:e.ic1||'#ffffff',color2:e.ic2||'#1da1f2',color3:e.ic3||'#ffffff',n1:e.in1,n2:e.in2,n3:e.in3,a1:e.ia1,a2:e.ia2,a3:e.ia3,g3:e.ig3});
const imgOv=(e,rad)=>{if(!e.ig)return'';const u=esc(e.src),m=e.igr?'':`-webkit-mask:url(&quot;${u}&quot;) center/100% 100% no-repeat;mask:url(&quot;${u}&quot;) center/100% 100% no-repeat;`;
  return`<div style="position:absolute;inset:0;pointer-events:none;border-radius:${rad}cqw;background:${G(IGK(e))};${m}"></div>`};
function elHTML(e,i=-1){
  const sel=S.edit&&S.ms.includes(e.id),one=sel&&S.ms.length===1;let inner;
  if(e.type==='text')inner=tHTML(e,e.size+'cqw');
  else if(e.type==='video')inner=vidInner(e);
  else if(e.type==='ig')inner=`<div style="text-align:${e.align||'left'}">${igInner(e,(e.size||2.4)+'cqw')}</div>`;
  else if(e.type==='image'&&e.cr){const c=e.cr,w=1-c.l-c.r,v=1-c.t-c.b,n=e.nr||1,ov=imgOv(e,0),pos=`width:${100/w}%;max-width:none;margin-left:${-c.l/w*100}%;margin-top:${-c.t/(w*n)*100}%`,im=`<img src="${esc(e.src)}" decoding="async" draggable="false" class="block select-none pointer-events-none" style="${ov?'width:100%':pos}">`;inner=`<div style="overflow:hidden;aspect-ratio:${n*w/v};border-radius:${e.r||0}cqw;${fadeCSS(e)}">${ov?`<div style="position:relative;${pos}">${im}${ov}</div>`:im}</div>`}
  else if(e.type==='image'){const ov=imgOv(e,e.r||0),img=`<img src="${esc(e.src)}" decoding="async" draggable="false" class="block w-full select-none pointer-events-none" style="border-radius:${e.r||0}cqw;${ov?'':fadeCSS(e)}">`;inner=ov?`<div style="position:relative;${fadeCSS(e)}">${img}${ov}</div>`:img}
  else if(e.ln&&LINES[e.ln])inner=`<div style='aspect-ratio:400/24;background:${e.grad?G(e):e.color};${mask(e.ln).replace(/'/g,'&#39;')}'></div>`;
  else inner=`<div style="height:${e.h}cqw;border-radius:${e.r||0}cqw;background:${e.grad?G(e):e.color}"></div>`;
  return`<div class="el ${S.edit?'ed':''} ${sel?'sel':''} ${i>=0?'fi':''}" data-id="${e.id}" style="left:${e.x}%;top:${(e.y*1.25).toFixed(3)}cqw;width:${e.w}%;z-index:${e.z||1};opacity:${e.opacity??1};transform:rotate(${e.rotate||0}deg)${e.fx||e.fy?` scale(${e.fx?-1:1},${e.fy?-1:1})`:''};${e.type==='shape'&&!e.ln&&!e.fx&&!e.fy?'transform-origin:0 50%;':''}${fx(e)}${i>=0?`animation-delay:${i*90}ms`:''}">${inner}${one?'<i class="rh"></i>':''}</div>`;
}
const BG0={mode:'gradient',c1:'#f4f9ff',c2:'#ffffff',c3:'#eaf4ff',g3:true,gt:'linear',ang:135,pat:'none',pc:'#1da1f2',pa:.15,ps:28,img:'',fit:'cover',pos:'center',ov:'#ffffff',oa:0};
const BGP=[['Sky',{}],['Sakura',{c1:'#fff0f6',c2:'#ffffff',c3:'#ffd9ea',pc:'#ff5fa2',pat:'dots'}],['Sunset',{c1:'#fff3e6',c2:'#ffffff',c3:'#ffd8b8',pc:'#ff7e5f',pat:'diag'}],['Mint',{c1:'#e8fff8',c2:'#ffffff',c3:'#d9f0ff',pc:'#00c9a7',pat:'grid'}],['Night',{c1:'#0b1b2e',c2:'#14304f',c3:'#1c3f63',pc:'#7fc8ff',pa:.2,pat:'grid'}],['White',{mode:'solid',c1:'#ffffff'}]];
const PATS=[['none','None'],['dots','Dots'],['grid','Grid'],['stripes','Stripes'],['diag','Diagonal'],['checker','Checkerboard'],['diamond','Diamonds'],['plus','Plus']];
function bgCSS(b){if(b.mode==='photo')return`background-color:${b.c1}`;
  const p=rgba(b.pc||'#1da1f2',b.pa??.15),z=Math.max(6,+b.ps||28),L=[];
  const svg=d=>`url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${z}' height='${z}'>${d}</svg>`)}")`;
  if(b.pat==='dots')L.push([`radial-gradient(circle,${p} 1.6px,transparent 1.9px)`,`${z}px ${z}px`]);
  else if(b.pat==='grid')L.push([`linear-gradient(${p} 1px,transparent 1px)`,`${z}px ${z}px`],[`linear-gradient(90deg,${p} 1px,transparent 1px)`,`${z}px ${z}px`]);
  else if(b.pat==='stripes')L.push([`repeating-linear-gradient(90deg,${p} 0 2px,transparent 2px ${z}px)`,'auto']);
  else if(b.pat==='diag')L.push([`repeating-linear-gradient(45deg,${p} 0 2px,transparent 2px ${z}px)`,'auto']);
  else if(b.pat==='checker')L.push([`conic-gradient(${p} 25%,transparent 0 50%,${p} 0 75%,transparent 0)`,`${z}px ${z}px`]);
  else if(b.pat==='diamond')L.push([svg(`<path d='M${z/2} 1L${z-1} ${z/2}L${z/2} ${z-1}L1 ${z/2}Z' fill='none' stroke='${p}'/>`),`${z}px ${z}px`]);
  else if(b.pat==='plus')L.push([svg(`<path d='M${z/2} ${z/2-4}V${z/2+4}M${z/2-4} ${z/2}H${z/2+4}' stroke='${p}' stroke-width='1.2'/>`),`${z}px ${z}px`]);
  if(b.mode!=='solid')L.push([`${b.gt==='radial'?'radial-gradient(circle at 50% 30%':`linear-gradient(${b.ang??135}deg`},${b.c1},${b.c2}${b.g3?','+b.c3:''})`,'auto']);
  return `background-color:${b.c1};background-image:${L.length?L.map(x=>x[0]).join(','):'none'};background-size:${L.length?L.map(x=>x[1]).join(','):'auto'};background-attachment:fixed`;
}
const pageH=()=>{const r=route();return r.page==='home'?S.site.home:(r.page==='p'&&S.item?S.item:null)};
const bgHold=()=>S.bgT==='page'&&pageH()?pageH():S.site;
const bgEff=()=>({...BG0,...(bgHold().bg||S.site.bg||{})});
const BGPM={center:[50,50],top:[50,0],bottom:[50,100],left:[0,50],right:[100,50]},bgDim={};
const bgPos=b=>{const [px,py]=BGPM[b.pos||'center']||[50,50];return[b.bx??px,b.by??py]};
function bgSize(L,b){const src=String(b.img),d=bgDim[src],s=(b.bs??100)/100,fit=b.fit||'cover';
  if(!d){const i=new Image();i.onload=()=>{bgDim[src]=[i.naturalWidth||1,i.naturalHeight||1];applyBg()};i.src=src;return fit}
  const W=L.clientWidth||innerWidth,H=L.clientHeight||innerHeight,k=(fit==='contain'?Math.min:Math.max)(W/d[0],H/d[1]);
  return`${(d[0]*k*s).toFixed(1)}px ${(d[1]*k*s).toFixed(1)}px`}
function applyBg(){const h=pageH(),b={...BG0,...((h&&h.bg)||S.site.bg||{})},L=$('#bgp');
  if(matchMedia('(max-width:767px)').matches){
    /* mobile: background ikut bergerak naik saat scroll, sisanya putih agar teks tidak terhalang */
    document.body.style.cssText='background-color:#fff';
    if(L){L.style.cssText='';const ph=b.mode==='photo'&&b.img;
      if(!ph)L.style.cssText=bgCSS(b).replace('background-attachment:fixed','background-attachment:scroll')+';background-repeat:repeat;display:block';
      else{L.style.display='block';L.style.backgroundColor=b.c1;const ov=rgba(b.ov||'#ffffff',b.oa??0),[x,y]=bgPos(b);L.style.backgroundImage=`linear-gradient(${ov},${ov}),url("${String(b.img).replace(/"/g,'%22')}")`;L.style.backgroundSize='cover,'+bgSize(L,b);L.style.backgroundPosition=`center,${x}% ${y}%`}}
    return}
  document.body.style.cssText=bgCSS(b);if(L)L.style.cssText='';
  if(L){const ph=b.mode==='photo'&&b.img;L.style.display=ph?'block':'none';
    if(ph){const ov=rgba(b.ov||'#ffffff',b.oa??0),[x,y]=bgPos(b);L.style.backgroundImage=`linear-gradient(${ov},${ov}),url("${String(b.img).replace(/"/g,'%22')}")`;L.style.backgroundSize='cover,'+bgSize(L,b);L.style.backgroundPosition=`center,${x}% ${y}%`}}}
let _bw=innerWidth;addEventListener('resize',()=>{if(innerWidth===_bw)return;_bw=innerWidth;if(S.site)applyBg()});
function bgPanel(p){
  const b=bgEff(),site=S.bgT==='site'||!pageH();[b.bx,b.by]=bgPos(b);b.bs??=100;
  p.className='fixed right-3 bottom-3 z-50 w-[min(20rem,calc(100vw-1.5rem))] max-h-[75vh] overflow-auto bg-white rounded-2xl border border-sky-100 p-4 text-sm space-y-2 shadow-2xl fi';
  const c=(k,l)=>`<label class="flex items-center gap-2">${l}<input data-bg="${k}" type="color" value="${b[k]}"></label>`;
  const r=(k,l,a,z,st)=>`<label class="block">${l}<input data-bg="${k}" type="range" min="${a}" max="${z}" step="${st}" value="${b[k]}" class="w-full"></label>`;
  const sel=(k,o)=>`<select data-bg="${k}" class="w-full">${o.map(([v,t])=>`<option value="${v}" ${v===b[k]?'selected':''}>${t}</option>`).join('')}</select>`;
  const h=t=>`<div class="pt-3 mt-1 border-t border-sky-50 text-[11px] font-semibold uppercase tracking-wider text-sky-600">${t}</div>`;
  const COLORS=`${c('c1',b.mode==='solid'?'Color':'Color 1')}
${b.mode==='solid'?'':c('c2','Color 2')+`<label class="flex items-center gap-1"><input type="checkbox" data-bg="g3" ${b.g3?'checked':''}> Third color</label>`+(b.g3?c('c3','Color 3'):'')+sel('gt',[['linear','Linear'],['radial','Radial']])+(b.gt==='radial'?'':r('ang','Gradient angle',0,360,1))}
${h('Pattern')}${sel('pat',PATS)}${b.pat==='none'?'':c('pc','Pattern color')+r('pa','Pattern strength',0.02,1,.02)+r('ps','Pattern size',8,120,1)}`,PHOTO=`<button class="btn g" data-act="bgimg">${b.img?'Change photo':'Upload photo'}</button>${b.img?' <button class="btn g" data-act="bgimgx">Remove photo</button>':''}${sel('fit',[['cover','Fill screen'],['contain','Fit whole']])}${r('bs','Scale (%)',20,300,1)}${r('bx','Position X (%)',0,100,1)}${r('by','Position Y (%)',0,100,1)}<div class="flex flex-wrap gap-1">${[['center','Center'],['top','Top'],['bottom','Bottom'],['left','Left'],['right','Right']].map(([v,t])=>`<button class="btn g" style="padding:4px 10px" data-act="bgpos" data-v="${v}">${t}</button>`).join('')}<button class="btn g" style="padding:4px 10px" data-act="bgpos" data-v="reset">Reset</button></div>${c('ov','Overlay color')}${r('oa','Overlay strength',0,.9,.02)}${c('c1','Base color')}<p class="text-xs text-slate-500">The photo stays fixed. Raise the overlay for readability.</p>`;
  p.innerHTML=`<div class="flex justify-between items-center"><b>🎨 Background ${site?'(site)':'(page)'}</b><button class="btn g" style="padding:2px 10px" data-act="bgclose">✕</button></div>
${h('Preset')}<div class="flex flex-wrap gap-2">${BGP.map((q,i)=>`<button data-act="bgpre" data-i="${i}" title="${q[0]}" class="w-8 h-8 rounded-full border border-slate-200 shadow" style="background:linear-gradient(135deg,${q[1].c1||BG0.c1},${q[1].c3||q[1].c1||BG0.c3})"></button>`).join('')}</div>
${h('Color')}${sel('mode',[['gradient','Gradient'],['solid','Solid color'],['photo','Photo']])}${b.mode==='photo'?PHOTO:COLORS}
<div class="flex flex-wrap gap-2 pt-2">${site?'':'<button class="btn g" data-act="bgall">Apply to all</button>'}<button class="btn g" data-act="bgreset">Reset</button><button class="btn" data-act="save">Save</button></div>`;
}
function fitStage(){document.querySelectorAll('.stage:not(.mi)').forEach(st=>{
  const R=st.getBoundingClientRect(),W=R.width;let b=W*1.25;
  st.querySelectorAll('.el').forEach(el=>{b=Math.max(b,el.getBoundingClientRect().bottom-R.top)});
  st.style.height=Math.ceil(b+W*(S.edit?.12:.01))+'px'})}
function spk(e){if(!e.spk)return'';let a=0;for(const c of e.id)a=(a*31+c.charCodeAt(0))>>>0;const R=()=>(a=(a*1664525+1013904223)>>>0)/4294967296;let o='';
  for(let i=0;i<(e.spn||10);i++)o+=`<i class="spk" style="left:${(R()*106-3).toFixed(1)}%;top:${(R()*120-15).toFixed(1)}%;font-size:max(8px,${(.5+R()*1.1).toFixed(2)}cqw);--d:${(1.4+R()*1.8).toFixed(2)}s;animation-delay:${(R()*3).toFixed(2)}s">${R()>.35?'✦':'✧'}</i>`;return o}
const RX='\\{\\{(\\d*\\.?\\d+)\\|((?:(?!\\{\\{)[\\s\\S])*?)\\}\\}';
const rich=t=>{let s=esc(t),i=0;while(i++<8&&new RegExp(RX).test(s))s=s.replace(new RegExp(RX,'g'),'<span style="font-size:$1em">$2</span>');return s};
const plain=t=>{let s=String(t??''),i=0;while(i++<8&&new RegExp(RX).test(s))s=s.replace(new RegExp(RX,'g'),'$2');return s};
const tHTML=(e,fs,al='',flow=false)=>`<div class="tw" style="--fc:${e.fxc||'#ffc933'};--sp:${e.fxs||1}${!flow&&e.th?`;height:${e.th}cqw;display:flex;flex-direction:column;justify-content:${{t:'flex-start',c:'center',b:'flex-end'}[e.va||'t']}`:''}"><div class="tx ${e.tfx?'fx-'+e.tfx:''}" data-t="${esc(plain(e.text))}" style="${tcss(e,fs)};${al}">${rich(e.text)}</div>${spk(e)}</div>`;
const ytId=u=>{u=String(u||'').trim();const m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);return m?m[1]:/^[\w-]{11}$/.test(u)?u:null};
function vidInner(e){const ar=e.ar||'16/9',r=`border-radius:${e.r||0}cqw;`;
  if(S.edit)return`<div style="aspect-ratio:${ar};${r}overflow:hidden;position:relative;background:#0b2a45"><img src="https://i.ytimg.com/vi/${esc(e.vid)}/hqdefault.jpg" draggable="false" class="w-full h-full object-cover pointer-events-none"><div style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"><span style="width:56px;height:56px;border-radius:50%;background:rgba(0,0,0,.6);display:grid;place-items:center;color:#fff;font-size:20px">▶</span></div></div>`;
  return`<div style="aspect-ratio:${ar};${r}overflow:hidden;background:#000"><iframe class="w-full h-full block" src="https://www.youtube-nocookie.com/embed/${esc(e.vid)}?rel=0&modestbranding=1&playsinline=1${e.loop?`&loop=1&playlist=${esc(e.vid)}`:''}${e.ap?'&autoplay=1&mute=1':''}" title="YouTube video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;fullscreen" allowfullscreen style="border:0"></iframe></div>`}
const vhtml=e=>`<div class="fi" style="max-width:${e.ar==='9/16'?'62%':'100%'};margin:0 auto;opacity:${e.opacity??1};${fx(e)}">${vidInner(e)}</div>`;
const askUrl=(title='YouTube video',ph='Paste a YouTube link…',ok='Add')=>new Promise(res=>{const m=$('#modal');m.innerHTML=`<div class="fixed inset-0 z-[90] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center fi"><div class="bg-white rounded-3xl p-7 w-[min(92vw,380px)] space-y-4 shadow-2xl"><h3 class="gt text-2xl font-semibold">${esc(title)}</h3><input id="yu" placeholder="${esc(ph)}" class="w-full"><div class="flex gap-2 justify-end"><button class="btn g" id="yx">Cancel</button><button class="btn" id="yo">${esc(ok)}</button></div></div></div>`;
  const i=$('#yu'),d=v=>{m.innerHTML='';res(v)};i.focus();$('#yx').onclick=()=>d(null);m.firstElementChild.onclick=ev=>{if(ev.target===m.firstElementChild)d(null)};$('#yo').onclick=()=>d(i.value);i.onkeydown=ev=>{if(ev.key==='Enter')d(i.value);if(ev.key==='Escape')d(null)}});
function applyFoot(){const f={...FOOT0,...(S.site.footer||{})},el=$('#foot'),R=document.documentElement.style;
  R.setProperty('--pb',f.on?Math.round(f.h*.6)+'px':'0px');R.setProperty('--ib',f.on&&f.text?(+f.ts+20)+'px':'8px');if(!el)return;
  el.style.display=f.on?'':'none';el.querySelector('.fg').style.cssText=`height:${f.h}px;background:linear-gradient(to top,${rgba(f.c,f.a)} ${f.s}%,${rgba(f.c,0)})`;
  const t=el.querySelector('.ft2');t.textContent=f.text;t.style.cssText=`color:${f.tc};font-size:${f.ts}px`}
const syncSide=()=>{const el=$('.logoTxt');if(el){el.textContent=S.site.logoText??(S.site.logo?'':S.site.name);el.style.fontSize=(S.site.logoTs||16)+'px'}renderMini()};
const renderMini=()=>{const m=$('#mini');if(!m||!S.site)return;const lt=String(S.site.logoText??(S.site.logo?'':S.site.name)).split('\n')[0];m.innerHTML=`<span class="gt" style="font-size:18px;font-weight:700">☰</span>${S.site.logo?`<img src="${esc(S.site.logo)}" class="h-7 max-w-[90px] object-contain">`:''}${lt?`<b class="gt" style="font-family:Poppins,sans-serif;font-size:13px;font-weight:600;white-space:nowrap;max-width:46vw;overflow:hidden;text-overflow:ellipsis">${esc(lt)}</b>`:''}`};
const FOOTH='<div id="foot" class="fixed bottom-0 left-0 right-0 z-20 pointer-events-none"><div class="fg"></div><div class="ft2"></div></div>';
const isMob=()=>matchMedia('(max-width:767px)').matches;
const stageD=els=>`<div class="stage ${S.edit?'ed':''}">${els.map((e,i)=>elHTML(e,S.edit?-1:i)).join('')}</div>`;
function stage(els,home){
  if(S.edit||!isMob())return stageD(els);
  const ft=e=>`<div class="fi ft" style="${fx(e)}opacity:${e.opacity??1}">${tHTML(e,`clamp(${e.size<1.3?11:14}px,${(e.size*2.3).toFixed(1)}vw,44px)`,(e.align==='justify'||(plain(e.text).length>90&&e.align!=='right'))?'text-align:justify;text-justify:inter-word;hyphens:auto;-webkit-hyphens:auto;':e.align==='left'?'text-align:center;':'',true)}</div>`;
  const isT=e=>e.type==='text'&&(e.role==='title'||e.size>=5),isLine=e=>e.type==='shape'&&(e.ln||e.h<2);
  const seq=[...els].sort((a,b)=>isT(b)-isT(a)||a.y-b.y||a.x-b.x);let out='',g=[];
  /* halaman servant & crew: card Instagram ditaruh tepat di bawah nama (teks non-judul terbesar) */
  if(!home&&S.items){const igs=seq.filter(e=>e.type==='ig'),tx=seq.filter(e=>e.type==='text'&&!isT(e));
    if(igs.length&&tx.length){const nm=tx.reduce((m,e)=>e.size>m.size?e:m),rest=seq.filter(e=>e.type!=='ig');rest.splice(rest.indexOf(nm)+1,0,...igs);seq.splice(0,seq.length,...rest)}}
  const flush=()=>{if(!g.length)return;const my=Math.min(...g.map(e=>e.y));out+=`<div class="mst"><div class="stage mi" style="left:0;top:0;width:100%">${g.map((e,i)=>elHTML({...e,y:e.y-my},i)).join('')}</div></div>`;g=[]};
  seq.forEach(e=>{if(e.type==='image'||(e.type==='shape'&&!isLine(e)))return g.push(e);flush();
    if(e.type==='text')out+=ft(e);else if(e.type==='video')out+=vhtml(e);else if(e.type==='ig')out+=`<div class="fi ft" style="text-align:center;opacity:${e.opacity??1}">${igInner(e,'clamp(13px,4vw,18px)')}</div>`;
    else out+=`<div class="ml" style="width:${Math.min(100,Math.max(50,e.w*1.5))}%">${elHTML({...e,x:0,y:0,w:100,rotate:0},0)}</div>`});
  flush();return`<div class="mcard">${out}</div>`;
}
const visSecs=p=>S.site.secs.filter(s=>admin()||!((s.k==='crew'&&!(p.crew||[]).length)||(s.k==='gallery'&&!(p.gallery||[]).length)));
function side(r){
  const a=(h,t,l,on,i)=>`<a href="${h}" class="nv l${l} ${on?'on':''}" style="--i:${i}">${t}</a>`,L=[],sec=r.sec||'intro';
  S.site.menu.forEach(m=>{const i=L.length;
    if(m.k==='home')L.push(a('#/home',esc(m.t),0,r.page==='home',i));
    else if(m.k==='projects')L.push(a('#/projects',esc(m.t),0,r.page==='projects',i));
    else if(m.k==='setup'){if(admin())L.push(a('#/setup',esc(m.t),0,r.page==='setup',i))}
    else{const p=S.site.projects.find(x=>'p:'+x.id===m.k);if(!p)return;const on=r.page==='p'&&r.pid===p.id;L.push(a(`#/p/${p.id}/intro`,esc(m.t),1,on,i));
      if(on)visSecs(p).forEach(s=>L.push(a(`#/p/${p.id}/${s.k}`,esc(s.t),2,sec===s.k,L.length)))}});
  const lt=S.site.logoText??(S.site.logo?'':S.site.name);
  const logo=`<div class="flex items-center gap-3 pl-5 pr-3 h-24 flex-none">${S.site.logo?`<img src="${esc(S.site.logo)}" class="h-12 max-w-[120px] object-contain">`:''}<b class="logoTxt gt min-w-0" style="font-family:Poppins,sans-serif;font-size:${S.site.logoTs||16}px;font-weight:600;line-height:1.2;white-space:pre-line">${esc(lt)}</b><button class="sbc" data-act="sb" title="Hide sidebar">‹</button></div>`;
  if(window.top===window.self)L.push(`<a href="#" data-act="mpv" class="nv l0 mpv" style="--i:${L.length}"><svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>Mobile Preview</a>`);
  return`${logo}<nav class="mt-2 flex-1 overflow-auto py-1">${L.join('<i class="sep"></i>')}</nav><div class="pb-6 text-center flex-none"><a href="#" data-act="${admin()?'logout':'login'}" class="btn" style="display:inline-block;padding:10px 32px">${admin()?'Logout':'Login'}</a></div>`;
}
function projectsV(){return`<div class="p-5 md:p-12"><h1 class="gt text-4xl md:text-5xl font-semibold text-center mb-10">Projects</h1><div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">${S.site.projects.map((p,i)=>`<a href="#/p/${p.id}/intro" class="fi group block rounded-3xl overflow-hidden bg-white border border-sky-100 shadow-lg shadow-sky-100 hover:shadow-2xl hover:shadow-sky-200 hover:-translate-y-2 transition duration-500" style="animation-delay:${i*100}ms"><div class="aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#0050c8] to-[#1da1f2]">${p.cover?`<img src="${esc(p.cover)}" class="w-full h-full object-cover transition duration-700 group-hover:scale-105">`:''}</div><div class="p-4 text-lg font-semibold flex items-center justify-between">${esc(p.title)}<span class="text-sky-400 transition group-hover:translate-x-1">→</span></div></a>`).join('')||'<p class="text-center">No projects yet.</p>'}</div></div>`}
function projectV(r){
  const p=S.site.projects.find(x=>x.id===r.pid),sec=r.sec||'intro';
  if(sec==='intro'){S.item=p.intro;S.els=p.intro.elements;S.items=null;return`<div class="pv0">${stage(S.els)}</div>`}
  if(sec==='gallery')return`<div class="p-6 md:p-10"><h2 class="gt text-center text-4xl md:text-5xl font-semibold mb-8">${esc(p.title)}</h2>${admin()?`<div class="mb-4 flex gap-2"><button class="btn" data-act="addPhotos" data-pid="${p.id}">+ Add photos</button></div>`:''}<div class="columns-2 md:columns-3 gap-4">${p.gallery.map((u,i)=>`<div class="relative mb-4 break-inside-avoid fi" style="animation-delay:${i*60}ms"><img src="${esc(u)}" data-lb="${esc(u)}" class="w-full rounded-2xl shadow-md cursor-zoom-in transition duration-500 hover:scale-[1.02] hover:shadow-xl">${admin()?`<button class="btn absolute top-2 right-2" data-act="delPhoto" data-pid="${p.id}" data-i="${i}">×</button>`:''}</div>`).join('')}</div>${p.gallery.length?'':'<p class="text-center">No photos yet.</p>'}</div>`;
  const items=p[sec],cur=items.find(i=>i.id===r.iid)||items[0];S.item=cur;S.els=cur?.elements||null;S.items=items;
  const dias=items.map(i=>`<a href="#/p/${p.id}/${sec}/${i.id}" class="dia ${i===cur?'on':''} ${admin()?'adm':''}" draggable="false" ${admin()?'title="Drag to reorder"':''}><div class="o"></div><img class="i" draggable="false" src="${esc(i.icon||PH)}"></div></a>`.replace('</div></a>','</a>')).join('');
  const off=document.body.classList.contains('railOff');return`<div class="pv"><button type="button" id="railSw" data-act="rail" role="switch" aria-checked="${!off}" aria-label="Show or hide icons"></button><div class="diacol flex flex-col gap-3 md:gap-4 items-center">${dias}${admin()?`<button class="btn" data-act="addItem" data-pid="${p.id}" data-sec="${sec}" title="Add">＋</button>`:''}</div><div class="flex-1 min-w-0">${cur?stage(cur.elements):`<p class="p-10 text-center">Nothing here yet.${admin()?' Tap ＋ to add.':''}</p>`}</div></div>`;
}
function setupV(){const s=S.site,f=s.footer,lt=s.logoText??(s.logo?'':s.name);
const MT={home:'Home',projects:'List',setup:'Setup'},mrows=(l,arr)=>arr.map(m=>`<div class="mrw flex items-center gap-2 bg-white/80 border border-sky-100 rounded-xl px-2 py-1.5" data-l="${l}"><span class="hdl cursor-grab select-none px-2 text-lg text-sky-400" style="touch-action:none" title="Drag to reorder">⠿</span><input data-mn="${l}.${arr.indexOf(m)}" value="${esc(m.t)}" class="flex-1 min-w-0"><span class="text-[11px] text-slate-400 w-14 text-right">${MT[m.k]||(m.k.startsWith('p:')?'Project':'')}</span></div>`).join('');
const rg=(k,l,a,z,st,v)=>`<label class="block">${l}<input data-set="footer.${k}" type="range" min="${a}" max="${z}" step="${st}" value="${v}" class="w-full"></label>`;
return`<div class="p-5 md:p-12 max-w-3xl space-y-9"><h1 class="gt text-4xl font-semibold">Page Setup</h1>
<section class="space-y-3"><h2 class="sh">Identity</h2>
<label class="block">Site name<input data-set="name" value="${esc(s.name)}" class="w-full"></label>
<label class="block">Splash text<input data-set="splash.text" value="${esc(s.splash.text)}" class="w-full"></label>
<label class="block">Sidebar logo text<textarea data-set="logoText" rows="2" class="w-full">${esc(lt)}</textarea></label>
<label class="block">Logo text size<input data-set="logoTs" type="range" min="11" max="28" step="1" value="${s.logoTs||16}" class="w-full"></label>
<div class="flex flex-wrap gap-2"><button class="btn g" data-act="upLogo">Header logo</button><button class="btn g" data-act="upSplash">Splash logo</button></div></section>
<section class="space-y-3"><h2 class="sh">Sidebar menu</h2><p class="text-xs text-slate-500">Drag ⠿ to reorder. Type to rename.</p><div class="space-y-2">${mrows('menu',s.menu)}</div><h3 class="text-sm font-semibold text-sky-700 pt-2">Project sub-menu</h3><div class="space-y-2">${mrows('secs',s.secs)}</div></section>
<section class="space-y-3"><h2 class="sh">Footer</h2>
<label class="flex items-center gap-2"><input type="checkbox" data-set="footer.on" ${f.on?'checked':''}> Show footer</label>
${rg('h','Gradient height',40,280,2,f.h)}${rg('a','Color strength',0,1,.05,f.a)}${rg('s','Solid base (%)',0,70,1,f.s)}
<label class="flex items-center gap-2">Gradient color<input data-set="footer.c" type="color" value="${f.c}"></label>
<label class="block">Footer text<input data-set="footer.text" value="${esc(f.text)}" class="w-full"></label>
<label class="flex items-center gap-2">Text color<input data-set="footer.tc" type="color" value="${f.tc}"></label>${rg('ts','Text size',10,24,1,f.ts)}</section>
<section class="space-y-3"><h2 class="sh">Background</h2><button class="btn g" data-act="bg" data-t="site">🎨 Site background</button></section>
<section class="space-y-3"><h2 class="sh">Projects</h2>${s.projects.map(p=>`<div class="flex gap-2 items-center"><input data-pt="${p.id}" value="${esc(p.title)}" class="flex-1"><button class="btn g" data-act="cover" data-pid="${p.id}">Cover</button><button class="btn g" data-act="delProject" data-pid="${p.id}">Delete</button></div>`).join('')}
<div class="flex gap-2 pt-2"><button class="btn g" data-act="addProject">+ Project</button></div></section>
<div class="sticky bottom-4"><button class="btn" data-act="save" style="padding:10px 28px">Save all</button></div></div>`}
function render(anim=true){
  const r=route();S.els=null;S.item=null;S.items=null;
  if(r.page==='setup'&&!admin()){location.hash='#/home';return}
  if(r.page==='p'){const pp=S.site.projects.find(x=>x.id===r.pid);if(pp&&r.sec&&!visSecs(pp).some(s=>s.k===r.sec)){location.replace('#/p/'+pp.id+'/intro');return}}
  let v;
  if(r.page==='projects')v=projectsV();else if(r.page==='setup')v=setupV();
  else if(r.page==='p'&&S.site.projects.find(x=>x.id===r.pid))v=projectV(r);
  else{S.els=S.site.home.elements;v=`<div class="pv0">${stage(S.els,1)}</div>`}
  let bar='';
  if(admin()&&(S.els||S.items)){
    const sec=r.sec||'intro',lbl=sec==='crew'?'Crew':'Character',
    addI=S.items?`<button class="btn g" data-act="addItem" data-pid="${r.pid}" data-sec="${sec}">＋ ${lbl}</button>`:'';
    const T=(act,l,t,x='')=>`<button type="button" class="tb" data-act="${act}" title="${t}" ${x}>${l}</button>`,sp='<i class="tsep"></i>';
    const D=(act,i,l,x='')=>`<button type="button" class="dk" data-act="${act}" ${x}><b>${i}</b>${l}</button>`,pd=`data-pid="${r.pid}" data-sec="${sec}"`;
    bar=S.edit?`<div id="ebar"><button type="button" id="undoBtn" class="tb" data-act="undo" title="Undo (Ctrl+Z)" aria-label="Undo" disabled>↶</button><button type="button" id="redoBtn" class="tb" data-act="redo" title="Redo (Ctrl+Shift+Z)" aria-label="Redo" disabled>↷</button><button type="button" class="btn" data-act="save">Save</button><button type="button" class="btn g" data-act="done">Done</button></div><div id="edock">${S.els?D('addText','T','Text')+D('addImg','🖼','Image')+D('addShape','〰','Line')+D('addGrad','▭','Shape')+D('addVideo','▶','Video')+D('addIg','◎','Instagram')+D('paste','📋','Paste')+D('copyall','⧉','Copy all')+D('bg','🎨','Background','data-t="page"')+D('fxp','✨','Effects'):''}${S.items?D('addItem','＋','New '+lbl,pd)+(S.item?D('icon','◆','Icon')+D('mv','↑','Move up','data-dir="-1"')+D('mv','↓','Move down','data-dir="1"')+D('delItem','🗑','Delete '+lbl):''):''}</div>`
    :`<div id="abar">${addI}<button class="btn g" data-act="bg" data-t="page">🎨 Background</button>${S.els?'<button class="btn" data-act="edit">✎ Edit page</button>':''}</div>`;
  }
  if(S.els!==H.els){H.els=S.els;H.l=S.els?[JSON.stringify(S.els)]:[];H.i=0;H.k=''}
  $('#aside').innerHTML=side(r);renderMini();$('#app').innerHTML=`<main class="mn pt-16 md:pt-0 min-h-screen ${anim?'pg':''} ${S.edit?'edm':''}">${v}</main>`+bar+FOOTH;
  if(anim&&S.booted&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const mm=$('main');mm.classList.add('suing');mm.querySelectorAll(':scope>:not(.pv),:scope>.pv>.flex-1').forEach(n=>n.classList.add('su'));setTimeout(()=>mm.classList.remove('suing'),600)}
  S.booted=1;applyBg();applyFoot();panel();window.afterRender?.();requestAnimationFrame(()=>{fitMobile();fitStage()});setTimeout(fitStage,900);
}
const selEls=()=>S.edit&&S.els?S.els.filter(x=>S.ms.includes(x.id)):[];
const selEl=()=>{const L=selEls();return L.length===1?L[0]:null};
function refresh(){const st=$('.stage');if(st)st.innerHTML=S.els.map(e=>elHTML(e)).join('');hSnap();panel();fitStage()}
function panel(){
  ftbUpdate();updUndo();const e=selEl(),p=$('#panel');if(S.bgT)return bgPanel(p);if(!e||!S.adv){p.className='hidden';return}
  p.className='fixed right-3 bottom-3 z-50 w-[min(20rem,calc(100vw-1.5rem))] max-h-[70vh] overflow-auto bg-white rounded-2xl border border-sky-100 p-4 text-sm space-y-2 shadow-2xl fi';
  const r=(k,l,a,b,s,d=a)=>`<label class="block">${l}<input data-k="${k}" type="range" min="${a}" max="${b}" step="${s}" value="${e[k]??d}" class="w-full"></label>`;
  const c=(k,l,d='#ffffff')=>`<label class="flex items-center gap-2">${l}<input data-k="${k}" type="color" value="${e[k]||d}"></label>`;
  const ck=(k,l)=>`<label class="flex items-center gap-1"><input type="checkbox" data-k="${k}" ${e[k]?'checked':''}> ${l}</label>`;
  const cn=(k,l,n,d)=>`<div class="flex items-center justify-between gap-2">${c(k,l,d)}${ck(n,'Transparent')}</div>`;
  const sel=(k,o)=>`<select data-k="${k}" class="w-full">${o.map(([v,t])=>`<option value="${v}" ${v===e[k]?'selected':''}>${t}</option>`).join('')}</select>`;
  const h=t=>`<div class="pt-3 mt-1 border-t border-sky-50 text-[11px] font-semibold uppercase tracking-wider text-sky-600">${t}</div>`;
  let x=`<div class="flex justify-between items-center"><b>${e.type.toUpperCase()} · Settings</b><button class="btn g" style="padding:2px 10px" data-act="adv">✕</button></div>`;
  if(e.type==='text')x+=h('Text')+`<textarea data-k="text" rows="3" class="w-full">${esc(e.text)}</textarea><div class="rounded-xl bg-sky-50 p-2 space-y-1"><div class="text-xs font-semibold text-sky-700">Resize selected text</div><div class="flex flex-wrap gap-1">${[.6,.8,1.25,1.5,2,3].map(m=>`<button class="btn g" style="padding:3px 9px" data-act="selsz" data-m="${m}">${m}×</button>`).join('')}</div><div class="flex gap-1 items-center"><input id="selm" type="number" step=".1" min=".2" max="8" value="1.5" class="w-20"><button class="btn g" data-act="selsz">Apply</button><button class="btn g" data-act="selclr">Reset</button></div><div class="text-[11px] text-slate-500">Saved as {{scale|text}}.</div></div>${sel('font',FONTS.map(f=>[f,f]))}${sel('align',[['left','Align left'],['center','Center'],['right','Align right'],['justify','Justify']])}${sel('va',[['t','Vertical: top'],['c','Vertical: middle'],['b','Vertical: bottom']])}${r('th','Box height (0 = auto)',0,125,.5,0)}${r('size','Size',.5,12,.1)}${r('lh','Line spacing',.8,3,.05,1.2)}${r('ls','Letter spacing',-.1,1,.01,0)}${r('ws','Word spacing',0,1,.02,0)}<div class="flex gap-3">${ck('bold','Bold')}${ck('ital','Italic')}${ck('up','Uppercase')}</div>${r('sw','Outline',0,.6,.02,0)}${e.sw?c('sc','Outline color'):''}`+h('Text effect')+sel('tfx',[['','No effect'],['shine','Shine'],['pulse','Pulse glow'],['float','Float'],['sway','Sway'],['rainbow','Rainbow'],['flicker','Neon flicker'],['flow','Flowing gradient']])+ck('spk','Sparkle ✦')+(e.spk?r('spn','Sparkle count',3,30,1,10):'')+(e.tfx||e.spk?c('fxc','Effect color','#ffc933')+r('fxs','Speed',.3,3,.1,1):'');
  if(e.type==='ig')x+=h('Instagram')+'<button class="btn g" data-act="swapIg">Change link</button>'+r('size','Size',.8,8,.1,2.4)+c('color','Color','#0050c8');
  if(e.type==='shape')x+=h('Shape')+r('h','Height',.05,130,.05)+r('r','Corner radius',0,50,.5,0)+'<button class="btn g" data-act="fill">Fill page</button>';
  if(e.type==='image')x+=h('Image')+'<button class="btn g" data-act="swapImg">Replace image</button>'+r('r','Corner radius',0,50,.5,0)+h('Edge fade')+r('fT','Fade top (%)',0,50,1,0)+r('fB','Fade bottom (%)',0,50,1,0)+r('fL','Fade left (%)',0,50,1,0)+r('fR','Fade right (%)',0,50,1,0)+'<div class="flex gap-2"><button class="btn g" data-act="fadeimg">Fade all sides</button><button class="btn g" data-act="fadeimgx">No fade</button></div>';
  if(e.type==='image'){x+=h('Gradient')+ck('ig','Enable gradient');
    if(e.ig)x+=cn('ic1','Color 1','in1','#ffffff')+cn('ic2','Color 2','in2','#1da1f2')+ck('ig3','Add third color')+(e.ig3?cn('ic3','Color 3','in3','#ffffff'):'')+sel('igt',[['linear','Linear'],['radial','Radial']])+(e.igt==='radial'?'':r('iang','Gradient rotation (°)',0,360,1,90)+'<div class="flex flex-wrap gap-1">'+[0,45,90,135,180,225,270,315].map(v=>`<button class="btn g" style="padding:4px 10px" data-act="iang" data-v="${v}">${v}°</button>`).join('')+'</div>')+r('ia1','Opacity, color 1',0,1,.05,1)+r('ia2','Opacity, color 2',0,1,.05,1)+(e.ig3?r('ia3','Opacity, color 3',0,1,.05,1):'')+ck('igr','Cover whole box (ignore image shape)')+'<div class="flex gap-2"><button class="btn g" data-act="igfade">White fade</button><button class="btn g" data-act="igx">Remove</button></div>'}
  if(e.type==='video')x+=h('YouTube video')+'<button class="btn g" data-act="swapVid">Change link</button>'+sel('ar',[['16/9','16:9'],['9/16','9:16 Shorts'],['4/3','4:3'],['1/1','1:1']])+r('r','Corner radius',0,10,.5,0)+ck('loop','Loop')+ck('ap','Autoplay (muted)');
  if(e.type!=='image'&&e.type!=='video'&&e.type!=='ig'){x+=h('Color')+(e.grad?cn('color','Color 1','n1'):c('color','Color'))+ck('grad','Use gradient');
    if(e.grad)x+=cn('color2','Color 2','n2','#1da1f2')+ck('g3','Add third color')+(e.g3?cn('color3','Color 3','n3'):'')+sel('gt',[['linear','Linear'],['radial','Radial']])+(e.gt==='radial'?'':r('ang','Gradient angle',0,360,1,90))+r('a1','Opacity, color 1',0,1,.05,1)+r('a2','Opacity, color 2',0,1,.05,1)+(e.g3?r('a3','Opacity, color 3',0,1,.05,1):'')+'<button class="btn g" data-act="fade">White fade</button>'+`<div class="flex gap-2 pt-1">${PRE.map((q,i)=>`<button data-act="preset" data-i="${i}" title="Preset ${i+1}" class="w-7 h-7 rounded-full border border-white shadow" style="background:linear-gradient(135deg,${q[0]},${q[1]})"></button>`).join('')}</div>`}
  x+=h('Layout')+r('x','X',0,100,.1)+r('y','Y',0,200,.1)+'<div class="flex gap-1">'+[['l','⇤ Left'],['c','↔ Center'],['r','Right ⇥']].map(([v,t])=>`<button class="btn g" style="padding:4px 10px" data-act="alg" data-v="${v}">${t}</button>`).join('')+'</div><div class="flex gap-1">'+[['t','⤒ Top'],['m','↕ Middle'],['b','Bottom ⤓']].map(([v,t])=>`<button class="btn g" style="padding:4px 10px" data-act="alv" data-v="${v}">${t}</button>`).join('')+'</div>'+r('w','Width',2,100,.5)+r('rotate','Rotate',-180,180,1,0)+'<div class="flex flex-wrap gap-1">'+[0,45,90,180].map(v=>`<button class="btn g" style="padding:4px 10px" data-act="rot" data-v="${v}">${v}°</button>`).join('')+'<button class="btn g" style="padding:4px 10px" data-act="flip" data-ax="x">⇋ Flip H</button><button class="btn g" style="padding:4px 10px" data-act="flip" data-ax="y">⇅ Flip V</button></div>'+r('opacity','Opacity',0,1,.05,1);
  x+=h('Glow / Shadow')+ck('sh','Enable');
  if(e.sh)x+=`<div class="flex gap-2"><button class="btn g" data-act="shp" data-t="glow">Preset Glow</button><button class="btn g" data-act="shp" data-t="shadow">Preset Shadow</button></div>${c('shC','Color','#1da1f2')}${r('shA','Strength',0,1,.05,.8)}${r('shB','Blur',0,6,.1,1)}${r('shX','Offset X',-4,4,.1,0)}${r('shY','Offset Y',-4,4,.1,0)}${r('shS','Layers',1,4,1,1)}`;
  x+=`<div class="flex gap-2 pt-2"><button class="btn g" data-act="front">▲ Front</button><button class="btn g" data-act="back">▼ Back</button><button class="btn g" data-act="delEl">Delete</button></div><div class="flex gap-2"><button class="btn g" data-act="copy">⧉ Copy</button><button class="btn g" data-act="dup">Duplicate</button></div>`;
  p.innerHTML=x;
}
$('#panel').addEventListener('input',ev=>{const t=ev.target;
  if(t.dataset.bg){const k=t.dataset.bg,h=bgHold();h.bg??={...bgEff()};h.bg[k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;applyBg();if(t.type==='checkbox'||t.tagName==='SELECT')panel();return}
  applyK(t,false)});
function applyK(t,fromTb){const k=t.dataset.k,e=selEl();if(!k||!e)return;
  if(t.type==='number'&&t.value==='')return;
  e[k]=t.type==='checkbox'?t.checked:(t.type==='range'||t.type==='number')?+t.value:t.value;
  if(k==='size')e.size=Math.min(12,Math.max(.5,+e.size||2));
  if(k==='w'||k==='x'){e.w=Math.min(e.w,100);e.x=Math.max(0,Math.min(e.x,100-e.w));if(k==='x')t.value=e.x;else{const xi=$('#panel [data-k=x]');if(xi)xi.value=e.x}}
  const n=document.querySelector(`[data-id="${e.id}"]`);if(n)n.outerHTML=elHTML(e);if(k==='va'&&!e.th){e.th=20;const n2=document.querySelector(`[data-id="${e.id}"]`);if(n2)n2.outerHTML=elHTML(e)}
  if(!fromTb&&(t.type==='checkbox'||k==='tfx'||k==='va'||k==='igt'))panel();fitStage();hSnap('in');posFtb()}
/* ---------- toolbar mengambang (gaya Canva) ---------- */
const TFX=[['','No effect'],['shine','Shine'],['pulse','Pulse glow'],['float','Float'],['sway','Sway'],['rainbow','Rainbow'],['flicker','Neon flicker'],['flow','Flowing gradient']];
const ALI=al=>{const W=[14,9,14,9],p=al==='left'||al==='justify'?w=>2:al==='right'?w=>16-w:w=>(18-w)/2;return`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${W.map((w,i)=>{const ww=al==='justify'?14:w;return`<path d="M${p(ww)} ${3+i*4}h${ww}"/>`}).join('')}</svg>`};
function ftbHTML(){
  const L=selEls();if(!L.length)return'';
  const B=(a,l,t,x='',d='')=>`<button type="button" class="tb ${x}" data-act="${a}" title="${t}" ${d}>${l}</button>`,sep='<i class="tsep"></i>';
  const lay=B('back','▼','Send back')+B('front','▲','Bring forward'),ops=B('copy','⧉','Copy (Ctrl+C)')+B('dup','❐','Duplicate (Ctrl+D)')+B('delEl','🗑','Delete');
  if(L.length>1)return`<span class="tcnt">${L.length} selected</span>${sep}${B('mal','⇤','Align left','','data-v="l"')}${B('mal','↔','Align center','','data-v="c"')}${B('mal','⇥','Align right','','data-v="r"')}${sep}${lay}${sep}${ops}${sep}${B('unsel','✕','Deselect')}<span class="tcnt tip">Shift+click to add or remove</span>`;
  const e=L[0],col=(k,t,d)=>`<input data-k="${k}" type="color" value="${e[k]||d}" class="tbc" title="${t}">`;let h='';
  if(e.type==='text'){
    h+=`<select data-k="font" class="tbs" title="Font">${FONTS.map(f=>`<option ${f===e.font?'selected':''}>${f}</option>`).join('')}</select>`
     +B('fs','−','Smaller','','data-v="-0.5"')+`<input data-k="size" type="number" step=".1" min=".5" max="12" value="${+(+e.size||2).toFixed(2)}" class="tbn" title="Text size">`+B('fs','+','Larger','','data-v="0.5"')
     +col('color','Text color','#1da1f2')+(e.grad?col('color2','Gradient color 2','#0050c8'):'')
     +sep+B('tg','<b>B</b>','Bold',e.bold?'on':'','data-k="bold"')+B('tg','<i>I</i>','Italic',e.ital?'on':'','data-k="ital"')+B('tg','Aa','Uppercase',e.up?'on':'','data-k="up"')+B('algn',ALI(e.align||'left'),'Cycle alignment')
     +`<select data-k="tfx" class="tbs" title="Text effect">${TFX.map(([v,t])=>`<option value="${v}" ${v===(e.tfx||'')?'selected':''}>${t}</option>`).join('')}</select>`
     +B('txe','✎ Edit text','Edit text (or double-tap it)',S.txe?'on':'')+sep;
  }else if(e.type==='image'){
    h+=B('crop','✂ Crop','Crop photo')+B('swapImg','🔄 Replace','Replace image')+B('fadeimg','Fade','Fade all sides')+B('fadeimgx','No fade','No fade')+sep;
  }else if(e.type==='video'){
    h+=B('swapVid','🔄 Link','Change YouTube link')+sep;
  }else if(e.type==='ig'){
    h+=B('swapIg','🔄 Link','Change Instagram link')+B('fs','−','Smaller','','data-v="-0.5"')+`<input data-k="size" type="number" step=".1" min=".5" max="12" value="${+(+e.size||2.4).toFixed(2)}" class="tbn" title="Size">`+B('fs','+','Larger','','data-v="0.5"')+col('color','Color','#0050c8')+sep;
  }else{
    h+=B('lstyle','Style','Line style')+col('color','Color','#1da1f2')+(e.grad?col('color2','Color 2','#ffffff'):'')+B('tg','Gradient','Use gradient',e.grad?'on':'','data-k="grad"')+B('fade','White fade','White fade')+sep;
  }
  h+=`<label class="tbl" title="Opacity">◐<input data-k="opacity" type="range" min="0" max="1" step=".05" value="${e.opacity??1}" class="trg"></label>`
   +B('flip','⇋','Flip horizontal','','data-ax="x"')+B('flip','⇅','Flip vertikal','','data-ax="y"')+sep+lay+sep+ops+sep+B('adv','⚙','Advanced settings',S.adv?'on':'');
  if(e.type==='text'&&S.txe)h+=`<div class="trow"><textarea data-k="text" rows="3" class="w-full" placeholder="Type here…">${esc(e.text)}</textarea><div class="flex flex-wrap items-center gap-1 pt-1"><span class="tsm">Resize selection:</span>${[.6,.8,1.25,1.5,2,3].map(m=>B('selsz',m+'×','Resize selection','','data-m="'+m+'"')).join('')}${B('selclr','Reset','Clear custom size')}</div></div>`;
  return h;
}
function ftbUpdate(){const f=$('#ftb');if(!f)return;
  if(!S.edit||S.bgT||!selEls().length){f.style.display='none';f.innerHTML='';return}
  f.innerHTML=ftbHTML();f.style.display='flex';f.style.opacity=1;posFtb()}
function posFtb(){const f=$('#ftb');if(!f||f.style.display!=='flex')return;
  if(isMob()){f.style.left=f.style.top='';return}
  const ns=selEls().map(e=>document.querySelector(`.el[data-id="${e.id}"]`)).filter(Boolean);if(!ns.length)return;
  let L=1e9,T=1e9,R=-1e9,Bt=-1e9;ns.forEach(n=>{const r=n.getBoundingClientRect();L=Math.min(L,r.left);T=Math.min(T,r.top);R=Math.max(R,r.right);Bt=Math.max(Bt,r.bottom)});
  const bar=$('#ebar'),minT=bar?bar.getBoundingClientRect().bottom+8:12,w=f.offsetWidth,h=f.offsetHeight;
  let top=T-h-10;if(top<minT)top=Bt+10;if(top+h>innerHeight-8)top=Math.max(minT,Math.min(innerHeight-h-8,T+10));
  f.style.left=Math.max(8,Math.min(innerWidth-w-8,(L+R)/2-w/2))+'px';f.style.top=top+'px'}
$('#ftb').addEventListener('input',ev=>{if(ev.target.dataset.k)applyK(ev.target,true)});
$('#ftb').addEventListener('change',()=>{if(S.adv)panel()});
$('#panel').addEventListener('change',()=>{if(S.edit&&selEls().length)ftbUpdate()});
addEventListener('scroll',posFtb,{passive:true});addEventListener('resize',posFtb);
document.addEventListener('dblclick',ev=>{if(!S.edit)return;const n=ev.target.closest('.stage .el');if(!n)return;const e=S.els.find(x=>x.id===n.dataset.id);
  if(e&&e.type==='text'){setMulti([e.id]);S.txe=true;refresh();setTimeout(()=>$('#ftb textarea')?.focus(),40)}});
/* ---------- pilih objek: klik, Shift+klik (multi), geser grup ---------- */
document.addEventListener('pointerdown',ev=>{
  const st=S.edit&&ev.target.closest('.stage');if(!st)return;const n0=ev.target.closest('.el');
  if(!n0){if(!ev.shiftKey){S.sel=null;refresh()}return}
  const id=n0.dataset.id,rz=ev.target.classList.contains('rh');
  const wasBg=S.bgT;S.bgT=null;
  if(ev.shiftKey&&!rz){ev.preventDefault();setMulti(S.ms.includes(id)?S.ms.filter(x=>x!==id):[...S.ms,id]);refresh();return}
  let collapse=false;
  if(!S.ms.includes(id)||wasBg){S.sel=id;refresh()}else if(S.ms.length>1&&!rz)collapse=true;
  const e=S.els.find(x=>x.id===id),R=st.getBoundingClientRect(),grp=(S.ms.length>1&&!rz)?S.els.filter(x=>S.ms.includes(x.id)):[e],
    s={x:ev.clientX,y:ev.clientY,ew:e.w,o:grp.map(g=>({g,x:g.x,y:g.y}))};let moved=false;
  const mv=m=>{if(!moved&&Math.hypot(m.clientX-s.x,m.clientY-s.y)<3)return;
    if(!moved){moved=true;const f=$('#ftb');if(f)f.style.opacity=0}
    const dx=(m.clientX-s.x)/R.width*100,dy=(m.clientY-s.y)/(R.width*1.25)*100;
    if(rz){const n=st.querySelector(`[data-id="${id}"]`);e.w=Math.min(100-e.x,Math.max(2,+(s.ew+dx).toFixed(2)));n.style.width=e.w+'%'}
    else{let ax=dx,ay=dy;s.o.forEach(({g,x,y})=>{ax=Math.min(Math.max(ax,-x),100-g.w-x);ay=Math.max(ay,-y)});
      s.o.forEach(({g,x,y})=>{g.x=+(x+ax).toFixed(2);g.y=+(y+ay).toFixed(2);const n=st.querySelector(`[data-id="${g.id}"]`);if(n){n.style.left=g.x+'%';n.style.top=(g.y*1.25).toFixed(3)+'cqw'}})}
    fitStage()};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
    if(!moved&&collapse){S.sel=id;refresh()}else{hSnap();panel()}fitStage()};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
});
addEventListener('keydown',ev=>{const L=selEls();if(!L.length||!/^Arrow/.test(ev.key)||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;ev.preventDefault();const d=ev.shiftKey?2:.5;
  L.forEach(e=>{if(ev.key==='ArrowLeft')e.x-=d;if(ev.key==='ArrowRight')e.x+=d;if(ev.key==='ArrowUp')e.y-=d;if(ev.key==='ArrowDown')e.y+=d;fixEl(e)});hSnap('key');refresh()});
addEventListener('keydown',e=>{if(e.key==='Delete'&&selEls().length&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))act('delEl',{})});
function cropIcon(file){return new Promise(async res=>{
  const bmp=await createImageBitmap(file),url=URL.createObjectURL(file),F=Math.min(320,innerWidth-80),min=F/Math.min(bmp.width,bmp.height);
  let z=1,s=min,ox=(F-bmp.width*s)/2,oy=(F-bmp.height*s)/2;const m=$('#modal');
  m.innerHTML=`<div class="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center fi"><div class="bg-white rounded-3xl p-6 space-y-3 shadow-2xl" style="width:${F+48}px"><h3 class="gt text-xl font-semibold">Crop Icon</h3><p class="text-xs text-slate-500">Drag and zoom. Only the diamond area shows.</p><div id="cf" class="relative overflow-hidden rounded-2xl bg-slate-100 cursor-grab" style="width:${F}px;height:${F}px;touch-action:none"><img id="ci" src="${url}" draggable="false" class="absolute select-none" style="max-width:none"><svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full pointer-events-none"><path fill="rgba(0,20,50,.55)" fill-rule="evenodd" d="M0 0H100V100H0Z M50 0L100 50L50 100L0 50Z"/><path d="M50 0L100 50L50 100L0 50Z" fill="none" stroke="#fff" stroke-width=".8"/></svg></div><label class="block text-sm">Zoom<input id="cz" type="range" min="1" max="5" step=".01" value="1" class="w-full"></label><div class="flex gap-2 justify-end"><button class="btn g" id="cx">Cancel</button><button class="btn" id="cs">Use</button></div></div></div>`;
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
function login(){$('#modal').innerHTML=`<div class="fixed inset-0 z-[90] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center fi" id="mb"><div class="bg-white rounded-3xl p-7 w-80 space-y-4 shadow-2xl relative" role="dialog" aria-modal="true" aria-label="Admin login"><button type="button" class="mx" data-close-modal aria-label="Close">✕</button><h3 class="gt text-2xl font-semibold">Admin login</h3><input id="pw" type="password" placeholder="Password" class="w-full"><button class="btn w-full" data-act="doLogin">Log in</button></div></div>`;$('#pw').focus();$('#pw').addEventListener('keydown',e=>{if(e.key==='Enter')act('doLogin',{})})}
const clipGet=()=>{try{return JSON.parse(localStorage.getItem('fgo-clip')||'null')||S.clip||[]}catch{return S.clip||[]}};
const clipSet=l=>{S.clip=l;try{localStorage.setItem('fgo-clip',JSON.stringify(l))}catch{}};
function pasteEls(list){
  if(!list.length||!S.els)return toast('Nothing copied yet');
  const sh=list.some(o=>S.els.some(x=>Math.abs(x.x-o.x)<1&&Math.abs(x.y-o.y)<1))?3:0,ids=[];
  list.forEach(o=>{const n=JSON.parse(JSON.stringify(o));n.id=uid();delete n.role;n.x+=sh;n.y+=sh;fixEl(n);S.els.push(n);ids.push(n.id)});
  setMulti(ids);refresh();toast(`${list.length} pasted. Remember to save`);
}
addEventListener('keydown',ev=>{if(!(ev.ctrlKey||ev.metaKey)||!S.edit||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  const k=ev.key.toLowerCase(),L=selEls();
  if(k==='z'){ev.preventDefault();act(ev.shiftKey?'redo':'undo',{})}else if(k==='y'){ev.preventDefault();act('redo',{})}
  else if(k==='a'&&S.els){ev.preventDefault();setMulti(S.els.map(x=>x.id));refresh()}
  else if(k==='c'&&L.length){ev.preventDefault();act('copy',{})}else if(k==='v'&&S.els){ev.preventDefault();act('paste',{})}else if(k==='d'&&L.length){ev.preventDefault();act('dup',{})}});
async function act(a,d){
  if(a==='mpv')return window.openMobilePreview?.();
  if(a==='crop'){const x=selEl();return x&&openCrop(x)}
  if(a==='fxp')return openFx();
  if(a==='rail'){const o=document.body.classList.toggle('railOff');$('#railSw')?.setAttribute('aria-checked',!o);try{localStorage.setItem('fgo-rail',o?'0':'1')}catch{}return}
  const P=S.site.projects,pr=P.find(p=>p.id===d.pid),e=selEl(),L=selEls();
  if(a==='undo')return hGo(-1);if(a==='redo')return hGo(1);
  if(a==='adv'){S.adv=!S.adv;return panel()}
  if(a==='txe'){S.txe=!S.txe;ftbUpdate();if(S.txe)setTimeout(()=>$('#ftb textarea')?.focus(),40);return}
  if(a==='unsel'){S.sel=null;return refresh()}
  if(a==='tg'&&e){e[d.k]=!e[d.k];return refresh()}
  if(a==='fs'&&e){e.size=Math.min(12,Math.max(.5,+((+e.size||2)+ +d.v).toFixed(2)));return refresh()}
  if(a==='algn'&&e){const O=['left','center','right','justify'];e.align=O[(O.indexOf(e.align)+1)%4];return refresh()}
  if(a==='mal'&&L.length>1){const x0=Math.min(...L.map(q=>q.x)),x1=Math.max(...L.map(q=>q.x+q.w));L.forEach(q=>{q.x=+(d.v==='l'?x0:d.v==='r'?x1-q.w:(x0+x1)/2-q.w/2).toFixed(2);fixEl(q)});return refresh()}
  if(a==='sb'){const o=document.body.classList.toggle('sbOff');if(!isMob())localStorage.setItem('fgo-sb',o?'1':'0');return}
  if(a==='selsz'&&e&&e.type==='text'){const m=+(d.m||$('#selm')?.value)||1,[s0,s1]=S.tsel||[0,0];
    if(!(s1>s0))return toast('Select some text first');
    const t=e.text,mid=t.slice(s0,s1).replace(/\{\{[\d.]+\|/g,'').replace(/\}\}/g,'');
    e.text=t.slice(0,s0)+(m===1?mid:`{{${m}|${mid}}}`)+t.slice(s1);S.tsel=null;return refresh()}
  if(a==='selclr'&&e&&e.type==='text'){const[s0,s1]=S.tsel||[0,0],st=x=>x.replace(/\{\{[\d.]+\|/g,'').replace(/\}\}/g,'');
    e.text=s1>s0?e.text.slice(0,s0)+st(e.text.slice(s0,s1))+e.text.slice(s1):st(e.text);S.tsel=null;return refresh()}
  if(a==='bgimg'){const[f]=await pick();if(!f)return;const u=await upload(f,2400);if(u){const h=bgHold();h.bg??={...bgEff()};h.bg.img=u;h.bg.mode='photo';applyBg();panel()}return}
  if(a==='bgimgx'){const h=bgHold();h.bg??={...bgEff()};h.bg.img='';applyBg();return panel()}
  if(a==='bg'){S.bgT=d.t==='site'||!pageH()?'site':'page';S.sel=null;if(S.edit)refresh();else panel();return}
  if(a==='bgclose'){S.bgT=null;return panel()}
  if(a==='bgpre'){bgHold().bg={...BG0,...BGP[+d.i][1]};applyBg();return panel()}
  if(a==='bgpos'){const h=bgHold();h.bg??={...bgEff()};const [x,y]=d.v==='reset'?[50,50]:BGPM[d.v];Object.assign(h.bg,{bx:x,by:y,pos:'center'});if(d.v==='reset')h.bg.bs=100;applyBg();return panel()}
  if(a==='bgreset'){delete bgHold().bg;applyBg();return panel()}
  if(a==='bgall'){S.site.bg={...bgEff()};delete S.site.home.bg;S.site.projects.forEach(p=>{['characters','crew'].forEach(k=>p[k].forEach(i=>delete i.bg));delete p.intro?.bg});S.bgT='site';applyBg();toast('Applied to all pages');return panel()}
  if(a==='alv'&&e){const nd=document.querySelector(`[data-id="${e.id}"]`),st=nd?.closest('.stage');if(!st)return;const W=st.getBoundingClientRect().width,h=nd.offsetHeight/W*100;
    e.y=Math.max(0,+(d.v==='t'?0:d.v==='b'?(125-h)/1.25:(125-h)/2.5).toFixed(2));return refresh()}
  if(a==='iang'&&e){e.iang=+d.v;return refresh()}
  if(a==='igfade'&&e){Object.assign(e,{ig:true,ic1:'#ffffff',ic2:'#ffffff',in1:false,in2:true,ia1:1,ia2:1,igt:'linear',iang:180,ig3:false});return refresh()}
  if(a==='igx'&&e){e.ig=false;return refresh()}
  if(a==='fadeimg'&&e){Object.assign(e,{fT:20,fB:20,fL:20,fR:20});return refresh()}
  if(a==='fadeimgx'&&e){Object.assign(e,{fT:0,fB:0,fL:0,fR:0});return refresh()}
  if(a==='alg'&&e){e.x=d.v==='l'?0:d.v==='r'?100-e.w:+((100-e.w)/2).toFixed(2);return refresh()}
  if(a==='login')return login();
  if(a==='logout'){S.token='';S.edit=false;localStorage.removeItem('fgo-token');location.hash='#/home';return render()}
  if(a==='doLogin'){const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:$('#pw').value})});
    if(!r.ok)return toast('Wrong password');S.token=(await r.json()).token;localStorage.setItem('fgo-token',S.token);$('#modal').innerHTML='';toast('Logged in');return render()}
  if(a==='edit'){S.edit=true;render(false);return toast('Tap to select · Double-tap text to edit')}
  if(a==='done'){S.edit=false;S.sel=null;return render(false)}
  if(a==='save')return save();
  if(a==='copy'&&L.length){clipSet(L.map(q=>JSON.parse(JSON.stringify(q))));return toast(`${L.length} copied`)}
  if(a==='copyall'&&S.els){clipSet(JSON.parse(JSON.stringify(S.els)));return toast(`${S.els.length} copied`)}
  if(a==='paste')return pasteEls(clipGet());
  if(a==='dup'&&L.length)return pasteEls(L);
  if(a==='rot'&&e){e.rotate=+d.v;return refresh()}
  if(a==='flip'&&e){const k='f'+d.ax;e[k]=!e[k];return refresh()}
  if(a==='preset'&&e){[e.color,e.color2]=PRE[+d.i];e.grad=true;e.a1=e.a2=1;e.n1=e.n2=e.n3=false;return refresh()}
  if(a==='fade'&&e){Object.assign(e,{grad:true,color:'#ffffff',color2:'#ffffff',a1:0,a2:1,n1:false,n2:false,ang:180,gt:'linear'});return refresh()}
  if(a==='fill'&&e){Object.assign(e,{x:0,y:0,w:100,h:125,rotate:0,r:0});return refresh()}
  if(a==='shp'&&e){Object.assign(e,d.t==='glow'?{sh:true,shX:0,shY:0,shB:1.2,shA:.9,shS:2,shC:e.grad?e.color2:(e.color||'#1da1f2')}:{sh:true,shX:.3,shY:.5,shB:.6,shA:.5,shS:1,shC:'#000000'});return refresh()}
  if(a==='addGrad'){S.els.push({id:uid(),type:'shape',x:20,y:20,w:40,h:20,r:2,color:'#0050c8',color2:'#1da1f2',grad:true,ang:135,rotate:0,opacity:1,z:1});S.sel=S.els.at(-1).id;return refresh()}
  const add=o=>{S.els.push(o);S.sel=o.id;refresh()};
  if(a==='addText')return add(T({x:30,y:40,w:40,size:3,text:'New text'}));
  if(a==='addShape')return linePick();
  if(a==='lstyle'&&e)return linePick(e);
  if(a==='addImg'){const[f]=await pick();if(!f)return;const u=await upload(f);if(u)add({id:uid(),type:'image',src:u,x:30,y:10,w:35,rotate:0,opacity:1,z:1});return}
  if(a==='swapImg'&&e){const[f]=await pick();if(!f)return;const u=await upload(f);if(u){e.src=u;delete e.cr;refresh()}return}
  if(a==='addVideo'){const id=ytId(await askUrl());if(!id)return toast('Invalid YouTube link');return add({id:uid(),type:'video',vid:id,x:20,y:20,w:60,ar:'16/9',r:1,rotate:0,opacity:1,z:2})}
  if(a==='addIg'){const u=igUser(await askUrl('Instagram','Paste an Instagram link…','Submit'));if(!u)return toast('Invalid Instagram profile link');return add({id:uid(),type:'ig',user:u,url:'https://instagram.com/'+u,x:30,y:30,w:36,size:2.4,color:'#0050c8',align:'center',rotate:0,opacity:1,z:2})}
  if(a==='swapIg'&&e){const u=igUser(await askUrl('Instagram','Paste an Instagram link…','Submit'));if(!u)return toast('Invalid Instagram profile link');e.user=u;e.url='https://instagram.com/'+u;return refresh()}
  if(a==='swapVid'&&e){const id=ytId(await askUrl());if(!id)return toast('Invalid YouTube link');e.vid=id;return refresh()}
  if(a==='front'&&L.length){L.forEach(q=>q.z++);return refresh()}if(a==='back'&&L.length){L.forEach(q=>q.z=Math.max(1,q.z-1));return refresh()}
  if(a==='delEl'&&L.length){L.forEach(q=>S.els.splice(S.els.indexOf(q),1));S.sel=null;return refresh()}
  if(a==='icon'){const[f]=await pick();if(!f)return;const b=await cropIcon(f);if(!b)return;const u=await upload(b,400,true);if(u){S.item.icon=u;render(false);save()}return}
  if(a==='delItem'){if(!confirm('Delete this item?'))return;const r=route(),l=S.items;l.splice(l.indexOf(S.item),1);location.hash=`#/p/${r.pid}/${r.sec||'characters'}`;save();return render(false)}
  if(a==='mv'){const l=S.items,i=l.indexOf(S.item),j=i+ +d.dir;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];render(false);return save()}
  if(a==='addItem'){let last=null;for(const x of pr[d.sec])if(!last||(x.t||0)>=(last.t||0))last=x;
    const it={id:uid(),icon:'',t:Date.now(),elements:last?cloneEls(last.elements,pr):[]};if(last?.fxp)it.fxp={...last.fxp};if(last?.bg)it.bg=JSON.parse(JSON.stringify(last.bg));pr[d.sec].push(it);S.edit=true;save();location.hash=`#/p/${pr.id}/${d.sec}/${it.id}`;return}
  if(a==='addPhotos'){for(const f of await pick(true)){const u=await upload(f);if(u)pr.gallery.push(u)}render(false);return save()}
  if(a==='delPhoto'){pr.gallery.splice(+d.i,1);render(false);return save()}
  if(a==='upLogo'||a==='upSplash'){const[f]=await pick();if(!f)return;const u=await upload(f,800);if(u){a==='upLogo'?S.site.logo=u:S.site.splash.logo=u;render(false);save()}return}
  if(a==='cover'){const[f]=await pick();if(!f)return;const u=await upload(f,1200);if(u){pr.cover=u;save()}return}
  if(a==='addProject'){P.push({id:uid(),title:'New project',cover:'',gallery:[],intro:{elements:introTpl('New project')},characters:[],crew:[]});normMenu(S.site);render(false);return save()}
  if(a==='delProject'){if(confirm('Delete this project and its content?')){P.splice(P.indexOf(pr),1);normMenu(S.site);render(false);save()}}
}
document.addEventListener('click',ev=>{
  if(ev.target.closest('#aside .nv')&&isMob())document.body.classList.add('sbOff');
  const b=ev.target.closest('[data-act]');if(b){ev.preventDefault();return act(b.dataset.act,b.dataset)}
  const lb=ev.target.closest('[data-lb]');if(lb){const L=[...document.querySelectorAll('[data-lb]')];openLb(L.map(x=>x.dataset.lb),Math.max(0,L.indexOf(lb)))}
});
document.addEventListener('input',ev=>{const t=ev.target;
  if(t.dataset.set){const k=t.dataset.set.split('.'),v=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;k.length>1?S.site[k[0]][k[1]]=v:S.site[k[0]]=v;applyFoot();syncSide()}
  if(t.dataset.mn){const[l,i]=t.dataset.mn.split('.');S.site[l][+i].t=t.value;$('#aside').innerHTML=side(route());renderMini()}
  if(t.dataset.pt){const p=S.site.projects.find(p=>p.id===t.dataset.pt),m=S.site.menu.find(x=>x.k==='p:'+p.id);if(m&&m.t===p.title)m.t=t.value;p.title=t.value;$('#aside').innerHTML=side(route())}});
const rk=()=>{const r=route();return r.page==='p'&&r.sec!=='gallery'?r.pid+'/'+(r.sec||'intro'):r.page};let prev=rk();
document.body.classList.toggle('sbOff',isMob()||localStorage.getItem('fgo-sb')==='1');
matchMedia('(max-width:767px)').addEventListener('change',()=>{document.body.classList.toggle('sbOff',isMob()||localStorage.getItem('fgo-sb')==='1');if(S.site)render(false)});
try{if(localStorage.getItem('fgo-rail')==='0')document.body.classList.add('railOff')}catch{}
let noClick=false;
const reorder=(arr,i,j)=>{const[m]=arr.splice(i,1);arr.splice(j,0,m)};
function dragSort(ev,el,col,done){
  const i=col.indexOf(el);if(i<0)return;let go=false,j=i;
  const c=col.map(d=>{const r=d.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}),x0=ev.clientX,y0=ev.clientY;
  const st=col.length>1?[c[1][0]-c[0][0],c[1][1]-c[0][1]]:[0,0];
  const mv=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;
    if(!go){if(Math.hypot(dx,dy)<6)return;go=true;el.style.transition='none';el.classList.add('dragging')}
    el.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;
    const px=c[i][0]+dx,py=c[i][1]+dy;let b=1e9;
    c.forEach((q,k)=>{const d=Math.hypot(q[0]-px,q[1]-py);if(d<b){b=d;j=k}});
    col.forEach((d,k)=>{if(k===i)return;const t=i<j&&k>i&&k<=j?-1:i>j&&k>=j&&k<i?1:0;d.style.transform=t?`translate(${t*st[0]}px,${t*st[1]}px)`:''})};
  const end=ok=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',cx);if(go){noClick=true;setTimeout(()=>noClick=false,0);done(i,ok?j:i)}};
  const up=()=>end(true),cx=()=>end(false);
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',cx);
}
document.addEventListener('pointerdown',ev=>{
  if(ev.button>0)return;
  const el=ev.target.closest('.dia.adm');
  if(el)return dragSort(ev,el,[...document.querySelectorAll('.dia.adm')],(i,j)=>{if(i!==j){reorder(S.items,i,j);render(false);save()}else render(false)});
  const h=ev.target.closest('.hdl');
  if(h){const row=h.closest('.mrw'),l=row.dataset.l;ev.preventDefault();
    dragSort(ev,row,[...document.querySelectorAll(`.mrw[data-l="${l}"]`)],(i,j)=>{if(i!==j){reorder(S.site[l],i,j);render(false);save()}else render(false)})}
});
document.addEventListener('click',ev=>{if(noClick&&ev.target.closest('.dia')){ev.preventDefault();ev.stopPropagation()}},true);
['select','keyup','mouseup','touchend','focusout','input'].forEach(n=>['#panel','#ftb'].forEach(q=>$(q).addEventListener(n,ev=>{const t=ev.target;if(t.dataset&&t.dataset.k==='text')S.tsel=[t.selectionStart,t.selectionEnd]},true)));
let tm;
addEventListener('hashchange',()=>{
  const k=rk(),same=k===prev&&route().page==='p';
  if(k!==prev)S.edit=false;prev=k;S.sel=null;S.bgT=null;clearTimeout(tm);
  if(same){if(S.viaScroll){S.viaScroll=0;scrollTo({top:0,behavior:'instant'});render()}else{scrollTo({top:0,behavior:'smooth'});$('main')?.classList.add('leaving');tm=setTimeout(()=>render(false),170)}}
  else{S.viaScroll=0;scrollTo({top:0,behavior:'instant'});render()}
});
const vhStable=()=>{if(vhStable.w!==innerWidth){vhStable.w=innerWidth;vhStable.v=innerHeight}return vhStable.v};
function fitMobile(){document.querySelectorAll('.mst').forEach(m=>{
  const inn=m.firstElementChild;inn.style.transform='';const W=m.clientWidth;
  let l=1e9,t=1e9,r=-1e9,b=-1e9,hero=null;inn.querySelectorAll('.el').forEach(n=>{if(!n.offsetHeight)return;l=Math.min(l,n.offsetLeft);t=Math.min(t,n.offsetTop);r=Math.max(r,n.offsetLeft+n.offsetWidth);b=Math.max(b,n.offsetTop+n.offsetHeight);if(n.querySelector('img')&&(!hero||n.offsetHeight>hero.offsetHeight))hero=n});
  if(b<=t)return;let s=Math.min(W*.92/(r-l),vhStable()*.55/(b-t),2.4),cx=(l+r)/2;
  /* karakter utama (gambar tertinggi) dipusatkan di layar; dekorasi yang melebihi tepi boleh terpotong */
  if(hero){cx=hero.offsetLeft+hero.offsetWidth/2;const half=Math.max(cx-l,r-cx);s=Math.max(Math.min(s,W*.96/(2*half)),s*.8)}
  inn.style.transformOrigin='0 0';inn.style.transform=`translate(${W/2-cx*s}px,${-t*s}px) scale(${s})`;m.style.height=Math.ceil((b-t)*s)+'px';
})}
let _rw=innerWidth;addEventListener('resize',()=>{if(innerWidth===_rw)return;_rw=innerWidth;fitMobile();fitStage()});
document.addEventListener('load',e=>{if(e.target.tagName==='IMG'){if(e.target.closest('.mst'))fitMobile();else fitStage()}},true);
(async()=>{
  const t0=Date.now();S.site=await load();if(S.token&&!admin())S.token='';
  const sp=S.site.splash;$('#splash').innerHTML=`${sp.logo?`<img src="${esc(sp.logo)}" class="h-40 object-contain">`:''}<b class="gt" style="font-family:Poppins,sans-serif;font-weight:600;font-size:24px;text-align:center">${esc(sp.text)}</b><div class="sbar"></div>`;
  render();document.fonts?.ready.then(()=>{fitStage();fitMobile()});await new Promise(r=>setTimeout(r,Math.max(0,1800-(Date.now()-t0))));$('#splash').classList.add('out');
})();

/* ---- modals: close via X, Escape, outside click, page change; gallery lightbox ---- */
const closeModal=()=>{const m=$('#modal');if(!m)return;if(m.querySelector('#mb,#lb')){m.innerHTML='';m.onclick=null;document.body.style.overflow=''}};
function openLb(urls,k){
  const m=$('#modal');S.lb={urls,k};let first=true;
  const draw=()=>{const{urls:u,k:i}=S.lb;m.innerHTML=`<div id="lb" class="fixed inset-0 z-[90] bg-black/85 flex items-center justify-center p-4 ${first?'fi':''}" role="dialog" aria-modal="true" aria-label="Photo viewer"><button type="button" class="lbx lbc" data-lbx aria-label="Close">✕</button>${u.length>1?'<button type="button" class="lbx lbp" data-lbn="-1" aria-label="Previous photo">‹</button><button type="button" class="lbx lbn" data-lbn="1" aria-label="Next photo">›</button>':''}<img src="${esc(u[i])}" class="max-w-full max-h-full rounded-lg select-none" draggable="false" alt="">${u.length>1?`<span class="lbi">${i+1} / ${u.length}</span>`:''}</div>`;first=false};
  S.lbDraw=draw;draw();document.body.style.overflow='hidden';
}
const lbStep=d=>{if(!S.lb||!$('#lb'))return;const n=S.lb.urls.length;S.lb.k=(S.lb.k+d+n)%n;S.lbDraw()};
document.addEventListener('click',ev=>{const t=ev.target;
  if(t.closest('[data-close-modal]')||t.id==='mb'||t.closest('[data-lbx]')||t.id==='lb')return closeModal();
  const n=t.closest('[data-lbn]');if(n)lbStep(+n.dataset.lbn)});
addEventListener('keydown',ev=>{
  if(ev.key==='Escape')closeModal();
  else if($('#lb')&&ev.key==='ArrowLeft')lbStep(-1);else if($('#lb')&&ev.key==='ArrowRight')lbStep(1)});
addEventListener('hashchange',closeModal);
{let sx=null;document.addEventListener('touchstart',ev=>{sx=$('#lb')&&ev.touches.length===1?ev.touches[0].clientX:null},{passive:true});
 document.addEventListener('touchend',ev=>{if(sx==null)return;const dx=ev.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)lbStep(dx<0?1:-1)},{passive:true})}

/* ---- scrolling past the end: next servant/crew, then next menu of the same project ---- */
{
  let last=0,busy=0;
  const atEnd=()=>scrollY+innerHeight>=document.documentElement.scrollHeight-24;
  const nextHash=()=>{const r=route();if(r.page!=='p'||S.edit||S.bgT||!S.site)return null;
    const m=$('#modal');if(m&&m.innerHTML.trim())return null;
    const p=S.site.projects.find(x=>x.id===r.pid);if(!p)return null;const sec=r.sec||'intro';
    if(sec==='characters'||sec==='crew'){const L=p[sec]||[],i=Math.max(0,L.findIndex(x=>x.id===r.iid));if(L[i+1])return`#/p/${p.id}/${sec}/${L[i+1].id}`}
    const L=visSecs(p),i=L.findIndex(s=>s.k===sec);return i>=0&&L[i+1]?`#/p/${p.id}/${L[i+1].k}`:null};
  const go=()=>{if(busy||!atEnd())return;const h=nextHash();if(!h||h===location.hash)return;busy=1;S.viaScroll=1;location.hash=h;setTimeout(()=>busy=0,450)};
  const skip=ev=>ev&&ev.target&&ev.target.closest&&ev.target.closest('#panel,#ftb,#setting,.sheet,#modal,input,textarea,select');
  /* only a fresh gesture counts, so momentum from reaching the bottom never skips ahead */
  addEventListener('wheel',ev=>{const t=Date.now(),fresh=t-last>150;last=t;if(ev.deltaY>0&&fresh&&!skip(ev))go()},{passive:true});
  addEventListener('keydown',ev=>{if(!ev.repeat&&/^(ArrowDown|PageDown|End| )$/.test(ev.key)&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))go()});
  let ty=null;addEventListener('touchstart',ev=>{ty=ev.touches.length===1&&atEnd()&&!skip(ev)?ev.touches[0].clientY:null},{passive:true});
  addEventListener('touchmove',ev=>{if(ty!=null&&ty-ev.touches[0].clientY>40){ty=null;go()}},{passive:true});
}
