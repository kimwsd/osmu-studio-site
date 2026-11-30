(() => {
'use strict';
const page=Number(document.body.dataset.referencePage);
const root=document.body.dataset.root;
const editing=new URLSearchParams(location.search).has('edit');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const main=document.getElementById('main');
const all=(s,el=document)=>Array.from(el.querySelectorAll(s));
const named=(name,el=document)=>all('[data-framer-name]',el).filter(e=>e.dataset.framerName===name);
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const visible=e=>e.getBoundingClientRect().width>0;
if(page===0&&window.parent!==window){
 // The comparison pane is scaled. Match the viewport used for its reference capture.
 const hero=main.querySelector('[data-framer-name="hero"]');
 if(hero){
  const fitHero=()=>{hero.style.height=(innerWidth>=1800?914:innerWidth<=390?844:900)+'px'};
  fitHero();window.addEventListener('resize',fitHero);
 }
}
function action(el,cb){
 if(el.tagName!=='BUTTON'&&el.tagName!=='A'){el.setAttribute('role','button');el.tabIndex=0;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}}
 el.onclick=cb;
}
function pop(text){
 const dialog=node('dialog',null,'ref-pop');dialog.append(node('p',text));
 const ok=node('button','닫기');ok.onclick=()=>dialog.close();dialog.append(ok);document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal();
}
// Play the original entry distance once as the content reaches the viewport.
const observe=new IntersectionObserver(entries=>{for(const ent of entries){if(!ent.isIntersecting)continue;const e=ent.target;
 if(!reduced.matches&&!editing)e.classList.add('ref-enter');observe.unobserve(e)}},{threshold:0.04});
function observeEntries(scope){
 all('p[style*="mask-image"]',scope).filter(el=>el.style.maskImage.includes('linear-gradient')).forEach(el=>{
  el.dataset.reveal='';el.classList.add('ref-wipe');el.style.maskImage='none';el.style.webkitMaskImage='none';
 });
 all('[data-reveal]',scope).forEach(el=>{el.style.setProperty('--ref-from',el.dataset.from||'translateY(24px)');
  if(el.tagName==='SPAN')el.style.animationDelay=(Math.min(8,Array.from(el.parentElement.children).indexOf(el))*55)+'ms';observe.observe(el)});
}
observeEntries(main);
// The four service heroes open their image mask as its midpoint passes the viewport.
const heroMasks=all('[data-framer-name="main_img"] img').filter(img=>
 img.matches('[data-osmu-original$="-wide"]') || img.parentElement.style.width.includes('800px')
).map(img=>img.parentElement);
function sizeHero(){
 for(const mask of heroMasks){
  const bounds=mask.parentElement.getBoundingClientRect();
  if(!bounds.height)continue;
  if(mask.firstElementChild?.matches('img[data-osmu-original$="-wide"]')){
   // Open the branded banner while its illustration is still in view.
   const distance=Math.max(1,Math.min(bounds.height*.52,innerHeight*.48));
   const remaining=reduced.matches?0:1-Math.max(0,Math.min(1,(60-bounds.top)/distance));
   const visibleWidth=Math.min(bounds.width,document.documentElement.clientWidth);
   const overflowInset=(bounds.width-visibleWidth)/2;
   const side=overflowInset+Math.min(145,visibleWidth*.04)*remaining;
   const top=Math.min(78,bounds.height*.095)*remaining;
   const radius=Math.min(56,bounds.width*.04)*remaining;
   mask.style.inset=top+'px '+side+'px '+(top*.55)+'px';
   mask.style.width='auto';mask.style.height='auto';mask.style.borderRadius=radius+'px';
   mask.parentElement.parentElement.style.borderRadius=radius+'px';
   continue;
  }
  const viewport=parent===window?innerHeight:innerWidth>1800?916:900;
  const ratio=Math.max(0,Math.min(1,(bounds.top+bounds.height/2+50)/viewport));
  const inset=reduced.matches?0:ratio;
  mask.style.inset=(240*inset)+'px '+(400*inset)+'px '+(48*inset)+'px';
  mask.style.width='auto';mask.style.height='auto';mask.parentElement.parentElement.style.borderRadius=(120*inset)+'px';
 }
}
if(heroMasks.length){let pending=false;const refresh=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;sizeHero()})};window.addEventListener('scroll',refresh,{passive:true});window.addEventListener('resize',refresh);window.addEventListener('load',refresh,{once:true});window.addEventListener('pageshow',refresh);reduced.addEventListener('change',refresh);sizeHero()}
const videos=new Set();
const inFrame=new WeakSet();
const videoObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){if(isIntersecting)inFrame.add(target);else inFrame.delete(target)}
 videoPolicy();
});
function watchVideo(v){if(videos.has(v))return;videos.add(v);v.autoplay=false;v.pause();videoObserver.observe(v)}
all('video').forEach(watchVideo);
function videoPolicy(){for(const v of videos){v.muted=true;if(!v.isConnected){videoObserver.unobserve(v);videos.delete(v);continue}if(reduced.matches||document.hidden||!inFrame.has(v))v.pause();else v.play().catch(()=>{})}}
reduced.addEventListener('change',videoPolicy);document.addEventListener('visibilitychange',videoPolicy);window.addEventListener('resize',videoPolicy);videoPolicy();
const edits=Object.assign(Object.create(null),window.referenceEdits||{});
const slotSelector='[data-text-key],[data-image-key],[data-vector-key]';
const slotOf=e=>e.dataset.textKey||e.dataset.imageKey||e.dataset.vectorKey;
const initial=new Map();
function remember(scope){
 for(const el of all(slotSelector,scope)){
  const id=slotOf(el);if(!initial.has(id))initial.set(id,el.dataset.textKey?el.innerText||el.textContent:el.getAttribute('src')||el.getAttribute('aria-label')||'아이콘');
 }
}
function applyEdits(scope){
 for(const el of all(slotSelector,scope)){
  const id=slotOf(el),entry=edits[id];if(!entry)continue;
  if(el.dataset.textKey){const text=el.querySelector('[data-osmu-edit-run]')||el;text.textContent=entry.value;text.style.whiteSpace='pre-line';continue}
  const src=entry.value;if(!src)continue;
  const video=/^(data:video\/)|\.(mp4|webm|mov)(?:[?#]|$)/i.test(src);
  let media=el;
  if(el.tagName.toLowerCase()!==(video?'video':'img')){
   media=node(video?'video':'img');media.setAttribute('style',el.getAttribute('style')||'width:100%;height:100%');
   media.className=el.getAttribute('class')||'';media.setAttribute(el.dataset.vectorKey?'data-vector-key':'data-image-key',id);el.replaceWith(media);
  }
  const changed=media.getAttribute('src')!==src;if(changed)media.src=src;
  if(video){media.playsInline=true;media.loop=true;media.muted=true;watchVideo(media)}
  else media.alt=entry.alt||'';
 }
}
remember(main);applyEdits(main);
const panelLoads=new WeakMap();
const requestedPanel=new WeakMap();
function loadPanel(template){
 if(!panelLoads.has(template)){
  const task=fetch(template.dataset.panelUrl).then(async response=>{
   if(!response.ok)throw new Error('Panel unavailable');
   template.innerHTML=await response.text();
   if(!template.content.firstElementChild)throw new Error('Empty panel');
  }).finally(()=>panelLoads.delete(template));
  panelLoads.set(template,task);
 }
 return panelLoads.get(template);
}
async function showState(old,index,focus){
 const kind=old.dataset.refPart;const template=document.querySelector('template[data-part-template="'+kind+'-'+index+'"]');
 requestedPanel.set(old,index);
 if(!template||String(index)===old.dataset.state)return;
 if(!template.content.firstElementChild && template.dataset.panelUrl){
  old.setAttribute('aria-busy','true');
  try{await loadPanel(template)}catch{
   if(requestedPanel.get(old)===index){
    let status=old.querySelector('[data-load-status]');
    if(!status){status=document.createElement('p');status.dataset.loadStatus='';status.setAttribute('role','status');old.append(status)}
    status.textContent='화면을 불러오지 못했습니다. 항목을 다시 선택해 주세요.';
   }
   return;
  }finally{old.removeAttribute('aria-busy')}
  if(!old.isConnected||requestedPanel.get(old)!==index)return;
 }
 const next=template.content.firstElementChild.cloneNode(true);next.dataset.refPart=kind;next.dataset.state=index;
 old.replaceWith(next);remember(next);applyEdits(next);observeEntries(next);bindPart(next);
 if(!reduced.matches)next.classList.add('ref-change');
 if(focus)next.querySelector('[data-ref-tab="'+index+'"]')?.focus({preventScroll:true});
}
function bindPart(part){
 const type=part.dataset.refPart.split('-')[0];let tabs=[];
 if(type==='example'){
  const toggle=named('Frame 5448',part)[0];if(toggle)action(toggle,e=>{e.preventDefault();showState(part,1-Number(part.dataset.state||0),false)});
  return;
 }
 if(type==='choice')tabs=all('[aria-label="pain_btn"]',part);
 if(type==='dashboard')tabs=['Frame 130','Frame 131'].map(n=>named(n,part)[0]);
 if(type==='orbit')tabs=['growth','Insight','Media','Optimization'].map(n=>named(n,part).find(e=>e.tagName!=='A'&&!e.querySelector('[data-framer-name="Shimmer"]')));
 tabs.forEach((el,index)=>{if(!el)return;el.dataset.refTab=index;el.setAttribute('aria-pressed',String(Number(part.dataset.state||0)===index));
  action(el,e=>{e.preventDefault();showState(part,index,e.detail===0)});
  if(type==='orbit'&&part.dataset.refPart.endsWith('1440'))el.onpointerenter=e=>{if(e.pointerType==='mouse'&&!editing)showState(part,index,false)};
 });
}
all('[data-ref-part]').forEach(bindPart);
for(const section of all('fieldset.framer--slideshow-controls').map(f=>f.parentElement)){
 const track=section.querySelector('ul');if(!track)continue;
 section.style.opacity=1;track.classList.add('ref-track');
 const cards=[],seen=new Set();
 for(const li of Array.from(track.children)){
  const target=li.querySelector('a');const id=target?.dataset.osmuCard||target?.getAttribute('href')||li.textContent;
  if(seen.has(id))li.remove();else{seen.add(id);cards.push(li)}
 }
 if(cards.length<2)continue;
 const dots=all('button[aria-label^="Scroll to page"]',section);let current=0,down,auto,slideMotion,inView=false;
 function show(index,move){
  current=(index+cards.length)%cards.length;
  for(let i=0;i<cards.length;i++)track.append(cards[(current+i)%cards.length]);
  dots.forEach((btn,i)=>{btn.setAttribute('aria-pressed',String(i===current));const dot=btn.firstElementChild||btn;dot.style.opacity=i===current?'1':'.45'});
  slideMotion?.cancel();
  if(move&&!reduced.matches)slideMotion=track.animate([{opacity:.75,transform:'translateX(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'});
 }
 for(const btn of all('button',section)){
  const label=btn.getAttribute('aria-label')||'';
  if(label==='Previous'||label==='Next')btn.onclick=()=>show(current+(label==='Next'?1:-1),true);
  else if(dots.includes(btn))btn.onclick=()=>show(dots.indexOf(btn),true);
 }
 section.addEventListener('touchstart',e=>down=e.touches[0].clientX,{passive:true});
 section.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-down;if(Math.abs(dx)>45)show(current+(dx<0?1:-1),true)},{passive:true});
 function autoplay(){clearInterval(auto);if(reduced.matches)slideMotion?.cancel();if(inView&&!editing&&!reduced.matches&&!document.hidden&&!section.matches(':hover,:focus-within'))auto=setInterval(()=>show(current+1,true),6500)}
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;autoplay()}).observe(section);
 section.onmouseenter=()=>clearInterval(auto);section.onmouseleave=autoplay;section.onfocusin=()=>clearInterval(auto);section.onfocusout=()=>queueMicrotask(autoplay);reduced.addEventListener('change',autoplay);document.addEventListener('visibilitychange',autoplay);
 show(0,false);autoplay();
}
for(const track of all('ul').filter(e=>e.firstElementChild?.classList.contains('ticker-item'))){
 const originals=Array.from(track.children);if(!originals.length)continue;
 track.classList.add('ref-track');
 const dup=originals.map(el=>{const c=el.cloneNode(true);c.setAttribute('aria-hidden','true');all('a,button',c).forEach(a=>a.tabIndex=-1);return c});track.append(...dup);
 function motion(){const d=dup[0].offsetLeft-originals[0].offsetLeft;if(d<=0)return;track.style.setProperty('--ref-distance',-d+'px');track.style.setProperty('--ref-period',Math.max(12,d/44)+'s');track.classList.add('ref-marquee')}
 let tickerVisible=false;
 const pauseTicker=()=>track.toggleAttribute('data-motion-paused',!tickerVisible||document.hidden||reduced.matches);
 new IntersectionObserver(([entry])=>{tickerVisible=entry.isIntersecting;pauseTicker()}).observe(track.parentElement);
 reduced.addEventListener('change',pauseTicker);document.addEventListener('visibilitychange',pauseTicker);pauseTicker();
 new ResizeObserver(motion).observe(track);document.fonts.ready.then(motion);
}
for(const group of all('.journal-1440,.journal-390')){
 const card=group.querySelector('a[data-page-link]');if(!card)continue;
 const list=card.parentElement,head=group.querySelector('[data-framer-name="전체"]').firstElementChild;
 const filters=all('p',head).filter(e=>['전체','그로스','인사이트','미디어','NEWS'].includes(e.textContent.trim())).map(p=>p.parentElement.parentElement);list.classList.add('ref-list');
 const cards=all('a[data-page-link]',list);for(const child of Array.from(list.children))if(!cards.includes(child)&&!child.querySelector('a'))child.remove();
 const choose=(choice)=>{const label=filters[choice].textContent.trim();
  filters.forEach((el,i)=>{el.setAttribute('aria-pressed',String(i===choice));if(i&&i===choice)el.dataset.selectedLabel='';else delete el.dataset.selectedLabel;const arrow=el.querySelector('svg');if(arrow)arrow.style.visibility=i===choice?'visible':'hidden'});
  cards.forEach(el=>{const category=el.querySelector('p')?.textContent.trim();el.hidden=choice!==0&&category!==label});
 };
 filters.forEach((el,i)=>{el.classList.add('ref-filter');action(el,()=>choose(i))});choose(0);
}
for(const a of named('Top_button')){a.setAttribute('aria-label','맨 위로');a.onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})}}
if(parent!==window){
 const origin=location.protocol==='file:'?'*':location.origin;let skip;
 window.addEventListener('message',e=>{if(e.source!==parent||e.data?.kind!=='studio-board'||!Number.isFinite(e.data.position))return;
  skip=Math.round(Math.max(0,document.documentElement.scrollHeight-innerHeight)*Math.min(1,Math.max(0,e.data.position)));window.scrollTo({top:skip,behavior:'instant'})});
 window.addEventListener('scroll',()=>{if(skip!=null&&Math.abs(scrollY-skip)<2){skip=null;return}skip=null;parent.postMessage({kind:'studio-preview',page,position:scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)},origin)},{passive:true});
 parent.postMessage({kind:'studio-preview',page,ready:true},origin);
}
document.documentElement.dataset.previewReady='true';
})();
