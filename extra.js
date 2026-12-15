/* floating settings, themes, page effects */
(()=>{
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const box=document.createElement('div');box.id='setting';
box.innerHTML=`<button type="button" id="setFab" aria-label="Settings (drag to move)">⚙</button><div id="setBody"><div class="setHead"><b>Settings</b><button type="button" id="setMin" aria-label="Minimize">—</button></div><div class="seg"><button type="button" data-skin="default">Default</button><button type="button" data-skin="glass">Glass</button></div><label class="blurRow">Content blur<input id="gbl" type="range" min="0" max="30"></label><div id="setSlot"></div></div>`;
document.body.append(box);
const q=s=>box.querySelector(s);
const eff=()=>admin()&&store('fgo-skin')==='glass'?'glass':'default';
const applyTheme=()=>{document.documentElement.dataset.theme=eff();box.querySelectorAll('[data-skin]').forEach(b=>b.classList.toggle('on',b.dataset.skin===eff()))};
const skin=v=>{store('fgo-skin',v);applyTheme()};
applyTheme();
let pos=null;try{pos=JSON.parse(store('fgo-setpos'))}catch{}
const place=()=>{if(!pos)return;const w=box.offsetWidth,h=box.offsetHeight;
  box.style.right=Math.max(8,Math.min(innerWidth-w-8,pos.r))+'px';box.style.bottom=Math.max(8,Math.min(innerHeight-h-8,pos.b))+'px'};
const open=o=>{box.classList.toggle('open',o);place()};
let moved=false;
box.addEventListener('pointerdown',ev=>{if(!ev.target.closest('#setFab,.setHead')||ev.target.closest('#setMin'))return;
  const R=box.getBoundingClientRect(),x=ev.clientX,y=ev.clientY,r=innerWidth-R.right,b=innerHeight-R.bottom;moved=false;
  const mv=m=>{const dx=m.clientX-x,dy=m.clientY-y;if(!moved&&Math.hypot(dx,dy)<6)return;moved=true;pos={r:r-dx,b:b-dy};place()};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(moved)store('fgo-setpos',JSON.stringify(pos))};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
q('#setFab').onclick=()=>{if(!moved)open(true);moved=false};
const blur=v=>{document.documentElement.style.setProperty('--gb',v+'px');document.documentElement.style.setProperty('--ga',(.06+v*.012).toFixed(3));store('fgo-blur',v)};
const sv=store('fgo-blur');q('#gbl').value=sv??10;blur(+q('#gbl').value);
q('#gbl').oninput=ev=>blur(+ev.target.value);
q('#setMin').onclick=()=>open(false);
box.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>skin(b.dataset.skin));
addEventListener('resize',place);

/* effects */
const cv=document.createElement('canvas');cv.id='fxcv';document.body.append(cv);
const RM=matchMedia('(prefers-reduced-motion: reduce)'),cx=cv.getContext('2d'),DEF={sakura:false,light:false,color:'#ffd76a',n:30};
const cfg=()=>({...DEF,...(S.site&&(pageH()?.fxp||(pageH()&&S.site.fxp)))});
let P=[],raf=0,key='';
const mk=(k,any)=>({k,x:Math.random()*innerWidth,y:any?Math.random()*innerHeight:(k==='s'?-20:innerHeight+20),s:k==='s'?4+Math.random()*4:1.5+Math.random()*2.5,v:(.4+Math.random()*.9)*(k==='s'?.4:1),a:Math.random()*7});
function tick(){const c=cfg();cx.clearRect(0,0,innerWidth,innerHeight);
  P.forEach((p,i)=>{p.a+=.02;p.x+=Math.sin(p.a)*.6;p.y+=p.k==='s'?p.v:-p.v;
    if(p.y>innerHeight+30||p.y<-30)P[i]=p=mk(p.k);
    cx.save();cx.translate(p.x,p.y);
    if(p.k==='s'){cx.rotate(p.a);cx.scale(1,.6+Math.abs(Math.sin(p.a))*.4);cx.fillStyle='rgba(255,158,196,.35)';const s=p.s;
      cx.beginPath();cx.moveTo(0,s);cx.bezierCurveTo(-s*1.3,0,-s*.7,-s*1.2,-s*.2,-s*.8);cx.lineTo(0,-s*.55);cx.lineTo(s*.2,-s*.8);cx.bezierCurveTo(s*.7,-s*1.2,s*1.3,0,0,s);cx.fill()}
    else{cx.globalAlpha=.55+Math.sin(p.a*3)*.35;cx.shadowColor=cx.fillStyle=c.color;cx.shadowBlur=p.s*5;cx.beginPath();cx.arc(0,0,p.s,0,7);cx.fill()}
    cx.restore()});
  raf=requestAnimationFrame(tick)}
function sync(){const c=cfg(),k=[c.sakura,c.light,c.n,RM.matches].join();if(k===key)return;key=k;
  cancelAnimationFrame(raf);P=[];if(!RM.matches)for(const [on,t] of [[c.sakura,'s'],[c.light,'l']])if(on)for(let i=0,n=t==='s'?Math.max(4,Math.round(c.n*.3)):c.n;i<n;i++)P.push(mk(t,true));
  if(P.length)tick();else cx.clearRect(0,0,innerWidth,innerHeight)}
const size=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)};
size();addEventListener('resize',size);RM.addEventListener?.('change',()=>sync());

