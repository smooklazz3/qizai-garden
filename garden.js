'use strict';
const storyOrder=['A','B','C','G','D','E','F','H','I','J'];
const homeToys={
 A1:'duck',A2:'frog',A3:'glide',A4:'fish',B1:'can',B2:'leaf',B3:'pin',B4:'daisy',
 C1:'apple',C2:'banana',C3:'bowl',C4:'plate',D1:'hat',D2:'wave',D3:'bell',D4:'sock',
 E1:'roof',E2:'wheel',E3:'chair',E4:'box',F1:'bus',F2:'bus',F3:'bus',F4:'bike',
 G1:'bigdrum',G2:'smalldrum',G3:'hands',G4:'music',H1:'stamp',H2:'cloud',H3:'sun',H4:'bug',
 I1:'ball',I2:'sad',I3:'bear',I4:'daisy',J1:'soap',J2:'car',J3:'rabbit',J4:'lamp'
};
if(typeof ROOMS==='object')for(const [id,info] of Object.entries(ROOMS))homeToys[id]=info.icon;
const reachedLimit=()=>options.rounds>0&&play.rounds>=options.rounds;
const familyGate={timer:0,latched:false};
const currentTime=()=>play.elapsed+(play.since?Math.max(0,performance.now()-play.since):0);
function pauseClock(){
 if(play.since){play.elapsed=currentTime();play.since=0}
}
function startClock(){
 if(!play.started||play.paused||play.ended||document.hidden)return;
 if(!play.since)play.since=performance.now();
}
function freeze(){
 if(play.paused)return;
 pauseClock();play.paused=true;game?.stopTalk?.();game?.pause();Sound.quiet();app.classList.add('frozen');
}
function syncTools(){
 const sound=$('.tool.sound',tools);if(!sound)return;
 if(!game)syncSound(sound);
 else{sound.innerHTML=icon(options.sound?'sound':'mute');sound.setAttribute('aria-label',options.sound?'再听一遍':'打开声音并重听')}
}
function unfreeze(){
 Sound.quiet();closePanel();syncTools();play.paused=false;app.classList.remove('frozen');game?.resume();startClock();
 if(game?.talk){
   if(options.language==='zh'){home();return}
   game.resumeTalk();
 }
}
function restartSession(){
 play.started=false;play.ended=false;play.stopSoon=false;play.rounds=0;play.elapsed=0;play.since=0;
 play.recent=null;play.paused=false;play.bookScene=null;saved.clear();app.classList.remove('frozen');closePanel();
}
function endWarning(){
 if(play.stopSoon||play.ended)return;
 play.stopSoon=true;play.closingAt=currentTime();
 game?.stopTalk?.();
 Sound.speak('soon','natural',false);
}
const gardenModulesReady=typeof play==='object'&&typeof AUDIO_PARTS==='object'&&typeof ACTIVITIES==='object'&&!!ACTIVITIES&&typeof startRoom==='function'&&typeof startTalk==='function'&&typeof createTalkMeter==='function'&&typeof Sound==='object'&&typeof Round==='function'&&
 typeof startCare==='function'&&typeof Growth==='object'&&typeof CARE_VIEWS==='object'&&Object.keys(CARE).every(id=>typeof CARE_VIEWS[id]==='function')&&
 typeof STORIES==='object'&&typeof ROOM_GAMES==='object'&&Object.keys(ROOMS).every(id=>typeof ROOM_GAMES[id[0]]==='function')&&typeof GAMES==='object'&&Object.keys(STORIES).every(id=>typeof GAMES[id]==='function');
