'use strict';
/* 自由场景、听音游戏与词图册共用一个可暂停的回合。只存孩子的选择，重绘时不复制定时器或音源。 */
const ROOM_GAMES={},EXTRA_GAMES={};
const EXTRA_LABELS={
 E:['拼造型','搭高高','t-roof','t-block'],
 F:['接送','开小车','t-bus','t-sidecar']
};
const phones=typeof svg==='function'?svg('<path d="M4 18v-2a12 12 0 0 1 24 0v2"/><rect x="3" y="15" width="7" height="12" rx="3" fill="#ffcf63"/><rect x="22" y="15" width="7" height="12" rx="3" fill="#ffcf63"/>'):'';
const mixArrow=typeof svg==='function'?svg('<path d="M6 12a11 11 0 0 1 19-3l2 3m-7 .5h7v-7M26 20a11 11 0 0 1-19 3l-2-3m7-.5H5v7"/>'):'';
const paw=typeof svg==='function'?svg('<g fill="currentColor" stroke-width=".6"><ellipse cx="6" cy="12" rx="3" ry="4"/><ellipse cx="13" cy="7" rx="3" ry="4"/><ellipse cx="21" cy="8" rx="3" ry="4"/><ellipse cx="27" cy="14" rx="3" ry="4"/><path d="M10 17q5-7 11 0c11 10 3 14-4 11-11 3-17-2-7-11"/></g>'):'';
const shuffled=values=>{
 const a=[...values];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
};
function tokenPicture(parent,k){
 if(k==='rain'){
  parent.innerHTML=svg('<path d="M16 2Q6 15 6 20a10 10 0 1 0 20 0Q26 15 16 2" stroke="#509fd3" fill="#78ceed" stroke-width="1"/><path d="M10 21q0 4 4 5" stroke="white" stroke-width="2"/>');return;
 }
 if(k==='nose'){
  parent.innerHTML=svg('<ellipse cx="16" cy="15" rx="14" ry="13" fill="#fff4dd" stroke="#bc7950" stroke-width="1"/><g fill="#67432b" stroke="none"><ellipse cx="8.5" cy="10.5" rx="3" ry="4"/><ellipse cx="23.5" cy="10.5" rx="3" ry="4"/><path d="M10 16q1-4 6-4t6 4q-1 5-6 5t-6-5"/></g><path d="M12 22q4 5 8 0" stroke="#915733" stroke-width="1"/><path d="M13 15h2" stroke="#f3dfbc" stroke-width="1.6"/>');return;
 }
 if(k==='sock'){img('t-sock','pair-a',parent);img('t-sock','pair-b',parent);return}
 img(pictureKey(k),'',parent);
}
const roomFirst={
 A:['see_fish','see_frog','swimDuck'],B:['rainfall','do_can'],C:['order_apple','share'],
 D:['hatOff'],E:['makeHouse','one'],F:['busPond','depart','redStop'],G:['hearBeat'],H:['draw'],I:['toward'],J:['nightBunny','do_blanket']
};
function startRoom(g,s,badge){
 g.room=g.story;g.key=g.id[0];g.panelMode=s.panelMode||'play';
 app.dataset.place='room';world.classList.add('room-world');
 g.scene.classList.add('room','place-'+g.key);
 g.scene.dataset.mode=g.panelMode;
 badge.replaceChildren();
 const jump=button('打开'+g.room.title+'和其他场景',()=>openBook(g.key),'place-name',badge,bookImage+'<span>'+g.room.title+'</span><i></i>');
 jump.setAttribute('aria-haspopup','dialog');
 const dock=make('nav','room-dock',world);
 dock.setAttribute('aria-label','玩法和跟读');
 g.switchTo=mode=>{
  if(!g.live())return;
  s.panelMode=mode;
  Sound.fx('flip');
  openGame(g.id,false,s);
 };
 const listen=g.panelMode==='listen';
 const playHere=g.panelMode==='play';
 button(playHere?'听听找找':'回去自由玩',()=>g.switchTo(playHere?'listen':'play'),'dock-mode',dock,playHere?phones+'听听找找':paw+'自由玩');
 const phrase=button('重听提示',()=>{if(!options.sound){options.sound=true;savePrefs();Sound.unlock();syncTools()}g.repeat()},'room-phrase',dock);
 const loud=make('span','loud',phrase);loud.innerHTML=icon('sound');
 const caption=make('span','room-caption',phrase);
 let activate=()=>g.switchTo('album');
 const action=button('图画词卡',(_,b)=>{if(g.live())activate(b)},'dock-action',dock,bookImage+'词卡');
 g.action=(label,handler,symbol=mixArrow)=>{
   action.setAttribute('aria-label',label);action.innerHTML=symbol+'<span>'+safe(label)+'</span>';
   activate=handler;return action;
 };
 g.word=null;
 g.drawCaption=(line,english)=>{
  const word=WORDS[g.word];
  caption.lang=english?'en':'zh';
  caption.textContent=options.labels&&line?line:!options.labels?'再听一遍':word?
    (options.language==='zh'?word[0]:options.language==='en'?word[1]:word[1]+' · '+word[0]):'再听一遍';
  phrase.classList.toggle('reading',!!line);phrase.setAttribute('aria-label','再听一遍 '+caption.textContent);
 };
 g.drawCaption('');
 s.heard??={};
 let spokenAt=-Infinity,queued;
 // 快速连碰时每次都回应动作。正在念的短词留出时间，后面只读最后选择的那件。
 g.tell=(id,key=null,mode='both',force=false)=>{
   if(!g.live()||play.stopSoon)return;
   g.drop(g.askTimer);g.askTimer=null;g.drop(queued);g.word=key;
   g.utterance=[id,key,mode];g.prompt=id;
   const go=()=>{
     spokenAt=performance.now();g.say(id,mode);
     if(!options.sound)g.drawCaption(LINES[id]?.[options.language==='zh'?0:1],options.language!=='zh');
   };
   const left=spokenAt+1350-performance.now();
   if(!force&&Sound.talking&&left>0){
    const replace=()=>{
     if(!Sound.talking||performance.now()>=spokenAt+1350){go();return}
     queued=g.after(54,replace);
    };
    queued=g.after(46,replace);
   }else go();
 };
 g.nameIt=(k,follow='do_'+k,showAction=false)=>{
   const n=s.heard[k]||0;s.heard[k]=n+1;
   g.tell(showAction||n%2?follow:'see_'+k,k);
 };
 g.repeat=()=>{if(g.repeatMission?.())return;if(g.review){g.review();return}if(g.utterance)g.tell(...g.utterance,true);else g.tell(g.prompt||'P'+g.key)};
 g.use=(key,rect,fn,cfg={})=>{
   const {sprite=pictureKey(key),label=WORDS[key]?.[0]||key,cls='',...args}=cfg;
   const el=g.target(label,sprite,...rect,(el,e,d)=>{fn(el,d,e);g.didTouch?.(el)},'play-toy '+cls,{noHint:true,rapid:true,...args});
   el.dataset.toy=key;return el;
 };
 g.suggest=el=>{g.focus=el;g.idle()};
 g.intro=(id='P'+g.key,el=null)=>{
   g.prompt=id;g.utterance=[id,null,'both'];g.suggest(el);
   Sound.preload(id);
   g.askTimer=g.after(220,()=>g.tell(id));
 };
 if(playHere){
   const roomLines=g.room.words.map(k=>'see_'+k);
   Sound.prepare(...nearbyLines(g.id),...roomLines);
 }else if(!listen){
   Sound.prepare(...g.room.words.flatMap(k=>['see_'+k,'do_'+k]));
 }
 if(listen)listenRoom(g,s);
 else if(!playHere)pictureAlbum(g,s);
 else {
   const optional=EXTRA_GAMES[g.key];
   if(optional){
     const [on,off,pic,fallback]=EXTRA_LABELS[g.key];
     const label=s.extra?off:on;
     const change=button(label,()=>{
       s.extra=!s.extra;g.switchTo('play');
     },s.extra?'room-coach leave-extra':'visit-extra',tools,
       (s.extra?icon('back'):'')+childImage(s.extra?fallback:pic)+'<span>'+label+'</span>');
     change.setAttribute('aria-pressed',String(!!s.extra));
     if(s.extra){optional(g,s);return}
   }
   ROOM_GAMES[g.key](g,s);addCompanion(g,s);
 }
}
function pictureAlbum(g,s){
 g.bg(SCENES[g.key].art);
 const panel=make('section','word-page',g.scene);
 const head=make('h2','',panel);head.textContent='点一下听名字，再点一下听短句';
 const grid=make('div','word-pics',panel);
 grid.dataset.size=g.room.words.length;
 for(const k of g.room.words){
   const [zh,en]=WORDS[k];
   const cell=button(zh+' '+en,(_,b)=>{
     $$('.chosen',grid).forEach(el=>el.classList.remove('chosen'));
     b.classList.add('chosen');wink(b.firstChild,'pop');
     g.tell(s.lastCard===k?'do_'+k:'see_'+k,k);
     s.lastCard=s.lastCard===k?null:k;
   },'picture-cell',grid);
   cell.dataset.word=k;tokenPicture(make('span','token',cell),k);
   if(options.language!=='zh')make('strong','',cell).textContent=en;
   if(options.language!=='en')make('small','',cell).textContent=zh;
 }
 g.action('找一找',()=>g.switchTo('listen'),phones);
 g.intro('pickCard');
}
function listenRoom(g,s){
 g.bg(SCENES[g.key].art);
 const board=make('section','listen-board',g.scene);
 const row=make('div','listen-header',board);
 const intro=make('h2','',row);intro.textContent='听听找找';
 const progress=make('div','listen-count',row);
 const tray=make('div','listening-cards',board);
 const footer=make('div','listen-hint',board);
 const line=make('span','',footer);
 const draw=()=>{
   const deck=s.deck;
   row.hidden=false;progress.replaceChildren();tray.replaceChildren();footer.hidden=false;g.locked=false;
   for(let i=0;i<3;i++){
     const bud=make('i',i<deck.index?'picked':'',progress);
     bud.innerHTML=icon('flower');
   }
   progress.setAttribute('aria-label','已找到 '+deck.index+' 个');
   if(deck.index===3){
     g.review=null;g.suggest(null);g.locked=false;g.tell('doneThree',null,'both',true);
     intro.textContent='三个都找到啦';footer.hidden=true;
     const controls=make('div','listen-again',tray);
     button('再找一组',()=>{s.deck=null;newSet()},'next-set',controls,mixArrow+'再找一组');
     button('自由玩',()=>g.switchTo('play'),'go-free',controls,paw+'自由玩');
     return;
   }
   const key=deck.order[deck.index];
   Sound.prepare('find_'+key,...deck.order.flatMap(k=>['see_'+k,'find_'+k]));
   let missJob;
   const ask=()=>{
     line.textContent=options.labels?LINES['find_'+key][options.language==='zh'?0:1]:'';
     g.tell('find_'+key,null,'both',true);
     g.suggest(correct);
     if(!options.sound)g.guide();
   };
   g.review=()=>{if(!g.locked){g.drop(missJob);ask()}else if(g.utterance)g.tell(...g.utterance,true)};
   let correct;
   for(const k of deck.positions){
     const b=button(WORDS[k].join(' '),()=>{
       if(!g.live()||g.locked)return;
       g.drop(missJob);
       wink(b,'pop');
       if(k!==key){
         Sound.fx('tap');line.textContent=options.labels?WORDS[k][options.language==='zh'?0:1]:'';
         g.tell('see_'+k,k,'natural',true);
         g.suggest(correct);
         missJob=g.after(1350,()=>g.whenSpoken('see_'+k,()=>{
           if(!g.locked&&g.prompt==='see_'+k){ask();g.guide()}
         }));return;
       }
       g.locked=true;g.suggest(null);
       b.classList.add('won');Sound.fx('chime');g.burst(b);
       progress.children[deck.index].classList.add('picked');
       line.textContent=options.labels?WORDS[k][options.language==='zh'?0:1]:'';
       g.tell('see_'+k,k,'natural',true);deck.index++;
       g.after(options.sound?1340:800,()=>g.whenSpoken('see_'+k,draw));
     },'listen-tile',tray);
     b.dataset.word=k;
     tokenPicture(make('span','token',b),k);
     if(k===key)correct=b;
   }
   intro.textContent='听听找找';ask();
 };
 function newSet(){
   const group=[];s.wordQueue??=[];
   while(group.length<3){
    if(!s.wordQueue.length)s.wordQueue=shuffled(g.room.words.filter(k=>!group.includes(k)));
    const k=s.wordQueue.shift();if(!group.includes(k))group.push(k);
   }
   s.deck={order:group,positions:shuffled(group),index:0};draw();
 }
 if(!s.deck||s.deck.index>=3)newSet();else draw();
 g.action('图画词卡',()=>g.switchTo('album'),bookImage);
}