window.openFx=()=>{const h=pageH();if(!h)return;const c=cfg(),m=$('#modal');
  const ck=(k,l)=>`<label class="fxrow">${l}<input type="checkbox" data-f="${k}" ${c[k]?'checked':''}></label>`;
  m.innerHTML=`<div class="sheetbg" style="background:transparent"><div class="sheet fxsheet fi"><div class="flex justify-between items-center"><b>Page effects</b><button class="btn g" data-x>✕</button></div>${ck('sakura','Falling sakura')}${ck('light','Rising light')}<label class="fxrow">Light color<input type="color" data-f="color" value="${c.color}"></label><label class="fxrow">Amount<input type="range" data-f="n" min="8" max="70" value="${c.n}"></label><div class="flex gap-2"><button class="btn g" data-all>Apply to all</button><button class="btn" data-ok>Save</button></div></div></div>`;
  m.oninput=ev=>{const t=ev.target,k=t.dataset.f;if(!k)return;h.fxp={...cfg(),[k]:t.type==='checkbox'?t.checked:k==='n'?+t.value:t.value};sync()};
  const close=()=>{m.innerHTML='';m.onclick=m.oninput=null};
  m.onclick=ev=>{const t=ev.target;
    if(t.closest('[data-all]')){S.site.fxp=cfg();const s=S.site;[s.home,...s.projects.flatMap(p=>[p.intro,...p.characters,...p.crew])].forEach(o=>o&&delete o.fxp);sync();toast('Applied to all pages. Tap Save')}
    else if(t.closest('[data-ok]')){save();close()}
    else if(t.closest('[data-x]')||t.classList.contains('sheetbg'))close()}};

window.afterRender=()=>{const s=q('#setSlot'),a=$('#abar'),ad=admin();s.innerHTML='';if(a&&ad)s.append(a);box.style.display=ad?'':'none';if(!ad)box.classList.remove('open');applyTheme();sync();place()};
})();