function setupLock(){
 let startedAt=0,pointerID=null;
 const latch=()=>{
   if(familyGate.latched||!lock.isConnected)return;
   clearTimeout(familyGate.timer);familyGate.latched=true;lock.classList.remove('holding');document.getElementById('notice').classList.remove('show');parentGate();
 };
 const lock=tool('lock','家长区，长按两秒',e=>{
   if(familyGate.latched)return;
   if(e.detail===0)latch();
   else toast('家长请按住小锁 2 秒');
 },'right');
 familyGate.latched=false;lock.classList.add('parent-lock');
 const clear=()=>{clearTimeout(familyGate.timer);lock.classList.remove('holding');pointerID=null};
 lock.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;pointerID=e.pointerId;startedAt=performance.now();
   lock.setPointerCapture?.(pointerID);lock.classList.add('holding');
   familyGate.timer=setTimeout(latch,1850);
 });
 lock.addEventListener('pointermove',e=>{
   if(e.pointerId!==pointerID)return;
   const box=lock.getBoundingClientRect();
   if(e.clientX<box.left-24||e.clientX>box.right+24||e.clientY<box.top-24||e.clientY>box.bottom+24)clear();
 });
 lock.addEventListener('pointerup',e=>{if(e.pointerId===pointerID&&performance.now()-startedAt>=1800)latch();clear()});
 lock.addEventListener('pointercancel',clear);
 lock.addEventListener('contextmenu',e=>e.preventDefault());
}
function syncSound(b){
 b.classList.toggle('off',!options.sound);b.innerHTML=icon(options.sound?'sound':'mute');b.setAttribute('aria-label',options.sound?'关闭声音':'打开声音');b.setAttribute('aria-pressed',String(options.sound));
}
function toggleSound(b){
 options.sound=!options.sound;savePrefs();syncTools();
 if(options.sound){Sound.unlock();Sound.fx('plop')}
}
function home(fresh=false){
 if(play.ended&&!fresh)return;
 if(fresh)restartSession();
 if(!fresh&&game?.done&&!game.counted){play.rounds++;game.counted=true;if(reachedLimit())return rest()}
 leaveRound();cleanup();play.view='home';world.className='home-world';world.setAttribute('aria-label','小院，选一个地方玩');
 tools.className='home-tools';app.dataset.place='home';
 const back=background('yard');back.classList.add('yard-bg');
 const stage=make('div','home-stage',world);
 const yardPicture=make('picture','',stage);
 const tall=make('source','',yardPicture);tall.media='(max-aspect-ratio: 5/6)';tall.srcset=imageSrc('portrait');
 const sceneImg=img('yard','yard-art',yardPicture);sceneImg.fetchPriority='high';
 sceneImg.addEventListener('error',()=>{if(tall.isConnected){tall.remove();sceneImg.src=imageSrc('yard')}});
 const title=make('h1','title-art',world);const logo=img('title','',title);logo.alt='七仔的小院';logo.fetchPriority='high';
 const panda=button('和七仔打招呼',(_,el)=>{
   Sound.speak('hello','both');wink(stage,'hello-motion',560);
   const hand=dotAt(50,43,'greet',stage,1970);hand.innerHTML=icon('flower');const toy=$('.home-toy',stage);wink(toy,'hello-toy',1350);
 },'panda-hello',stage);
 panda.innerHTML='<span class="empty"></span>';
 options.slots.forEach((id,i)=>{
   const toy=button(ACTIVITIES[id].title,()=>openGame(id),'home-toy '+(i?'right-toy':'left-toy'),stage);
   toy.dataset.id=id;
   const art=make('span','toy-picture',toy),token=homeToys[id];
   img('t-'+token,'toy-image',art).fetchPriority='high';
   glints(art);
   if(token==='duck'||token==='glide')toy.classList.add('water-toy');
   if(!i&&token!=='duck'&&token!=='glide'&&token!=='fish')toy.classList.add('floating-leaf');
   if(token==='can')toy.classList.add('can-toy');
   const label=make('span','toy-label',toy);label.innerHTML='<span>'+safe(ACTIVITIES[id].title)+'</span>';
 });
 const shelf=button('打开故事册',()=>openBook(),'shelf',world,bookImage+'<span>故事册</span>');shelf.setAttribute('aria-haspopup','dialog');
 const listen=button('英语听听找找，选个地方',()=>openBook(null,null,'listen'),'shelf yard-listen',world,phones+'<span>听英语</span>');
 listen.setAttribute('aria-haspopup','dialog');
 const bar=make('nav','yard-paths',world);bar.setAttribute('aria-label','去哪里玩');
 const care=button('七仔的家',()=>openGame('K0',true),'yard-care',bar,childImage('q-cottage')+'<span>七仔的家</span>');
 bar.prepend(shelf);bar.append(listen);
 if(options.language!=='zh'){
   const talk=button('开口说英语',openTalkBook,'shelf yard-talk',bar,talkIcon+'<span>说英语</span>');
   talk.setAttribute('aria-haspopup','dialog');
 }
 care.dataset.care='K0';
 if(options.language==='zh'){listen.setAttribute('aria-label','听听找找，选个地方');$('span',listen).textContent='听一听'}
 const snd=tool('sound','开关声音',(_,b)=>toggleSound(b),'left');syncSound(snd);
 tool('pause','暂停或休息',()=>pauseGame(),'left');setupLock();
 if(play.started)startClock();
 warm(['q-slipperpanda',vertical.matches?'q-upright':'q-familyroom','pond','meadow','t-lotus','t-frog','q-rice','q-duckside','q-pot','q-packet0','q-soil']);
 Sound.prepare(...options.slots.flatMap(id=>isRoom(id)?nearbyLines(id):[id+'ask',id+'ok']));
}
// 只预取接下来最有可能用到的几句话，尚未触摸时不启动扬声器。
function nearbyLines(id){
 const room=ROOMS[id],lines=room.words.slice(0,2).map(key=>'see_'+key);
 return [...(roomFirst[id[0]]||[]),...lines];
}
function leaveRound(){
 if(game&&!game.done&&play.view==='game'&&!play.ended){
   if(game.talk||game.care&&(!routines.includes(game.id)||game.id==='K8'))return;
   const snapshot=structuredCloneSafe(game.state);if(game.room)delete snapshot.panelMode;
   saved.set(game.id,snapshot);
 }
}
function structuredCloneSafe(o){return JSON.parse(JSON.stringify(o))}
function openGame(id,reset=false,variant=null){
 if(play.ended||!Object.hasOwn(ACTIVITIES,id)||(isTalk(id)&&options.language==='zh'))return;
 if(play.stopSoon||reachedLimit())return rest();
 if(!overlay.hidden)closePanel();
 if(game&&game.id!==id){
  if(game.done&&!game.counted){game.counted=true;play.rounds++;if(reachedLimit())return rest()}
  leaveRound();
 }
 cleanup();play.view='game';play.paused=false;play.id=id;play.started=true;play.recent=id;
 app.classList.remove('frozen');app.dataset.place='game';world.className='game-world';world.setAttribute('aria-label',ACTIVITIES[id].title);
 startClock();remember('items',id);
 const data=variant||(reset?{}:saved.get(id)||{});saved.delete(id);
 game=new Round(id,data);
 tools.className='game-tools';
 tool('home','回小院',()=>home(),'left');
 tool('sound','再听一遍',(_,b)=>{
   if(!options.sound){options.sound=true;savePrefs();Sound.unlock();syncTools()}
   if(game.room||game.care||game.talk){game.repeat();return}
   if(game.done)game.say(game.endLine||id+'ok',game.endLine==='there'?'natural':'both');
   else game.say(game.locked&&game.lastLine?game.lastLine:game.prompt||id+'ask');
 },'right');
 syncTools();
 tool('pause','暂停',()=>pauseGame(),'right');
 const badge=make('div','story-name',tools);badge.textContent=ACTIVITIES[id].title;
 if(isTalk(id))startTalk(game,badge);
 else if(isCare(id))startCare(game,data,badge);
 else if(isRoom(id))startRoom(game,data,badge);
 else {GAMES[id](game,data);game.start()}
 world.classList.add('turn-page');
}
function complete(round){
 if(round!==game||!game.live()||round.counted)return;
 round.counted=true;play.rounds++;saved.delete(round.id);
 if(play.stopSoon||reachedLimit()){rest();return}
 const tray=make('nav','done-tray',world);tray.setAttribute('aria-label','故事结束');
 const btn=(label,sym,fn)=>button(label,fn,'soft-button',tray,icon(sym)+'<span>'+label+'</span>');
 const room=round.id[0]+'0',info=ROOMS[room];
 button('去'+info.title+'自由玩',()=>openGame(room),'soft-button go-play',tray,childImage('t-'+info.icon)+'<span>去'+info.title+'玩</span>');
 btn('再玩一次','replay',()=>openGame(round.id,true));
 btn('回小院','home',()=>home());
}
function rest(){
 const last=play.recent;pauseClock();play.ended=true;play.paused=false;play.view='rest';play.stopSoon=false;
 saved.clear();app.classList.remove('frozen');closePanel();cleanup();app.dataset.place='rest';world.className='rest-world';world.setAttribute('aria-label','休息时间');
 background('rest');tools.className='rest-tools';setupLock();
 const n=make('div','night-copy',world);
 const title=make('h1','',n);title.textContent='七仔休息啦';
 const p=make('p','',n);p.textContent=together(last);
 const note=make('span','night-hint',n);note.textContent='家长长按右上角小锁，可开始新一轮';
 Sound.fx('night');if(options.sound)Sound.speak('bye');
 if(options.rotate){
   const ids=Object.keys(ROOMS).filter(id=>!options.slots.includes(id)&&id[0]!==last?.[0]&&id[0]!==options.slots[0][0]);
   options.slots=[last&&!isCare(last)&&!isTalk(last)?last:options.slots[0],ids[Math.floor(Math.random()*ids.length)]];savePrefs()
 }
}


