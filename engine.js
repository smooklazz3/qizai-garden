'use strict';
const app=document.getElementById('app'),world=document.getElementById('world'),tools=document.getElementById('tools'),
      overlay=document.getElementById('overlay'),subEl=document.getElementById('subtitle'),notice=document.getElementById('notice');
const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const make=(tag,cl='',parent=null)=>{const el=document.createElement(tag);if(cl)el.className=cl;if(parent)parent.append(el);return el};
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b);
const put=(el,x,y,w,h)=>{Object.assign(el.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});return el};
const safe=(s)=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const svg=(inside,view='0 0 32 32')=>'<svg aria-hidden="true" viewBox="'+view+'" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+inside+'</svg>';
const icons={
 home:'<path fill="currentColor" stroke-width="1.7" d="M3 15 14 5q2-2 4 0l11 10q1 2-2 2h-2v9q0 2-2 2h-5v-8h-4v8H9q-2 0-2-2v-9H5q-3 0-2-2Z"/>',
 sound:'<path d="M4 12h5l6-5v18l-6-5H4Z" fill="currentColor"/><path d="M20 11q5 5 0 10M24 6q10 10 0 20"/>',
 mute:'<path d="M4 12h5l6-5v18l-6-5H4Z" fill="currentColor"/><path d="m21 13 7 7m0-7-7 7"/>',
 lock:'<rect x="6" y="13" width="20" height="15" rx="4" fill="currentColor" stroke-width="1"/><path d="M10 14V9a6 6 0 0 1 12 0v5" stroke-width="3.5"/><path stroke="#fff7de" d="M16 19v3"/>',
 pause:'<g fill="currentColor" stroke-width="1"><rect x="7.5" y="6" width="6" height="20" rx="2.5"/><rect x="18.5" y="6" width="6" height="20" rx="2.5"/></g>',
 play:'<path d="M10 6q0-2 2-1l15 10q1.5 1 0 2L12 27q-2 1-2-1Z" fill="currentColor" stroke-width="1"/>',
 replay:'<path d="M7 12a10.5 10.5 0 1 1-.2 8M5 6v7h7"/>',
 close:'<path d="m8 8 16 16M24 8 8 24"/>',
 moon:'<path d="M15 4a12 12 0 1 0 13 14A10 10 0 0 1 15 4Z" fill="currentColor" stroke-width="1.5"/><path d="M24 3v8m-4-4h8" stroke-width="2.2"/>',
 check:'<path d="m6 16 7 7L27 9" stroke-width="4"/>',
 flower:'<path d="M11 10a5 5 0 1 1 10 0 5 5 0 1 1 3 9 5 5 0 1 1-8 6 5 5 0 1 1-8-6 5 5 0 1 1 3-9Z" fill="#fff8e5" stroke-width="1.6"/><circle cx="16" cy="16.7" r="4.5" fill="#ffba38" stroke="none"/>',
 pin:'<path d="M6 8q0-2 2-2h16q2 0 2 2v19l-10-6-10 6Z"/>',
 hand:'<path fill="#fff7e8" stroke="#916344" stroke-width="1.6" d="M6 20q-2-4 1-5l5 3V6c0-4 5-4 5 0v7c0-3 4-3 4 0v2c0-2 4-2 4 1 5-2 3 8-1 12H12Z"/>',
 back:'<path d="M5 14h12q9 0 9 10M12 6l-8 8 8 8"/>'
};
const bookImage='<svg class="bookpic" aria-hidden="true" viewBox="0 0 58 46"><g stroke-linejoin="round"><path fill="#873C28" stroke="#873C28" stroke-width="3" d="M3 10Q14 5 29 13Q42 6 55 10V39Q43 35 29 42Q15 35 3 39Z"/><path fill="#E96C3B" stroke="#F58349" stroke-width="2" d="M3 7Q15 4 29 11Q43 4 55 7V36Q42 33 29 40Q15 33 3 36Z"/><path fill="#FFF7DF" stroke="#EBCA8B" stroke-width="1.5" d="M7 4Q19 1 29 9Q40 1 51 4V33Q41 30 29 37Q18 30 7 33Z"/><path stroke="#C19D70" stroke-width="2" d="M29 10V36"/><path stroke="#ACC39C" stroke-width="2.2" fill="none" stroke-linecap="round" d="M12 13q7-1 12 3M12 20q7-1 12 3M12 26q7-1 12 3"/><path fill="#EEAB29" d="m40 10 2.5 5 5 1-3.8 3.5.7 5-4.4-2-4.4 2 .7-5-3.8-3.5 5-1Z"/></g></svg>';
function icon(name){return name==='book'?bookImage:svg(icons[name]||'')}
function imageSrc(name){return readyArt.get(name)?.url||rawPicture(name)}
function rawPicture(name){return 'art/'+name+'.webp'+(name==='title'?'?v=5':'')}
const vertical=matchMedia('(max-aspect-ratio: 1/1)');
const tallScenes=new Set(['hide','pond','swim','shore','seed','pour','dusk','grow','mirror','cloth','room','grass','dew','bedroom','sink','street']);
function sceneName(name){return vertical.matches&&tallScenes.has(name)?'v-'+name:name}
function img(name,cls='',parent){
 const el=make('img',cls,parent);el.draggable=false;el.alt='';el.decoding='async';el.src=imageSrc(name);return el;
}
function button(text,fn,cls='',parent=null,markup=''){
 const b=make('button',cls,parent);b.type='button';b.setAttribute('aria-label',text);
 if(markup)b.innerHTML=markup;
 else if(!b.matches('.home-toy,.scene-entry,.story-entry,.slot,.panda-hello,.room-entry,.room-phrase,.picture-cell,.listen-tile,.paper-book,.drawing-button'))b.textContent=text;
 b.addEventListener('click',event=>{if(b.disabled||!b.isConnected)return;Sound.unlock();fn(event,b)});
 return b;
}
function readLocal(k,d){try{return JSON.parse(localStorage.getItem('tg:'+k))??d}catch{return d}}
function saveLocal(k,d){try{localStorage.setItem('tg:'+k,JSON.stringify(d))}catch{}}
const defaultOptions={version:2,slots:['A0','B0'],language:'mix',sound:true,motion:'system',minutes:5,rounds:0,labels:true,memory:false,rotate:false,mode:'guide'};
const stored=readLocal('preferences',{})||{};
const options=Object.assign({},defaultOptions,stored);
// 第一版首次打开会自动写入 A1/B1。保留其他首页选择、已有时长和短故事数量上限。
if(!stored.version){
 if(Array.isArray(stored.slots)&&stored.slots.join(',')==='A1,B1')options.slots=['A0','B0'];
}
options.version=2;
const hasStoryData=typeof ACTIVITIES==='object'&&!!ACTIVITIES&&typeof Sound==='object'&&typeof isCare==='function';
if(!hasStoryData||!Array.isArray(options.slots)||options.slots.length!==2||!options.slots.every(id=>Object.hasOwn(ACTIVITIES,id)&&!isCare(id)))options.slots=['A0','B0'];
for(const key of Object.keys(defaultOptions)){
 if(typeof options[key]!==typeof defaultOptions[key])options[key]=defaultOptions[key];
}
if(![2,3,5,8].includes(options.minutes))options.minutes=3;
if(![0,1,2,3,5].includes(options.rounds))options.rounds=0;
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
function reduce(){return options.motion==='less'||(options.motion!=='full'&&lowMotion.matches)}
function savePrefs(){Sound.settings(options);app.classList.toggle('still',reduce());saveLocal('preferences',options)}
if(hasStoryData){savePrefs();lowMotion.addEventListener?.('change',savePrefs)}
let historyLog=options.memory?readLocal('journal',{items:[],phrases:[]}):{items:[],phrases:[]};
if(!Array.isArray(historyLog?.items)||!Array.isArray(historyLog?.phrases))historyLog={items:[],phrases:[]};
if(hasStoryData)historyLog.items=historyLog.items.filter(id=>Object.hasOwn(ACTIVITIES,id));
let play={view:'home',id:'',run:0,rounds:0,elapsed:0,since:0,started:false,paused:false,stopSoon:false,ended:false,bookScene:null,recent:null};
let game=null,saved=new Map(),noticeTimeout,subtitleTimer,unavailable=false;
function toast(msg,ms=2600){clearTimeout(noticeTimeout);notice.textContent=msg;notice.classList.add('show');noticeTimeout=setTimeout(()=>notice.classList.remove('show'),ms)}
function remember(type,text){
 if(!options.memory)return;
 const ar=historyLog[type];historyLog[type]=[text,...ar.filter(q=>q!==text)].slice(0,12);saveLocal('journal',historyLog);
}
if(hasStoryData)Sound.connect({caption(text,english=false){clearTimeout(subtitleTimer);if(game?.room||game?.care)game.drawCaption?.(text,english);subEl.textContent=text||'';subEl.lang=english?'en':'zh';
 subEl.classList.toggle('visible',!!text&&options.labels&&play.view!=='rest');
 if(text)subtitleTimer=setTimeout(()=>subEl.classList.remove('visible'),4400)
},spoken(t){remember('phrases',t)},warning(){if(!unavailable){unavailable=true;toast('旁白暂时无法播放，点喇叭可以重试。')}}});
const fast=(fn,ms)=>setTimeout(fn,reduce()?Math.min(120,ms):ms);
// 慢网或禁用 HTTP 缓存时，重建一帧会重新请求刚用过的图。
// 只在页面内留最近的生活道具，按压缩后的 WebP 保存。不会写进成长存档。
const readyArt=new Map();
function warm(names){
 for(const k of new Set(names)){
  const name=sceneName(k),url=rawPicture(name);
  if(!url||url.startsWith('data:'))continue;
  if(!name.startsWith('q-')){
   const im=new Image();im.fetchPriority='low';im.src=url;continue;
  }
  const cached=readyArt.get(name);
  if(cached){readyArt.delete(name);readyArt.set(name,cached);continue}
  if(readyArt.size>=27)readyArt.delete(readyArt.keys().next().value);
  const entry={url:''};
  readyArt.set(name,entry);
  const forget=()=>{if(readyArt.get(name)===entry)readyArt.delete(name)};
  fetch(url,{priority:'low',credentials:'same-origin'}).then(response=>{
   if(!response.ok||response.redirected)throw Error();
   return response.blob();
  }).then(blob=>{
   if(readyArt.get(name)!==entry)return;
   if(blob.size>500000||blob.type!=='image/webp'){forget();return}
   const reader=new FileReader();
   reader.onload=()=>{entry.url=reader.result};
   reader.onerror=forget;
   reader.readAsDataURL(blob);
  }).catch(forget)
 }
}
function cleanup(){game?.destroy();game=null;play.run++;Sound.clear();subEl.classList.remove('visible');notice.classList.remove('show');world.replaceChildren();tools.replaceChildren();world.className='';tools.className='';world.removeAttribute('style');clearTimeout(noticeTimeout)}
function background(name,container=world){
 const bg=make('div','backdrop',container);bg.style.backgroundImage='url("'+imageSrc(name)+'")';return bg
}
function changeBG(name){let prev=$('.backdrop',world);const next=background(name);next.classList.add('arriving');world.insertBefore(next,prev.nextSibling);fast(()=>prev.remove(),610)}
function tool(name,label,fn,side='left'){
 const b=button(label,fn,'tool '+name,tools,icon(name));b.dataset.side=side;return b;
}
function glints(parent,count=3){
 const holder=make('span','glints',parent);holder.setAttribute('aria-hidden','true');
 for(let i=0;i<count;i++){const gl=make('i','twinkle',holder);gl.style.setProperty('--lag',i*.63+'s')}
 return holder
}
function wink(el,animation='pop',ms=360){
 if(!el||reduce())return;
 el.classList.remove(animation);void el.offsetWidth;el.classList.add(animation);
 setTimeout(()=>el.classList.remove(animation),ms)
}
function clientXY(e,box=world){
 const r=box.getBoundingClientRect();
 return {x:clamp((e.clientX-r.left)/r.width*100,0,100),y:clamp((e.clientY-r.top)/r.height*100,0,100)}
}
function dotAt(x,y,cls='ripple',parent=world,lifetime=900){
 const e=make('span',cls,parent);e.style.left=x+'%';e.style.top=y+'%';e.setAttribute('aria-hidden','true');setTimeout(()=>e.remove(),lifetime);return e;
}
function sparkle(x,y){
 if(reduce())return;
 for(let i=0;i<6;i++){const el=dotAt(x,y,'spray',world,1100);el.style.setProperty('--dx',Math.cos(Math.PI/3*i)*70+'px');el.style.setProperty('--dy',(Math.sin(Math.PI/3*i)*58-33)+'px');el.style.setProperty('--d',i*28+'ms')}
}
function blip(target){if(target){let el=target.querySelector('.object')||target;wink(el,'pop',420)}}
let lastFocus=null;
function closePanel(){
 overlay.hidden=true;overlay.replaceChildren();app.inert=false;
 document.body.classList.remove('in-overlay');
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});lastFocus=null;
}
function panel(title,css='',onClose=null){
 if(overlay.hidden)lastFocus=document.activeElement;
 overlay.replaceChildren();overlay.hidden=false;document.body.classList.add('in-overlay');app.inert=true;
 const box=make('section','panel '+css,overlay);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',title);
 const head=make('header','panel-head',box);if(title){let t=make('h2','',head);t.textContent=title}
 if(onClose)button('关闭',onClose,'exit',head,icon('close'));
 const content=make('div','panel-body',box);
 box.tabIndex=-1;box.focus({preventScroll:true});return content
}
document.addEventListener('keydown',e=>{
 if(overlay.hidden){if(e.key==='Escape'&&play.view==='game')pauseGame();return}
 if(e.key==='Escape'){e.preventDefault();$('.exit',overlay)?.click()}
 if(e.key==='Tab'){
 const a=$$('button:not([disabled]),input:not([disabled]),select',overlay).filter(el=>el.getClientRects().length);
 if(!a.length)return;
 if(!a.includes(document.activeElement)||e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a[e.shiftKey?a.length-1:0].focus()}
 else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus()}
 }
});