/* crop, movable edit menus, glass gradient, text colors */
(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
window.openCrop=e=>{const m=$('#modal');let c={l:0,t:0,r:0,b:0,...e.cr};
  m.innerHTML=`<div class="sheetbg"><div class="sheet" style="text-align:center"><b>Crop photo</b><div><div id="crw"><img id="cri" src="${esc(e.src)}" draggable="false"><div id="crb"><i data-h="lt"></i><i data-h="rt"></i><i data-h="lb"></i><i data-h="rb"></i></div></div></div><div class="flex gap-2" style="justify-content:center"><button class="btn g" data-c="x">Cancel</button><button class="btn g" data-c="r">Reset</button><button class="btn" data-c="ok">Apply</button></div></div></div>`;
  const b=$('#crb'),img=$('#cri'),draw=()=>Object.assign(b.style,{left:c.l*100+'%',top:c.t*100+'%',right:c.r*100+'%',bottom:c.b*100+'%'});draw();
  b.onpointerdown=ev=>{ev.preventDefault();b.setPointerCapture(ev.pointerId);const h=ev.target.dataset.h,s={...c},R=img.getBoundingClientRect(),x=ev.clientX,y=ev.clientY,cl=(v,a,z)=>Math.max(a,Math.min(z,v));
    b.onpointermove=q=>{let dx=(q.clientX-x)/R.width,dy=(q.clientY-y)/R.height;
      if(!h){dx=cl(dx,-s.l,s.r);dy=cl(dy,-s.t,s.b);c={l:s.l+dx,r:s.r-dx,t:s.t+dy,b:s.b-dy}}
      else{if(h[0]==='l')c.l=cl(s.l+dx,0,.9-s.r);else c.r=cl(s.r-dx,0,.9-s.l);if(h[1]==='t')c.t=cl(s.t+dy,0,.9-s.b);else c.b=cl(s.b-dy,0,.9-s.t)}draw()};
    b.onpointerup=()=>b.onpointermove=null};
  m.onclick=ev=>{const a=ev.target.dataset.c;if(!a)return;if(a==='r'){c={l:0,t:0,r:0,b:0};return draw()}
    if(a==='ok'&&img.naturalWidth){if(c.l+c.r+c.t+c.b>.001){e.cr=c;e.nr=img.naturalWidth/img.naturalHeight}else delete e.cr;refresh()}m.innerHTML='';m.onclick=null}};

/* drag + minimize for edit menus */
['#ftb','#panel'].forEach(sel=>{const el=$(sel),key='fgo'+sel.slice(1);
  const move=p=>{const x=Math.max(4,Math.min(innerWidth-120,p.x)),y=Math.max(4,Math.min(innerHeight-48,p.y));el.style.setProperty('--fx',x+'px');el.style.setProperty('--fy',y+'px');el.dataset.moved=1};
  const p0=get(key);if(p0)move(p0);if(get(key+'m'))el.dataset.min=1;
  const add=()=>{if(!el.firstElementChild||el.querySelector(':scope>.fhead'))return;
    el.insertAdjacentHTML('afterbegin',`<div class="fhead"><span>⠿ Edit menu</span><button type="button" aria-label="Minimize or expand">${el.dataset.min?'▢':'—'}</button></div>`);
    const h=el.firstElementChild,btn=h.querySelector('button');
    btn.onclick=ev=>{ev.stopPropagation();const n=!el.dataset.min;n?el.dataset.min=1:delete el.dataset.min;btn.textContent=n?'▢':'—';set(key+'m',n)};
    h.onpointerdown=ev=>{if(ev.target===btn)return;ev.preventDefault();const R=el.getBoundingClientRect(),dx=ev.clientX-R.left,dy=ev.clientY-R.top;let p;
      const mv=q=>{p={x:q.clientX-dx,y:q.clientY-dy};move(p)},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);if(p)set(key,p)};
      addEventListener('pointermove',mv);addEventListener('pointerup',up)}};
  new MutationObserver(add).observe(el,{childList:true});add()});

/* glass gradient colors */
const root=document.documentElement,POS=['15% 20%','85% 75%','80% 10%','15% 85%'];
let G=get('fgo-grad',['#1da1f2','#ff82be']);
const wrap=document.createElement('div');wrap.className='blurRow';$('#setSlot').before(wrap);
const paint=()=>{root.style.setProperty('--gg',G.length?G.map((c,i)=>`radial-gradient(circle at ${POS[i]},${c}55,transparent 45%)`).join(','):'none');set('fgo-grad',G)};
const ui=()=>{wrap.innerHTML=`Gradient<div class="grow">${G.map((c,i)=>`<span><input type="color" value="${c}" data-i="${i}"><button type="button" data-del="${i}" aria-label="Remove color">×</button></span>`).join('')}${G.length<4?'<button type="button" data-add aria-label="Add color">＋</button>':''}</div>`;paint()};
wrap.oninput=ev=>{G[+ev.target.dataset.i]=ev.target.value;paint()};
wrap.onclick=ev=>{const t=ev.target;if(t.dataset.del)G.splice(+t.dataset.del,1);else if('add'in t.dataset)G.push('#8b5cf6');else return;ui()};ui();