function openBook(group=null,slot=null,mode=null){
 freeze();const forParent=slot!==null;
 const exit=()=>forParent?parentHub():unfreeze();
 const body=panel(group?SCENES[group].name:forParent?'放哪个活动在小院里？':mode?'你想听哪一组？':'七仔的故事册','book-panel '+(group?'detail':'overview'),exit);
 const header=$('.panel-head',overlay);
 if(group){
  if(!forParent)Sound.prepare(...nearbyLines(group+'0'),group+'1ask');
  const back=button('全部场景',()=>openBook(null,slot),'back',header,bookImage+'<span>全部场景</span>');header.prepend(back);
  const choose=id=>{
   if(forParent){
    const other=1-slot,old=options.slots[slot];
    if(options.slots[other]===id)options.slots[other]=old;
    options.slots[slot]=id;options.rotate=false;savePrefs();parentHub();
   }else if(game?.id===id&&!game.done){unfreeze();if(game.room&&game.panelMode!=='play')game.switchTo('play')}
   else{Sound.fx('flip');openGame(id,!isRoom(id)&&game?.id===id)}
  };
  const id=group+'0',place=ROOMS[id];
  const main=button('去'+place.title+'自由玩',()=>choose(id),'room-entry',body);
  main.dataset.room=id;
  if(forParent&&options.slots[slot]===id)main.classList.add('selected');
  img('t-'+place.icon,'',main);
  const intro=make('span','room-intro',main);
  make('strong','',intro).textContent=place.title+' · '+(saved.has(id)||game?.id===id?'接着玩':'自由玩');
  make('span','',intro).textContent=place.tip;
  const tag=make('span','room-arrow',main);tag.innerHTML=icon('play');
  const grid=make('div','stories-grid',body);
  for(const [id,item]of Object.entries(STORIES).filter(e=>e[0][0]===group)){
    const b=button(item.title,()=>choose(id),'story-entry',grid);
    b.dataset.story=id;
    const thumb=make('span','story-thumb',b);img('t-'+homeToys[id],'',thumb);
    const box=make('span','story-info',b);make('strong','',box).textContent=item.title;
    make('span','story-en',box).textContent=item.say;
    make('span','helptext',box).textContent=item.cn;
    if(saved.has(id))make('small','resume-label',box).textContent='接着玩';
    if(forParent&&options.slots[slot]===id)b.classList.add('selected');
  }
  const tip=make('p','tip',body);tip.textContent='一起试试  ·  '+SCENES[group].off;
 }else{
  const grid=make('div','scenes-grid',body);
  for(const key of storyOrder){
   const sc=SCENES[key],b=button(sc.name,()=>{
    Sound.fx('flip');
    if(mode){
     const room=key+'0',data=structuredCloneSafe(saved.get(room)||{});data.panelMode=mode;
     openGame(room,false,data);
    }else openBook(key,slot)
   },'scene-entry',grid);
   b.dataset.group=key;img(sc.art,'',b);make('span','',b).textContent=sc.short;
  }
  const foot=make('div','book-foot',body);
  if(mode){
   const choose=(label,id,pic)=>button(label,()=>openBook(null,null,id),'lesson-choice '+(mode===id?'current':''),foot,pic+label);
   choose('听听找找','listen',phones);choose('图画词卡','album',bookImage);
  }else foot.innerHTML=icon('flower')+'<span>'+(forParent?'选一幅画，再选择想放到首页的活动。':'10 个自由场景 · 听听找找 · 40 个小故事')+'</span>'+icon('flower');
 }
}
function pauseGame(){
 if(play.ended)return;
 freeze();
 const p=panel('歇一歇','pause-panel',unfreeze);
 const c=make('div','pause-hero',p);img('rest','',c);
 const row=make('div','action-row',p);
 button('接着玩',()=>{unfreeze();Sound.fx('tap');if(game&&!game.talk&&!game.done&&!game.locked){if(game.room||game.care)game.repeat();else game.say(game.prompt||game.id+'ask')}},'primary',row,icon('play')+'接着玩');
 button('结束这次',rest,'secondary',row,icon('moon')+'结束这次');
 const prefs=make('div','pause-list',p);
 const s=button('声音',(_,b)=>{toggleSound(null);b.innerHTML=icon(options.sound?'sound':'mute')+(options.sound?'声音开启':'已静音')},'quiet-button',prefs,icon(options.sound?'sound':'mute')+(options.sound?'声音开启':'已静音'));
 if(game?.talk){
  button('重玩这一幕',()=>openGame(game.id,true),'quiet-button',prefs,icon('replay')+'重玩这一幕');
  button('换个场景',openTalkBook,'quiet-button',prefs,talkIcon+'换个场景');
 }else if(game?.care){
  if(routines.includes(game.id)&&!game.done)button('重新练习',()=>openGame(game.id,true),'quiet-button',prefs,icon('replay')+'重新练习');
  button('回到七仔的家',()=>openGame('K0',true),'quiet-button',prefs,icon('home')+'七仔的家');
 }else if(game&&!game.done){
  button(game.room?'重新开始这个场景':'重新开始这个故事',()=>openGame(game.id,true),'quiet-button',prefs,icon('replay')+(game.room?'重玩场景':'重玩这页'));
  if(game.room)button('本页小故事',()=>openBook(game.id[0]),'quiet-button',prefs,bookImage+'小故事');
  if(game.id==='C1'&&options.mode==='guide'){
    button('换个位置',()=>openGame('C1',true,{switchSides:!game.state.switchSides}),'quiet-button',prefs);
    button('只找苹果',()=>openGame('C1',true,{gentle:true}),'quiet-button',prefs)
  }
  if(['C1','A2','D4','E2','E3','F4'].includes(game.id))button('切换自由玩',()=>{
   options.mode=options.mode==='free'?'guide':'free';savePrefs();openGame(game.id,true);
  },'quiet-button',prefs,options.mode==='free'?'按提示玩':'自由玩')
 }
 button('家长设置',()=>parentGate(true),'quiet-button',prefs,icon('lock')+'家长设置');
}
function parentGate(fromPause=false,onPass=parentHub,note='这里可以调整语言、陪玩时长和首页活动。'){
 freeze();
 const dismiss=()=>{familyGate.latched=false;if(fromPause)pauseGame();else unfreeze()};
 const p=panel('请家长来帮忙','gate-panel',dismiss);
 let a=Math.floor(4+Math.random()*5),b=Math.floor(3+Math.random()*5),right=a+b;
 const box=make('p','gate-ask',p);box.textContent='请点出 '+a+' + '+b+' 的答案';
 const opts=make('div','numbers',p);
 for(const val of [right-2,right,right+1].sort(()=>Math.random()-.5)){
   button(String(val),()=>{if(val===right){familyGate.latched=false;onPass()}else dismiss()},'',opts);
 }
 make('p','hint',p).textContent=note;
}
function parentHub(){
 const dismiss=()=>{familyGate.latched=false;if(play.ended){closePanel();play.paused=false;app.classList.remove('frozen')}else if(game){unfreeze()}else{unfreeze();home()}};
 const p=panel('家长小屋','parents',dismiss);
 careParents(p);
 talkParents(p);
 const intro=make('div','intro',p);
 make('h3','',intro).textContent='放在首页的两个活动';
 make('span','hint',intro).textContent='点图片可以更换';
 const slots=make('div','slots',p);
 options.slots.forEach((id,i)=>{
   const entry=button('更换'+(i?'右':'左')+'边的故事',()=>openBook(null,i),'slot',slots);
   img('t-'+homeToys[id],'',entry);const block=make('span','',entry);
   make('strong','',block).textContent=ACTIVITIES[id].title;make('span','hint',block).textContent='换一个';
 });
 function choices(label,key,pairs){
   const r=make('div','setting',p);const l=make('h3','',r);l.textContent=label;
   const optionsRow=make('div','choices',r);
   for(const [value,str] of pairs){
    const el=button(str,()=>{
      options[key]=value;savePrefs();
      for(const e of $$('button',optionsRow))e.setAttribute('aria-pressed',String(e===el));
      if(key==='memory'){if(!options.memory){historyLog={items:[],phrases:[]};saveLocal('journal',historyLog)}renderHistory()}
      if(key==='sound'&&value){Sound.unlock();Sound.fx('plop')}
      if(key==='language'&&options.sound)Sound.speak('A1ok','both');
    },'',optionsRow);el.setAttribute('aria-pressed',String(options[key]===value));
   }
 }
 choices('听哪种语言','language',[['zh','普通话'],['mix','先英语再中文'],['en','全英语']]);
 choices('每次陪玩','minutes',[[2,'2 分钟'],[3,'3 分钟'],[5,'5 分钟'],[8,'8 分钟']]);
 choices('短故事上限','rounds',[[0,'只计时'],[1,'1 个'],[2,'2 个'],[3,'3 个'],[5,'5 个']]);
 choices('首页活动','rotate',[[false,'固定这两个'],[true,'下次换一个']]);
 choices('选择类活动','mode',[['guide','按提示玩'],['free','自由探索']]);
 choices('游戏声音','sound',[[true,'开启'],[false,'关闭']]);
 choices('旁白字幕','labels',[[true,'显示'],[false,'隐藏']]);
 choices('动画效果','motion',[['system','随系统'],['less','减少动画']]);
 choices('最近活动','memory',[[false,'不保存'],[true,'保留最近活动']]);
 const historyBox=make('div','journal',p);
 function renderHistory(){
   historyBox.replaceChildren();if(!options.memory)return;
   const names=historyLog.items.filter(id=>ACTIVITIES[id]).map(id=>ACTIVITIES[id].title);
   make('p','',historyBox).textContent=names.length?'最近玩过 · '+names.join('、'):'这里会显示最近玩过的活动和听过的英文。';
   if(historyLog.phrases.length)make('p','',historyBox).textContent='听过的英语 · '+historyLog.phrases.join('  ');
   if(names.length)make('p','',historyBox).textContent='关掉屏幕后 · '+together(historyLog.items[0]);
   if(names.length||historyLog.phrases.length)button('清除记录',()=>{historyLog={items:[],phrases:[]};saveLocal('journal',historyLog);renderHistory()},'plain',historyBox);
 }
 renderHistory();
 const offline=make('p','hint offline-note',p);offline.textContent=cacheNote;
 const out=make('p','hint',p);out.textContent='七仔的家、自由玩和听听找找只计时。短故事还可以限制数量。暂停时不计时。最近活动和成长存档分开保存在这个浏览器里，关闭最近活动会清掉最近活动和听过的英语。';
 const foot=make('div','settings-foot',p);
 if(!play.ended&&play.started)button('结束本轮',rest,'secondary',foot);
 button(play.ended?'开始新一轮':'回到小院',()=>{if(play.ended){home(true);return}unfreeze();home()},'primary',foot,icon('home')+(play.ended?'开始新一轮':'回到小院'));
}
let cacheNote='第一次请联网打开，浏览器将保存游戏素材。';
let gardenReady=false;
// WebKit 有时会先执行 defer 脚本，等样式表解析完再触发 load。
// 只有启动检查通过才挂事件和计时器。缺文件时保留「重新打开」。
function startGarden(){
 if(gardenReady||!gardenModulesReady)return;
 const css=getComputedStyle(document.documentElement);
 if(!['--tool','--places-ready','--care-ready','--talk-ready'].every(k=>css.getPropertyValue(k)))return;
 gardenReady=true;
 setInterval(()=>{
  if(!play.started||play.ended||play.paused||!play.since)return;
  const elapsed=currentTime();
  if(!play.stopSoon&&elapsed>=options.minutes*60000)endWarning();
  else if(play.stopSoon&&elapsed-play.closingAt>=4750)rest();
 },260);
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){game?.onNewDay?.();return}
  if(play.started&&!play.ended&&!play.paused)pauseGame();
  else Sound.quiet();
 });
 window.addEventListener('pagehide',()=>{Sound.quiet();if(play.started&&!play.ended&&!play.paused)pauseGame()});
 window.addEventListener('offline',()=>toast('已离线，保存好的故事仍然能玩。'));
 window.addEventListener('online',async()=>{
  try{const reg=await navigator.serviceWorker?.getRegistration();reg?.active?.postMessage({type:'warm'})}catch{}
 });
 document.addEventListener('contextmenu',e=>{if(e.target.closest('#world,#tools'))e.preventDefault()});
 document.addEventListener('dragstart',e=>e.preventDefault());
 document.addEventListener('pointerdown',e=>{if(e.isPrimary)Sound.unlock()},{capture:true,passive:true});
 if('serviceWorker' in navigator&&location.protocol!=='file:'){
  const cacheWorker=new URL('./sw.js?v=7',location.href).href;
  let requestedWorker=null;
  function cacheCurrentGame(){
   const active=navigator.serviceWorker.controller;
   if(!active||active.scriptURL!==cacheWorker||requestedWorker===active)return;
   requestedWorker=active;
   active.postMessage({type:'warm'});
  }
  navigator.serviceWorker.addEventListener('controllerchange',cacheCurrentGame);
  navigator.serviceWorker.addEventListener('message',e=>{
   if(e.source===navigator.serviceWorker.controller&&e.source?.scriptURL===cacheWorker&&e.data?.kind==='cached'){
     cacheNote=e.data.ok?'游戏素材已缓存。浏览器清理后需联网重新加载。':'部分内容尚未保存，联网后重新打开可补齐。';
     const label=$('.offline-note',overlay);if(label)label.textContent=cacheNote;
   }
  });
  function registerCache(){
   cacheCurrentGame();
   navigator.serviceWorker.register(cacheWorker,{updateViaCache:'none'}).then(cacheCurrentGame).catch(()=>{
     if(!requestedWorker)cacheNote='浏览器未开启离线保存，请联网游玩。';
   });
  }
  if(document.readyState==='complete')registerCache();
  else window.addEventListener('load',registerCache,{once:true});
 }else cacheNote='当前打开方式需要保留全部游戏文件。';
 home();
 document.getElementById('opening')?.remove();
}
startGarden();
if(gardenModulesReady&&!gardenReady){
 for(const link of document.querySelectorAll('link[rel="stylesheet"]'))link.addEventListener('load',startGarden,{once:true});
 window.addEventListener('load',startGarden,{once:true});
}
