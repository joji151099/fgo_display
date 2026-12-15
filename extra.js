/* floating settings, themes, page effects */
(()=>{
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const box=document.createElement('div');box.id='setting';
box.innerHTML=`<button type="button" id="setFab" aria-label="Settings (drag to move)">⚙</button><div id="setBody"><div class="setHead"><b>Settings</b><button type="button" id="setMin" aria-label="Minimize">—</button></div><div class="seg"><button type="button" data-skin="default">Default</button><button type="button" data-skin="glass">Glass</button></div><label class="blurRow">Content blur<input id="gbl" type="range" min="0" max="30"></label><div id="setSlot"></div></div>`;
document.body.append(box);
const q=s=>box.querySelector(s);
const skin=v=>{document.documentElement.dataset.theme=v;store('fgo-skin',v);box.querySelectorAll('[data-skin]').forEach(b=>b.classList.toggle('on',b.dataset.skin===v))};
skin(store('fgo-skin')==='glass'?'glass':'default');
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
const cx=cv.getContext('2d'),DEF={sakura:false,light:false,color:'#ffd76a',n:30};
const cfg=()=>({...DEF,...(S.site&&(pageH()?.fxp||(pageH()&&S.site.fxp)))});
let P=[],raf=0,key='';
const mk=(k,any)=>({k,x:Math.random()*innerWidth,y:any?Math.random()*innerHeight:(k==='s'?-20:innerHeight+20),s:k==='s'?5+Math.random()*6:1.5+Math.random()*2.5,v:.4+Math.random()*.9,a:Math.random()*7});
function tick(){const c=cfg();cx.clearRect(0,0,innerWidth,innerHeight);
  P.forEach((p,i)=>{p.a+=.02;p.x+=Math.sin(p.a)*.6;p.y+=p.k==='s'?p.v:-p.v;
    if(p.y>innerHeight+30||p.y<-30)P[i]=p=mk(p.k);
    cx.save();cx.translate(p.x,p.y);
    if(p.k==='s'){cx.rotate(p.a);cx.scale(1,.6+Math.abs(Math.sin(p.a))*.4);cx.fillStyle='rgba(255,158,196,.85)';const s=p.s;
      cx.beginPath();cx.moveTo(0,s);cx.bezierCurveTo(-s*1.3,0,-s*.7,-s*1.2,-s*.2,-s*.8);cx.lineTo(0,-s*.55);cx.lineTo(s*.2,-s*.8);cx.bezierCurveTo(s*.7,-s*1.2,s*1.3,0,0,s);cx.fill()}
    else{cx.globalAlpha=.55+Math.sin(p.a*3)*.35;cx.shadowColor=cx.fillStyle=c.color;cx.shadowBlur=p.s*5;cx.beginPath();cx.arc(0,0,p.s,0,7);cx.fill()}
    cx.restore()});
  raf=requestAnimationFrame(tick)}
function sync(){const c=cfg(),k=[c.sakura,c.light,c.n].join();if(k===key)return;key=k;
  cancelAnimationFrame(raf);P=[];for(const [on,t] of [[c.sakura,'s'],[c.light,'l']])if(on)for(let i=0;i<c.n;i++)P.push(mk(t,true));
  if(P.length)tick();else cx.clearRect(0,0,innerWidth,innerHeight)}
const size=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)};
size();addEventListener('resize',size);

window.openFx=()=>{const h=pageH();if(!h)return;const c=cfg(),m=$('#modal');
  const ck=(k,l)=>`<label class="fxrow">${l}<input type="checkbox" data-f="${k}" ${c[k]?'checked':''}></label>`;
  m.innerHTML=`<div class="sheetbg" style="background:transparent"><div class="sheet fxsheet fi"><div class="flex justify-between items-center"><b>Page effects</b><button class="btn g" data-x>✕</button></div>${ck('sakura','Falling sakura')}${ck('light','Rising light')}<label class="fxrow">Light color<input type="color" data-f="color" value="${c.color}"></label><label class="fxrow">Amount<input type="range" data-f="n" min="8" max="70" value="${c.n}"></label><div class="flex gap-2"><button class="btn g" data-all>Apply to all</button><button class="btn" data-ok>Save</button></div></div></div>`;
  m.oninput=ev=>{const t=ev.target,k=t.dataset.f;if(!k)return;h.fxp={...cfg(),[k]:t.type==='checkbox'?t.checked:k==='n'?+t.value:t.value};sync()};
  const close=()=>{m.innerHTML='';m.onclick=m.oninput=null};
  m.onclick=ev=>{const t=ev.target;
    if(t.closest('[data-all]')){S.site.fxp=cfg();const s=S.site;[s.home,...s.projects.flatMap(p=>[p.intro,...p.characters,...p.crew])].forEach(o=>o&&delete o.fxp);sync();toast('Applied to all pages. Tap Save')}
    else if(t.closest('[data-ok]')){save();close()}
    else if(t.closest('[data-x]')||t.classList.contains('sheetbg'))close()}};

window.afterRender=()=>{const s=q('#setSlot'),a=$('#abar');s.innerHTML='';if(a)s.append(a);sync();place()};
})();
