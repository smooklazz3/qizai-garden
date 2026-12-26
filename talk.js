'use strict';
// 孩子可以先开口、用手指，或请家长代点。语音只触发单一动作，不代选、不计分。
const talkIcon=typeof svg==='function'?svg('<path d="M5 22Q2 19 2 14Q2 4 16 4T30 14Q30 24 16 24L8 29L9 23Z"/><path d="M10 13v3m6-7v11m6-8v5"/>'):'';
const talkMic=typeof svg==='function'?svg('<rect x="12" y="3" width="8" height="17" rx="4"/><path d="M7 15a9 9 0 0 0 18 0M16 24v5M11 29h10"/>'):'';
function canSenseVoice(){
 const policy=document.permissionsPolicy||document.featurePolicy;
 return window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&
  (policy?.allowsFeature?.('microphone')??true);
}
function openTalkBook(){
 if(play.stopSoon)return rest();
 freeze();
 Sound.prepareEnglish('sayGo');
 const p=panel('和七仔说英语','talk-book',unfreeze);
 const tip=make('p','talk-lead',p);
 tip.textContent='先听一遍，再等一等。孩子说了或指了，大人就点图回应。';
 const grid=make('div','talk-grid',p);
 for(const [id,info] of Object.entries(TALK_GAMES)){
  const item=button(info.title,()=>openGame(id,true),'talk-card',grid,'<span class="talk-pic">'+childImage(info.icon)+'</span>');
  item.dataset.talk=id;
  make('strong','',item).textContent=info.title;
  make('span','talk-en',item).textContent=info.word;
 }
 make('p','talk-note',p).textContent=canSenseVoice()?'默认不开麦。小车、泡泡和晚安可由家长开启声音感应。':'这里可以点图玩。家长听到孩子说，或看到他指一指，就帮他点一下。';
}
function talkParents(p){
 const box=make('div','talk-advice',p);
 make('h3','',box).textContent='陪孩子开口说';
 make('p','',box).textContent='首页点「说英语」。先一起说，再切到「我先说」，把平板放在自己手边，等孩子发起。只说一个音、指一指，或用中文表达都可以。';
 make('p','',box).textContent='比如孩子说“苹果”，你可以接 “Apple! An apple, please.” 再递过去。关掉屏幕，也可以用家里的玩具车玩 Ready, set… Go!';
 make('p','',box).textContent='普通话模式会隐藏入口。这里的练习只计陪玩时间，点按和声音都不作为开口记录。';
}
const talkFood=[
 [['apple','苹果','Apple','sayApple'],['banana','香蕉','Banana','sayBanana']],
 [['pear','梨','Pear','sayPear'],['orange','橙子','Orange','sayOrange']],
 [['berry','草莓','Strawberry','sayBerry'],['melon','西瓜','Watermelon','see_melon']]
];
const talkPaint=[
 [['red','红色','Red','redColor','#df5042'],['blue','蓝色','Blue','blueColor','#377cc0']],
 [['yellow','黄色','Yellow','yellowColor','#ffc534'],['green','绿色','Green','greenColor','#58a764']]
];
function talkFlower(paint){
 return '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 109Q52 83 60 51" stroke="#538442" stroke-width="7" fill="none"/><path d="M58 102Q29 105 24 80Q47 78 58 102M59 92Q63 72 94 69Q91 93 59 92" fill="#6fab44" stroke="#528844" stroke-width="2"/><g fill="'+paint+'" stroke="#fff1c4" stroke-width="2">'+Array.from({length:6},(_,i)=>'<ellipse cx="60" cy="24" rx="15" ry="21" transform="rotate('+i*60+' 60 43)"/>').join('')+'<circle cx="60" cy="43" r="15" fill="#ffdf68"/></g><g fill="#774122"><circle cx="54" cy="41" r="2"/><circle cx="66" cy="41" r="2"/></g><path d="M56 46q4 5 8 0" fill="none" stroke="#774122" stroke-width="2.2" stroke-linecap="round"/></svg>';
}
// prompt 是邀请，model 是可选的短示范，reply 是在孩子选择后才说出的扩展句。
function talkTurn(id,s){
 const one=(key,label,word,model,art,reply=model)=>({key,label,word,model,art,reply});
 switch(id){
 case 'T1':return s.going?
   {name:'stop',prompt:null,hint:'慢慢说 Stop，小车就停下',items:[one('stop','停车','Stop!','stop','t-sidecar')]}:
   {name:'go',prompt:'sayReady',hint:'等一等，接一句 Go!',items:[one('go','小车出发','Go!','sayGo','t-sidecar','go')]};
 case 'T2':
  if(s.fruit)return {name:'more',prompt:'qMealEnough',hint:'还想要，还是吃好了？',items:[
    one('more','再来一份','More','sayMore','t-'+s.fruit,'qMealWant'),
    one('done','吃好了','All done','sayDone','q-napkin','qMealFull')]};
  return {name:'fruit',prompt:'PC',hint:'想吃哪个？说一个词就好',items:talkFood[s.pair].map(([k,c,w,m])=>one(k,c,w,m,'t-'+k,'order_'+k))};
 case 'T3':return s.popped?
  {name:'refill',prompt:'more',hint:'想再来一次，可以说 More!',items:[one('more','再吹泡泡','More!','sayMore','t-duck','sayMore')]}:
  {name:'pop',prompt:null,hint:'说声 Pop，泡泡就破啦',items:[one('pop','戳破泡泡','Pop!','sayPop','t-bubble')]};
 case 'T4':return {name:'shoes',prompt:'qShoeChoose',hint:'帮七仔挑一双拖鞋吧',items:[
  one('duck','小鸭拖鞋','Duck','sayDuck','q-duckside','qShoeDuck'),
  one('frog','青蛙拖鞋','Frog','sayFrog','q-frogside','qShoeFrog')]};
 case 'T5':return {name:'colors',prompt:'chooseColor',hint:'说个颜色，让小花开出来',items:talkPaint[s.pair].map(([k,c,w,m,paint])=>({...one(k,c,w,m),paint}))};
 case 'T6':return {name:'sleep',prompt:'PJ',hint:'轻轻跟小兔说晚安',items:[one('sleep','跟小兔说晚安','Good night','sleep','t-lamp','nightBunny')]};
 }
}
function startTalk(g,badge){
 const info=g.story,s={pair:0,seen:new Set(),flowers:[],quiet:false};
 g.talk=true;app.dataset.place='talk';world.setAttribute('aria-label','说英语 · '+info.title);
 const scene=g.scene;scene.classList.add('talk-scene');g.bg(info.back,'talk-back');
 badge.replaceChildren();
 const head=button('换个场景',openTalkBook,'talk-title',badge,talkIcon+'<span>'+info.title+'</span><i></i>');
 head.setAttribute('aria-haspopup','dialog');badge.classList.add('talk-badge');
 const stage=make('div','talk-stage',scene);
 const speech=make('div','talk-bubble',scene);
 const state=make('div','talk-state',speech);
 const cue=make('div','talk-cue',speech);cue.setAttribute('aria-live','polite');
 const guide=make('p','talk-guide',speech);
 const dock=make('nav','talk-dock',scene);dock.setAttribute('aria-label','开口说选项');
 const help=button('听示范',()=>{
  if(!options.sound){options.sound=true;savePrefs();Sound.unlock();syncTools()}
  model();
 },'talk-help',dock,icon('sound')+'听示范');
 const lead=button('我先说',()=>{s.quiet=!s.quiet;begin()},'talk-lead-toggle',dock);
 const swap=button('换一组',()=>{changePair();begin()},'talk-swap',dock,mixArrow+'换一组');
 const mic=info.voice&&canSenseVoice()?button('家长开启声音感应',toggleMic,'talk-mic',dock):null;
 const end=button('再玩一次',()=>{reset();begin()},'talk-restart',dock,icon('replay')+'再玩一次');
 const more=button('换个场景',openTalkBook,'talk-next',dock,talkIcon+'换个场景');
 let turn,version=0,meter,phase='ask',resultLine,job,idle,arming,waitTime;
 const live=()=>g.live()&&!play.stopSoon;
 const current=token=>token===version&&live();
 const setPhase=value=>{phase=scene.dataset.phase=value};
 const active=()=>phase==='ask'||phase==='example'||phase==='wait';
 function changePair(){s.pair=(s.pair+1)%(g.id==='T2'?talkFood.length:talkPaint.length)}
 function reset(){
  if(g.id==='T2')changePair();
  s.fruit=null;s.going=false;s.popped=false;s.flowers=[];
  scene.classList.remove('dark','rolling');
 }
 function micStatus(){
  if(!mic)return;
  const m=meter?.active?'关闭感应':meter?'取消开启':'声音感应';
  mic.innerHTML=talkMic+'<span>'+m+'</span>';
  mic.setAttribute('aria-label',meter?m:'家长开启声音感应');
  mic.setAttribute('aria-pressed',String(!!meter?.active));
 }
 function release(){
  meter?.close();meter=null;micStatus();scene.classList.remove('hearing');
 }
 function cancel(){
  version++;g.drop(job);g.drop(idle);g.drop(arming);g.drop(waitTime);
  meter?.disarm();scene.classList.remove('hearing');Sound.stop();
  return version;
 }
 g.stopTalk=()=>{cancel();release()};
 g.cleanupFns.push(g.stopTalk);
 g.resumeTalk=()=>{
  if(!live())return;
  if(phase==='end'){showEnd();return}
  if(phase==='result'){advance();return}
  begin();
 };
 function toggleMic(){
  if(!live())return;
  if(meter){release();if(phase==='wait')ready(version);return}
  if(!active())return;
  parentGate(false,()=>{
   const p=panel('声音感应','gate-panel talk-permission',unfreeze);
   make('p','',p).textContent='七仔停下来时，出声就能让画面动起来。只检测音量变化，分不清谁在说话，也听不懂单词。电视声也可能触发。';
   make('p','',p).textContent='只在本机处理，不录音、不上传。仅本场有效，暂停、离开或等待过久会关闭。随时可点「关闭感应」。';
   const row=make('div','action-row',p);
   button('只用点按',unfreeze,'secondary',row);
   button('本场开启',async()=>{
    if(document.hidden||game!==g||!play.paused)return;
    if(!options.sound){options.sound=true;savePrefs()}
    Sound.unlock();unfreeze();
    if(!live())return;
    const instance=Sound.talkMeter(()=>{
      if(meter!==instance)return;
      release();if(phase==='wait')ready(version);
      toast('声音感应已关闭，可以点图继续。');
    });
    meter=instance;micStatus();
    try{
     if(!await instance.open()||meter!==instance||!live())return;
     micStatus();if(phase==='wait')ready(version);
    }catch{
     if(meter!==instance)return;
     release();toast('没有打开麦克风，仍可点图继续。');
    }
   },'primary',row);
   if(!options.sound)make('p','hint',p).textContent='开启时也会打开游戏声音。';
  },'请家长确认是否允许本场使用麦克风。也可以一直点图玩。');
 }
 function text(line){
  cue.textContent=options.labels?line:'';
  cue.lang='en';
 }
 g.drawCaption=(line,english)=>{if(line&&english)text(line)};
 function menus(){
  const finish=phase==='end';
  help.hidden=lead.hidden=finish;
  swap.hidden=finish||!['fruit','colors'].includes(turn.name);
  if(mic){mic.hidden=finish;mic.disabled=phase==='result'&&!meter}
  more.hidden=end.hidden=!finish;
  help.disabled=lead.disabled=swap.disabled=phase==='result';
  lead.innerHTML=talkIcon+'<span>'+(s.quiet?'一起说':'我先说')+'</span>';
  lead.setAttribute('aria-label',s.quiet?'切回一起说':'我先说');
 }
 function hear(id){return g.say(id,'talk')}
 function begin(repeat=false){
  if(!live())return;
  const token=cancel();turn=talkTurn(g.id,s);
  Sound.prepareEnglish(turn.prompt,...turn.items.map(it=>it.model),...turn.items.map(it=>it.reply));
  setPhase('ask');menus();paint();
  state.textContent=s.quiet?'我先说':'听七仔';
  guide.textContent=turn.hint;
  text('');
  if(!options.sound||s.quiet&&!repeat){ready(token);return}
  const demo=!s.seen.has(lesson())&&!repeat;
  const speak=async()=>{
    if(turn.prompt)await hear(turn.prompt);
    if(!current(token))return;
    if(demo){model();return}
    ready(token);
  };
  if(!turn.prompt&&repeat){model();return}
  speak();
 }
 function lesson(){return turn.items.map(x=>x.model).join('/')}
 async function model(){
  if(!live()||!active())return;
  const token=cancel();setPhase('example');
  state.textContent='听示范';guide.textContent=turn.items.length===1?'听完试一试，点图也可以':'选你喜欢的那一个';
  for(const item of turn.items){
   const b=$('[data-say="'+item.key+'"]',stage);b.classList.add('showing');
   await hear(item.model);
   b.classList.remove('showing');
   if(!current(token))return;
  }
  s.seen.add(lesson());
  if(turn.name==='go'&&!s.quiet)await hear('sayReady');
  if(current(token))ready(token);
 }
 function ready(token){
  if(!current(token))return;
  setPhase('wait');state.textContent=s.quiet?'我先说':'轮到你啦';
  guide.textContent=turn.hint;
  text(turn.items.map(x=>x.word).join('  /  '));
  g.drop(arming);g.drop(waitTime);g.drop(idle);
  if(meter?.active){
   state.textContent='准备听啦';
   if(!meter.arm(()=>choose(turn.items[0],token)))return;
   arming=g.after(320,()=>{scene.classList.add('hearing');state.textContent='出声就动'});
   waitTime=g.after(14000,()=>{release();state.textContent='轮到你啦';guide.textContent='感应已停，点图也可以'});
  }
  idle=g.after(5600,()=>{
   if(!current(token))return;
   guide.textContent=meter?.active?'说一声，或轻点画面':'点图也可以，想听就点「听示范」';
   if(!s.quiet)wink(help,'pop',430);
  });
 }
 function choose(item,token=version){
  if(!current(token)||!active())return;
  const t=cancel();setPhase('result');menus();
  const selected=$('[data-say="'+item.key+'"]',stage);
  for(const b of $$('[data-say]',stage)){b.disabled=true;b.classList.remove('showing')}
  selected.classList.add('picked');
  resultLine=item.reply;state.textContent='七仔回应';guide.textContent='';text(LINES[resultLine][1]);
  action(item,selected);g.burst(selected);
  respond(t);
 }
 // 动作即时发生。重听会重新计时，不重复送餐、种花或切换车灯。
 function respond(t){
  const min=turn.name==='go'?1650:turn.name==='pop'?1100:2100;
  let elapsed=false,spoken=false;
  const next=()=>{if(current(t)&&elapsed&&spoken)advance()};
  Promise.resolve(hear(resultLine)).then(()=>{spoken=true;next()});
  job=g.after(min,()=>{elapsed=true;next()});
  idle=g.after(4900,()=>{if(current(t))advance()});
 }
 function advance(){
  if(!live())return;
  if(s.finished){s.finished=false;showEnd()}else begin();
 }
 function showEnd(){
  cancel();release();setPhase('end');menus();state.textContent='一起玩过啦';
  text(LINES[resultLine][1]);guide.textContent=info.off;
 }
 g.repeat=()=>{
  if(!live())return;
  if(active()){begin(true);return}
  if(phase==='result'){respond(cancel());return}
  if(resultLine)hear(resultLine);
 };
 function part(art,css,parent=stage){return img(art,'talk-prop '+css,parent)}
 function paint(){
  stage.replaceChildren();scene.dataset.turn=turn.name;
  const hero=(art='t-wave')=>part(art,'talk-panda');
  switch(g.id){
   case 'T1':
    hero();
    make('span','talk-light',stage).innerHTML=childImage('t-light')+'<i></i>';
    break;
   case 'T2':
    hero('q-eater');if(s.fruit)part('t-'+s.fruit,'talk-gift');break;
   case 'T3':
    if(!s.popped)part('t-duck','talk-duck');
    break;
   case 'T4':{
    const body=make('span','panda-seat talk-sitter',stage);
    img('q-slipperpanda','object',body);
    make('span','inside-sitter',body);break;
   }
   case 'T5':
    hero('t-point');
    for(const [i,color] of s.flowers.entries())flower(i,color);
    break;
   case 'T6':break;
  }
  for(const [i,item] of turn.items.entries()){
   const b=button(item.label+' '+item.word,()=>choose(item),'talk-object '+(turn.items.length===1?'solo':i?'right':'left'),stage,
     (item.paint?talkFlower(item.paint):childImage(item.art))+'<span lang="en">'+item.word+'</span>');
   b.dataset.say=item.key;
  }
 }
 function flower(i,paint){
  const el=make('span','planted-flower',stage);el.innerHTML=talkFlower(paint);el.style.setProperty('--index',i);return el;
 }
 function action(item,selected){
  const k=item.key;
  switch(g.id){
   case 'T1':
    s.going=k==='go';scene.classList.toggle('rolling',s.going);
    Sound.fx(s.going?'motor':'horn');break;
   case 'T2':
    if(k==='done'){s.finished=true;$('.talk-panda',stage).src=imageSrc('t-wave');$('.talk-gift',stage)?.remove()}
    else{
     if(k!=='more')s.fruit=k;
     const gift=$('.talk-gift',stage)||part('t-'+s.fruit,'talk-gift');
     wink(gift,'talk-serve',1200);
    }
    break;
   case 'T3':
    s.popped=k==='pop';Sound.fx('plop');
    if(s.popped){
      selected.firstChild.style.visibility='hidden';
      for(let i=0;i<8;i++){
       const bubble=part('t-bubble','tiny-bubble');
       bubble.style.setProperty('--a',(i*45)+'deg');
      }
    }else{
     for(let i=0;i<3;i++)part('t-bubble','fresh-bubble fresh-'+i);
    }
    break;
   case 'T4':{
    const feet=$('.inside-sitter',stage);
    for(const side of ['first','second'])img('q-'+k+'on','wearing '+side,feet);
    Sound.fx(k==='duck'?'quack':'croak');s.finished=true;break;
   }
   case 'T5':
    wink(flower(s.flowers.length,item.paint),'talk-bloom',800);s.flowers.push(item.paint);
    changePair();if(s.flowers.length===4)s.finished=true;break;
   case 'T6':
    scene.classList.add('dark');s.finished=true;break;
  }
 }
 micStatus();begin();
}