class Round {
 constructor(id,snapshot={}){
   this.id=id;this.story=ACTIVITIES[id];this.state=snapshot;this.timers=new Set();this.fxTimers=new Set();this.cool=0;this.dead=false;this.pauseAt=null;this.idleTimers=[];this.focus=null;this.locked=false;this.done=false;
   this.scene=make('div','playfield',world);this.scene.dataset.story=id;this.targetBox=this.scene;
   this.scene.addEventListener('error',event=>{
     const missing=event.target;
     if(!this.live()||missing.tagName!=='IMG'||missing.classList.contains('old-frame'))return;
     if(missing.classList.contains('frame-image')&&tallScenes.has(this.location)&&vertical.matches&&!missing.dataset.retried){
        missing.dataset.retried='yes';missing.src=imageSrc(this.location);return;
     }
     this.after(210,()=>{
       if(!missing.isConnected||missing.naturalWidth)return;
       home();toast('这一幅画还没加载好。先玩别的，联网后再来。',4000);
     });
   },true);
   this.askTimer=null;this.presses=0;this.pointer=null;this.speechToken=0;this.cleanupFns=[];
 }
 bg(name,mode='paint'){
   this.location=name;
   const layer=background(sceneName(name),this.scene);layer.classList.add(mode);this.scene.prepend(layer);
   this.scene.classList.toggle('has-portrait',tallScenes.has(name));
   const setOrientation=()=>{
     this.abortDrag?.();
     const n=sceneName(this.location);
     layer.style.backgroundImage='url("'+imageSrc(n)+'")';
     const art=$('.frame-image',this.scene);
     if(art)art.src=imageSrc(n);
     $$('.old-frame',this.scene).forEach(x=>x.remove());
   };
   vertical.addEventListener?.('change',setOrientation);
   this.cleanupFns.push(()=>vertical.removeEventListener?.('change',setOrientation));
   return layer;
 }
 frame(name){
   const layer=this.bg(name,'fitted');this.scene.classList.add('framed');
   this.targetBox=make('div','frame',this.scene);img(sceneName(name),'frame-image',this.targetBox);return layer;
 }
 swap(name){
   const im=$('.frame-image',this.scene);
   if(!im)return;
   const last=im.cloneNode();last.className='old-frame';
   this.targetBox.insertBefore(last,im.nextSibling);
   this.location=name;const illustration=sceneName(name);
   im.src=imageSrc(illustration);$('.backdrop',this.scene).style.backgroundImage='url("'+imageSrc(illustration)+'")';
   this.after(600,()=>last.remove());
 }
 live(){return !this.dead&&game===this&&!play.paused&&!play.ended&&play.view==='game'}
 after(ms,fn){
   const job={ms,fn,id:0,when:0};this.timers.add(job);this.schedule(job);return job;
 }
 schedule(j){
   if(this.dead||this.pauseAt!==null)return;
   j.when=performance.now()+j.ms;j.id=setTimeout(()=>{this.timers.delete(j);if(this.live())j.fn()},Math.max(0,j.ms));
 }
 drop(j){if(j){clearTimeout(j.id);this.timers.delete(j)}}
 pause(){
   if(this.pauseAt!==null)return;
   this.pauseAt=performance.now();
   for(const j of this.timers){clearTimeout(j.id);j.ms=Math.max(0,j.when-this.pauseAt)}
   this.abortDrag?.();this.scene.getAnimations?.({subtree:true}).forEach(a=>{if(a.playState==='running')a.pause()});
 }
 resume(){
   this.pauseAt=null;
   for(const j of this.timers)this.schedule(j);
   this.scene.getAnimations?.({subtree:true}).forEach(a=>{if(a.playState==='paused'&&!a.effect?.target?.closest('.music-still'))a.play()});
 }
 destroy(){
   this.dead=true;for(const j of this.timers)clearTimeout(j.id);this.timers.clear();this.abortDrag?.();this.cleanupFns.forEach(f=>f());
 }
 idle(){
   this.idleTimers.forEach(t=>this.drop(t));this.idleTimers=[];
   $$('.beckon,.suggest',this.scene).forEach(n=>n.classList.remove('beckon','suggest'));$$('.pointer-hint',this.scene).forEach(n=>n.remove());
   if(!this.focus||this.done||this.locked)return;
   const target=this.focus;
   this.idleTimers.push(this.after(5000,()=>{
     if(!target.isConnected||target.hidden)return;
     target.classList.add('beckon');
     if(!this.room&&!this.care&&options.language==='mix'&&!Sound.talking&&!this.speaking)Sound.speak(this.prompt||this.id+'ask','zh',false);
   }));
   this.idleTimers.push(this.after(10200,()=>this.guide()));
 }
 guide(){
   const target=this.focus;if(!target?.isConnected||target.hidden||target.tagName==='CANVAS'||this.done||this.locked)return;
   target.classList.add('suggest');const p=make('span','pointer-hint',target);p.innerHTML=icon('hand');
   this.after(2300,()=>{p.remove();target.classList.remove('suggest')});
 }
 point(el,prompt=null){this.focus=el;this.prompt=prompt;this.idle()}
 missed(){
   if(++this.presses<2)return;
   this.guide();this.presses=0;
   if(this.focus?.isConnected&&options.mode==='guide'&&['C1','A2','F4','D4','E2','E3'].includes(this.id)){
     this.state.gentle=true;
     this.helpEasy();
   }
 }
 helpEasy(){
   for(const b of $$('.target',this.scene)){
    if(b===this.focus||b.matches('.destination')||b.disabled)continue;
    if(b.matches('.big-leaf'))continue;
    disappear(b);
   }
   if(this.focus&&!this.focus.querySelector('.glints'))signal(this.focus);
   if(this.id==='C1')this.prompt='chooseApple';
   if(this.id==='E3')disappear($('.tiny-bear',this.scene));
 }
 say(id,type='natural'){
   if(!this.live())return;
   if(play.stopSoon&&id!=='soon')return;
   this.drop(this.askTimer);this.askTimer=null;this.lastLine=id;this.lastMode=type;this.speaking=true;
   const token=++this.speechToken;
   return Sound.speak(id,type).finally(()=>{if(token===this.speechToken)this.speaking=false});
 }
 whenSpoken(line,fn,attempt=0){
   if(!this.live())return;
   if(this.speaking&&this.lastLine===line&&!play.stopSoon&&attempt<144){
     this.after(120,()=>this.whenSpoken(line,fn,attempt+1));
   }else fn()
 }
 start(){
   Sound.preload(this.id+'ask',this.id+'ok');
   if(options.mode==='guide'&&this.state.gentle)this.helpEasy();
   if(!this.state.silent)this.askTimer=this.after(240,()=>this.say(this.prompt||this.id+'ask'));
   delete this.state.silent;
   this.idle();
 }
 art(src,x,y,w,h,cls='',parent=this.targetBox){
   const part=put(make('div','piece passive '+cls,parent),x,y,w,h);if(src)img(src,'object',part);
   return part;
 }
 target(label,src,x,y,w,h,fn,cls='',cfg={}){
   const el=put(make('button','piece target '+cls,cfg.parent||this.targetBox),x,y,w,h);el.type='button';el.setAttribute('aria-label',label);
   if(src)img(src,'object',el);
   const run=(evt,details={})=>{
     if(!this.live()||this.locked||!el.isConnected||el.disabled||(!cfg.rapid&&performance.now()<this.cool))return;
     if(!cfg.rapid)this.cool=performance.now()+230;
     if(!cfg.keepPrompt){this.drop(this.askTimer);this.askTimer=null}
     if(!cfg.silentTap)blip(el);
     this.idle();Sound.unlock();fn(el,evt,details);
   };
   let blockClick=false;
   const reset=()=>{el.classList.remove('pressed','dragging');el.style.removeProperty('--tx');el.style.removeProperty('--ty');this.pointer=null;this.abortDrag=null};
   el.addEventListener('pointerdown',evt=>{
     blockClick=true;
     if(!this.live()||this.locked||this.pointer||(!cfg.rapid&&performance.now()<this.cool)||evt.button!==0)return;
     if(evt.pointerType==='touch'&&!evt.isPrimary)return;
     evt.preventDefault();Sound.unlock();
     const start=clientXY(evt,cfg.parent||this.targetBox);
     this.pointer={id:evt.pointerId,el,start,px:evt.clientX,py:evt.clientY,moved:false};this.abortDrag=()=>{reset();cfg.cancel?.(el)};
     el.setPointerCapture?.(evt.pointerId);el.classList.add('pressed');
     if(cfg.down)run(evt,{start,pos:start,moved:false});
   });
   el.addEventListener('pointermove',evt=>{
     const p=this.pointer;if(!p||p.el!==el||p.id!==evt.pointerId||!this.live())return;
     const dx=evt.clientX-p.px,dy=evt.clientY-p.py;
     if(Math.hypot(dx,dy)>9)p.moved=true;
     if(!p.moved)return;
     const pos=clientXY(evt,cfg.parent||this.targetBox);
     if(cfg.drag){
       el.classList.add('dragging');el.style.setProperty('--tx',dx+'px');el.style.setProperty('--ty',dy+'px');
     }
     cfg.move?.(pos,el,p);
   });
   el.addEventListener('pointerup',evt=>{
     const p=this.pointer;if(!p||p.el!==el||p.id!==evt.pointerId)return;
     const pos=clientXY(evt,cfg.parent||this.targetBox);
     if(cfg.drag&&p.moved){
       const box=(cfg.parent||this.targetBox).getBoundingClientRect();const r=el.getBoundingClientRect();
       el.style.left=((r.left+r.width/2-box.left)/box.width*100)+'%';
       el.style.top=((r.top+r.height/2-box.top)/box.height*100)+'%';
     }
     reset();
     if(!cfg.down)run(evt,{start:p.start,pos,moved:p.moved});
   });
   for(const ev of ['pointercancel','lostpointercapture'])el.addEventListener(ev,e=>{if(this.pointer?.id===e.pointerId&&this.pointer?.el===el)this.abortDrag?.()});
   el.addEventListener('click',evt=>{
     evt.stopPropagation();if(blockClick&&evt.detail!==0){blockClick=false;return}
     if(evt.detail===0)run(evt,{pos:{x,y},start:{x,y},moved:false});
   });
   if(!this.focus&&!cfg.noHint)this.focus=el;
   return el;
 }
 burst(el){
   const r=el?.getBoundingClientRect(),b=world.getBoundingClientRect();
   if(r)sparkle((r.left+r.width/2-b.left)/b.width*100,(r.top+r.height/2-b.top)/b.height*100)
 }
 finish(id=this.id+'ok',delay=1450,allow=false){
   if(this.done)return;
   this.done=true;this.point(null);this.locked=!allow;
   if(id)this.say(id,['there','bye'].includes(id)?'natural':'both');
   this.endLine=id||this.lastLine||this.id+'ok';
   const check=(n=0)=>{
     if(this.speaking&&n<132&&!play.stopSoon)this.after(135,()=>check(n+1));
     else complete(this);
   };
   this.after(play.stopSoon?880:delay,check)
 }
 mark(n=1){this.state.step=n;this.presses=0}
}
function move(el,x,y,w,h,dur=750,rot=0){
 const speed=reduce()?65:dur;
 el.style.transition='left '+speed+'ms cubic-bezier(.25,.62,.3,1), top '+speed+'ms cubic-bezier(.28,.73,.33,1), width '+speed+'ms, height '+speed+'ms, opacity '+speed+'ms, rotate '+speed+'ms';
 if(w!==undefined)el.style.width=w+'%';if(h!==undefined)el.style.height=h+'%';
 el.style.left=x+'%';el.style.top=y+'%';el.style.rotate=rot+'deg'
}
function disappear(el){if(el){el.style.opacity='0';el.style.pointerEvents='none';if(el.tagName==='BUTTON')el.disabled=true}}
function replaceArt(el,name){const o=$('.object',el);if(o)o.src=imageSrc(name);else img(name,'object',el)}
function shape(el,mark){const piece=make('span','object shape',el);piece.innerHTML=mark;return piece}
function childImage(src){return '<img alt="" draggable="false" src="'+imageSrc(src)+'">'}
function snip(el){el.disabled=true;el.style.pointerEvents='none';el.classList.remove('beckon','suggest')}