// 陪玩路线用实际动作推进，家长或孩子随时能退出。路线不替代自由触摸，也不计作短故事。
const MISSIONS={
 A:[
  [['.pond-leaf','liftLeaf'],['duck','swimDuck'],['fish','fish'],['bubble','find_bubble']],
  [['frog','find_frog'],['turtle','find_turtle'],['boat','find_boat'],['crab','find_crab']]
 ],
 B:[
  [['can','PB'],['cloud','moveCloud'],['sun','letItBloom'],['bee','find_bee']],
  [['wind','B3ask'],['butterfly','find_butterfly'],['cloud','moveCloud'],['flower','B4ask']]
 ],
 C:[
  [['.picnic-food:not(.picked-fruit)','findFood'],['panda','feedPanda'],['.dock-action','foodNext']],
  [['.picnic-food:not(.picked-fruit)','findFood'],['basket','find_basket'],['.picnic-food:not(.picked-fruit)','findFood'],['panda','feedPanda']]
 ],
 D:[
  [['hat','find_hat'],['glasses','find_glasses'],['nose','find_nose'],['bow','find_bow']],
  [['sunhat','find_sunhat'],['sock','find_sock'],['boots','find_boots']]
 ],
 E:[
  [['.block-choice[data-toy=blue]','find_blue'],['.block-choice[data-toy=red]','find_red'],['.block-choice[data-toy=triangle]','find_triangle'],['.topple','pushDown']],
  [['.block-choice[data-toy=circle]','find_circle'],['.block-choice[data-toy=star]','find_star'],['.dock-action','countIn'],['.topple','pushDown']]
 ],
 F:[
  [['.garage-choice[data-toy=bus]','find_bus'],['light','find_light'],['light','turnLight'],['plane','find_plane']],
  [['.garage-choice[data-toy=bike]','find_bike'],['.dock-action','do_bike'],['.garage-choice[data-toy=train]','find_train'],['.faster','blueCar']]
 ],
 G:[
  [['drum','find_drum'],['smallDrum','find_smallDrum'],['drum','find_drum'],['.dock-action','hearBeat']],
  [['shaker','find_shaker'],['tamb','find_tamb'],['xylo','do_xylo'],['.dock-action','hearBeat']]
 ],
 H:[
  [['[data-paint=stamp]','find_stamp'],['canvas','stampNow'],['[data-paint=star]','find_star'],['canvas','paintStar']],
  [['[data-paint=blueColor]','blueCrayon'],['canvas','draw'],['[data-paint=bug]','find_bug'],['canvas','stampNow']]
 ],
 I:[
  [['ball','toward'],['ball','rollBack'],['flower','I4ask'],['.dock-action','moreHugs']],
  [['bird','find_bird'],['butterfly','find_butterfly'],['panda','find_panda'],['bear','find_bear']]
 ],
 J:[
  [['brush','do_brush'],['blanket','moveBlanket'],['lamp','J4ask']],
  [['moon','find_moon'],['star','find_star'],['book','tapBook'],['.page-turn','readNext']]
 ]
};
function addCompanion(g,s){
 const routes=MISSIONS[g.key];
 const coach=button('跟七仔一起玩',()=>toggle(),'room-coach',tools,childImage('t-wave')+'<span>一起玩</span>');
 let pending,glow,chain=null;
 const find=selector=>selector.match(/^[A-Za-z]+$/)&&selector!=='canvas'?'[data-toy="'+selector+'"]':selector;
 function clearFocus(){
  g.drop(pending);g.suggest(null);glow?.classList.remove('helper-target');glow=null;
 }
 function resetChip(){
   coach.classList.remove('in-mission');coach.innerHTML=childImage('t-wave')+'<span>一起玩</span>';coach.setAttribute('aria-label','跟七仔一起玩');
 }
 function toggle(){
   if(!g.live())return;
   clearFocus();
   if(chain){chain=null;resetChip();g.tell('playOn');return}
   const i=(s.routeIndex||0)%routes.length;s.routeIndex=(i+1)%routes.length;
   chain={items:routes[i],i:0};
   Sound.prepare(...chain.items.map(item=>item[1]),'allDone');
   coach.classList.add('in-mission');coach.setAttribute('aria-label','结束引导，自由玩');Sound.fx('flip');
   advance();
 }
 function advance(){
   clearFocus();if(!chain||!g.live())return;
   if(chain.i===chain.items.length){
     chain=null;resetChip();g.burst(coach);Sound.fx('chime');g.tell('allDone');return;
   }
   let [target,id]=chain.items[chain.i];
   const prep=g.preparePrompt?.(target,id);
   if(prep){target=prep[0];id=prep[1]}
   const selector=find(target);
   const el=$(selector,world);
   if(!el||el.disabled||el.classList.contains('hidden-friend')){
    chain.i++;advance();return
   }
   chain.current=el;chain.selector=selector;chain.id=id;
   coach.innerHTML=childImage('t-wave')+'<span>'+String(chain.i+1)+' / '+chain.items.length+'</span>'+icon('close');
   glow=el;glow.classList.add('helper-target');g.suggest(el);g.tell(id,el.dataset.toy||null,'both',true);
   if(!options.sound&&el.tagName!=='CANVAS')g.guide();
 }
 function record(el){
   if(!chain||!g.live()||!chain.current)return;
   if(el!==chain.current&&!el.matches(chain.selector)){
    if(!chain.current.isConnected){advance();return}
    g.drop(pending);
    if(chain.current.disabled||chain.current.classList.contains('hidden-friend'))pending=g.after(500,advance);
    else {
     g.suggest(chain.current);
     pending=g.after(3600,()=>{if(chain?.current)g.tell(chain.id,chain.current.dataset.toy||null)});
    }
    return;
   }
   clearFocus();chain.i++;chain.current=null;g.burst(el);
   const ready=()=>{if(!chain)return;if((g.playingBack?.()||g.speaking&&g.lastLine===g.prompt)&&options.sound){pending=g.after(115,ready);return}advance()};
   pending=g.after(options.sound?1260:510,ready);
 }
 g.inMission=()=>!!chain;
 g.endMission=()=>{if(chain){clearFocus();chain=null;resetChip()}};
 g.repeatMission=()=>{
  if(!chain?.current||!chain.current.isConnected)return false;
  g.drop(pending);g.suggest(chain.current);g.tell(chain.id,chain.current.dataset.toy||null,'both',true);
  return true;
 };
 g.didTouch=record;
 const click=e=>{
   const el=e.target.closest('button,canvas');if(!el||el===coach||el.classList.contains('target'))return;
   record(el);
 };
 world.addEventListener('click',click);g.cleanupFns.push(()=>world.removeEventListener('click',click));
}