/* text colors (Page Setup) */
const K={menu:'Menu text',title:'Titles',body:'Body text'},DC={menu:'#3b7bb0',title:'#0050c8',body:'#12324d'};
const applyTc=()=>{const t=S.site?.tc||{};for(const k in K){root.toggleAttribute('data-tc-'+k,!!t[k]);if(t[k])root.style.setProperty('--tc-'+k,t[k])}};
document.addEventListener('input',ev=>{if(ev.target.dataset.set?.startsWith('tc.'))applyTc()});
const after=window.afterRender;
window.afterRender=()=>{after();S.site.tc??={};applyTc();
  const save=$('main [data-act=save]')?.parentElement;if(route().page!=='setup'||!save)return;
  save.insertAdjacentHTML('beforebegin',`<section class="space-y-3"><h2 class="sh">Text colors</h2>${Object.entries(K).map(([k,l])=>`<label class="fxrow">${l}<input type="color" data-set="tc.${k}" value="${S.site.tc[k]||DC[k]}"></label>`).join('')}<label class="fxrow">All page text<input type="color" id="allc" value="#1da1f2"></label><div class="flex gap-2"><button type="button" class="btn g" id="allb">Apply to all pages</button><button type="button" class="btn g" id="tcr">Reset</button></div></section>`);
  $('#tcr').onclick=()=>{S.site.tc={};render(false);toast('Reset. Tap Save all')};
  $('#allb').onclick=()=>{if(!confirm('Recolor all page text?'))return;const c=$('#allc').value,s=S.site;
    [s.home,...s.projects.flatMap(p=>[p.intro,...p.characters,...p.crew])].forEach(o=>o?.elements.forEach(e=>{if(e.type==='text'){e.color=c;e.grad=false}}));toast('Applied. Tap Save all')}};
})();

/* reveal a page once its images are ready: no late images, no layout jumps */
(()=>{const prev=window.afterRender;
window.afterRender=()=>{prev();const m=document.querySelector('main');if(!m)return;
  const L=[...m.querySelectorAll('img')].filter(i=>!i.complete);if(!L.length)return;
  m.classList.add('wait');
  const done=()=>{m.classList.remove('wait');fitStage();fitMobile()};
  Promise.race([Promise.all(L.map(i=>new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true})}))),new Promise(r=>setTimeout(r,1200))]).then(done)}})();

/* mobile preview: tampilan situs di layar HP (iframe 390x844, media query mobile aktif) */
(()=>{
const close=()=>{const w=document.getElementById('mpv');if(!w)return;w.remove();removeEventListener('hashchange',sync);removeEventListener('keydown',esc);removeEventListener('resize',fit)};
const esc=ev=>{if(ev.key==='Escape')close()};
const fit=()=>{const w=document.getElementById('mpv');if(!w)return;w.style.setProperty('--s',Math.min(1,(innerHeight-84)/864,(innerWidth-24)/410).toFixed(3))};
const sync=()=>{try{document.querySelector('#mpv iframe').contentWindow.location.hash=location.hash}catch{}};
window.openMobilePreview=()=>{
  close();
  const base=location.href.split('#')[0].split('?')[0],w=document.createElement('div');w.id='mpv';
  w.innerHTML=`<div class="mpvbar"><b>Mobile Preview</b><span>390 × 844</span><button type="button" data-mp="reload" aria-label="Reload preview" title="Reload">↻</button><button type="button" data-mp="close" aria-label="Close" title="Close">✕</button></div><div class="mpvstage" data-mp="bg"><div class="mpvph"><div class="mpvin"><iframe title="Mobile preview" src="${base}?preview=1${location.hash}"></iframe></div></div></div>`;
  w.onclick=ev=>{const t=ev.target.closest('[data-mp]');if(!t)return;
    if(t.dataset.mp==='close'||(t.dataset.mp==='bg'&&ev.target===t))close();
    else if(t.dataset.mp==='reload'){const f=w.querySelector('iframe');f.src=f.src}};
  document.body.append(w);fit();
  addEventListener('hashchange',sync);addEventListener('keydown',esc);addEventListener('resize',fit)};
})();
