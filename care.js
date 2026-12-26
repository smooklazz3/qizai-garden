'use strict';
const CARE_VIEWS={};
const lifeWords=[
 ['勺子','Spoon','q-spoon','qWordSpoon','qMealScoop'],['杯子','Cup','q-cup','qWordCup','qDrinkSip'],
 ['围兜','Bib','q-bib','qWordBib','qMealBib'],['拖鞋','Slippers','q-duckside','qWordSlipper','qShoeWear'],
 ['小脚','Feet','q-feet','qWordFeet','qShoeCheck'],['餐巾','Napkin','q-napkin','qWordNapkin','qMealWipe'],
 ['海绵','Sponge','q-sponge','qWordSponge','qBathSoap'],['种子','Seed','q-seed','qWordSeed','qPlantDrop'],
 ['椅子','Chair','t-chair','qWordChair','qMealSit'],['锅','Pot','q-pot','qWordPot','qCookWater'],
 ['米饭','Rice','q-rice','qWordRice','qMealRice'],['南瓜','Pumpkin','q-cubes','qWordPumpkin','qCookMash'],
 ['毛巾','Towel','t-towel','qWordTowel','qHandsDry'],['玩具箱','Toy box','t-box','qWordBox','qTidyBlock'],
 ['绘本','Book','t-book','qWordBook','qTidyBook'],['水龙头','Faucet','t-tap','qWordSink','qHandsTap']
];
const wordPractice=['K1','K7','K1','K2','K2','K1','K3','K8','K2','K5','K1','K5','K6','K4','K4','K6'];
const careNext={K1:'K7',K2:'K4',K3:'K2',K4:'K8',K5:'K1',K6:'K1',K7:'K3',K8:'K9'};
const careBackground={K1:'q-mealroom',K3:'q-bathroom',K4:'floor',K5:'q-mealroom',K6:'sink',K7:'q-mealroom',K8:'meadow',K10:'paper',K11:'paper'};
const careLine=(id,language=options.language)=>LINES[id]?.[language==='zh'?0:1]||'';
const stepWait=ms=>reduce()?Math.min(100,ms):ms;
function careLink(parent,id,fn,cl='care-link',label=CARE[id][0],pic=CARE[id][1]){
 const b=button(label,fn,cl,parent,childImage(pic)+'<span>'+safe(label)+'</span>');
 b.dataset.care=id;
 return b;
}
function carePicture(parent,number,d){
 if(number===3&&d.drawing){
  const frame=make('span','personal-frame',parent),pic=make('img','',frame);pic.alt='我的画';pic.src=d.drawing;
 }else img('q-picture'+number,'object',parent);
}
function todayPlant(d){
 const p=d.pot;
 return p?(p.stage<3?['q-soil','q-sprout','q-bud'][p.stage]:flowerPics[p.flower]):
  d.display!==-1?flowerPics[d.display]:'q-soil';
}
function displayShoe(id,d=Growth.open()){return id==='K2'&&d.shoes?'q-'+d.shoes+'side':id==='K1'?'q-'+d.food:CARE[id][1]}
function careBadge(i){return childImage(emblems[i][2])+'<span>'+emblems[i][1]+'</span>'}
// 在前一动作仍可见时，先取下一步需要的插画。尤其是手、勺子和鞋，不能只取空勺或空鞋。
// 不等所有文件到齐再进场，也不提前下载孩子没选的整套活动。
function prepareCareArt(id,s){
 const arms=['q-body','q-upper','q-fore','q-restpaw','q-hold'];
 const washing=['q-paws','q-bubbles','q-backs','t-tap','t-soap'];
 let names;
 switch(id){
  case 'K0':names=['q-slipperpanda','q-bathroom','q-paws','q-body','q-upper','q-fore','q-restpaw','q-mealroom','q-duckopen','q-frogside','q-spoon','q-bib','q-hold','q-grip'];break;
  case 'K1':names=[...washing,'t-chair','t-dress','q-slipperpanda',...arms,'q-spoon','q-grip','q-grip'+s.food,'q-'+s.food,'q-bib','q-tray','q-napkin','t-bowl'];break;
  case 'K2':names=['t-chair','t-dress','q-slipperpanda','q-duckopen','q-duckon','q-frogopen','q-frogon','t-star','t-daisy'];break;
  case 'K3':names=['q-sponge','t-soap','q-dipper','t-duck','t-towel'];break;
  case 'K5':names=['q-pan','q-pot','q-grains','q-cubes','q-jug','q-lid','q-masher','q-spoonrice','q-spoonmash','q-spoon','t-bowl'];break;
  case 'K6':names=[...washing,'t-towel'];break;
  case 'K7':names=[...arms,'q-cup'];break;
  case 'K8':names=['q-soil','q-seed','q-shovel','t-can','t-sun','t-moon'];break;
  case 'K11':names=[lifeWords[(s.index+1)%lifeWords.length][2]];break;
 }
 if(names)warm(names);
}
function startCare(g,s,badge){
 g.care=true;g.counted=true; // 和自由玩相同，只计时间，不扣短故事名额。
 const id=g.id,detail=routines.includes(id),hub=id==='K0',folder=['K9','K10','K11'].includes(id);
 app.dataset.place='care';world.classList.add('care-world');g.scene.classList.add('care-view');
 badge.replaceChildren();badge.classList.add('care-name');
 const go=(to,reset=false,extra=null)=>{if(g.live()){Sound.fx('flip');openGame(to,reset,extra)}};
 if(!hub){
  const house=button('回到七仔的家',()=>go('K0',true),'tool care-back',tools,childImage('q-cottage'));
  house.dataset.side='left';$('.tool.home',tools).after(house);
 }
 make('span','care-title',badge).textContent=g.story.title;
 const stage=make('div','care-stage',g.scene);
 const layer=make('div','care-space',stage);g.targetBox=layer;
 const bar=make('nav','care-footer',stage);
 const bg=make('div','backdrop life-bg',g.scene);g.scene.prepend(bg);
 const isHouse=!careBackground[id];
 const sceneNameFor=()=>isHouse?(vertical.matches?'q-upright':'q-familyroom'):id==='K6'?sceneName('sink'):careBackground[id];
 const backdrop=src=>{bg.style.backgroundImage='url("'+imageSrc(src)+'")';bg.dataset.bg=src};
 backdrop(sceneNameFor());
 if(detail){
  s.step??=0;s.solo??=false;
  if(id==='K8')s.solo=false;
 }
 let day=gardenDay(),serial=0;
 const stopInvitation=()=>{g.drop(g.invitation);g.invitation=null};
 const touched=()=>{if(g.live())stopInvitation()};
 if(hub){app.addEventListener('pointerdown',touched,true);g.cleanupFns.push(()=>app.removeEventListener('pointerdown',touched,true))}
 const intro=()=>{
  if(!g.live()||!g.prompt||play.stopSoon)return;
  g.say(g.prompt,'both');
 };
 g.repeat=()=>{if(g.live()&&!play.stopSoon){stopInvitation();if(s.solo&&!g.done)c.help();intro()}};
 // 自绘的字幕条与无障碍重播按钮共用一句台词。
 g.drawCaption=(line,english)=>{
   const live=$('.care-phrase span',stage);
   if(live&&options.labels&&line){live.textContent=line;live.lang=english?'en':'zh'}
 };
 function footer(line,i,total){
  bar.className='care-footer lesson-footer';bar.setAttribute('aria-label','生活练习提示');
  if(total>1){
   const p=make('div','care-progress',bar);p.setAttribute('aria-label','第 '+i+' 步，共 '+total+' 步');
   for(let j=1;j<=total;j++)make('i',j<i?'passed':j===i?'now':'',p);
  }
  const b=button('重听这一步',()=>{
    if(!options.sound){options.sound=true;savePrefs();Sound.unlock();syncTools()}
    g.repeat();
  },'care-phrase',bar,icon('sound')+'<span>'+safe(options.labels?careLine(line):'再听一遍')+'</span>');
  if(s.solo&&!g.done){
   b.classList.add('independent');
   button('看示范',()=>{c.help();intro()},'care-show',bar,icon('hand')+'<span>看示范</span>');
  }
 }
 function guide(target){
  if(!target?.isConnected||g.done||g.locked||!g.live())return;
  const p=make('span','care-hand',target);p.innerHTML=icon('hand');
  const end=target.dropAim;
  if(end){
   const box=layer.getBoundingClientRect(),r=target.getBoundingClientRect();
   p.style.setProperty('--slide-x',box.left+end[0]*box.width/100-r.left-r.width/2+'px');
   p.style.setProperty('--slide-y',box.top+end[1]*box.height/100-r.top-r.height/2+'px');
   p.classList.add('demo-drag');
  }
  c.later(3400,()=>p.remove());
 }
 function hint(){
  if(!g.live()||g.done||g.locked||!detail||!g.focus||g.pointer)return;
  if(!s.solo){guide(g.focus);c.later(10300,hint)}
 }
 function update(){
  if(!g.live())return;
  if(g.locked){g.needsDraw=true;return}
  const newDay=gardenDay();
  if(id==='K8'&&day!==newDay&&!g.done){s.step=0;delete s.flower;delete s.stage}
  day=newDay;c.draw(true)
 }
 function recheck(){if(gardenDay()!==day)update()}
 g.onNewDay=recheck;
 const clockTick=()=>{recheck();g.after(15000,clockTick)};
 g.after(15000,clockTick);
 const onStorage=e=>{if((!e.key||e.key.startsWith('tg:growth'))&&(hub||folder||id==='K8')){if(g.live())update();else g.needsDraw=true}};
 window.addEventListener('storage',onStorage);
 const orient=()=>{g.abortDrag?.();if(g.live())update();else g.needsDraw=true};
 vertical.addEventListener?.('change',orient);
 g.cleanupFns.push(()=>{vertical.removeEventListener?.('change',orient);window.removeEventListener('storage',onStorage)});
 const resume=g.resume.bind(g);
 g.resume=()=>{resume();if(g.needsDraw||gardenDay()!==day||options.language!==g.lastLang||options.labels!==g.lastLabels)update()};
 const c={
   g,s,id,badge,layer,bar,go,backdrop,
   get portrait(){return vertical.matches},
   draw(quiet=false){
    g.needsDraw=false;g.lastLang=options.language;g.lastLabels=options.labels;
    serial++;g.locked=false;g.cool=0;g.focus=null;g.point(null);g.abortDrag?.();
    g.drop(g.askTimer);g.askTimer=null;stopInvitation();
    c.clearArms?.();layer.replaceChildren();bar.replaceChildren();bar.className='care-footer';
    $$('.care-extra',tools).forEach(b=>b.remove());
    stage.dataset.step=s.step??0;stage.classList.toggle('solo',!!s.solo);
    stage.classList.toggle('succeeded',g.done);
    backdrop(sceneNameFor());
    if(g.done){c.celebrate();return}
    this.silent=quiet;
    CARE_VIEWS[id](c,s,Growth.open());
    if(detail&&g.focus&&!s.solo)c.later(4150,hint);
   },
   later(ms,fn){const v=serial;return g.after(ms,()=>{if(v===serial)fn()})},
   art(pic,rect,cls=''){return g.art(pic,...rect,cls)},
   prompt(line,i=0,total=0,focus=null){
    g.prompt=line;g.focus=focus;
    if(i>0)footer(line,i,total);
    Sound.preload(line);
    if(!this.silent)g.askTimer=c.later(125,intro);
   },
   say(line){if(g.live()){stopInvitation();g.say(line,'both')}},
   help(){
    // 自选步骤不替孩子决定。主动要求帮助时，同时标出所有选项。
    const targets=g.focus?[g.focus]:$$('.ready[data-action]',layer);
    $$('.care-hand',layer).forEach(x=>x.remove());
    for(const target of targets){guide(target);target.classList.add('hinted')}
   },
   tap(key,pic,rect,label,fn,cls='',cfg={}){
     const b=g.target(label,pic,...rect,(el,e,d)=>{fn(el,d,e)},'care-item '+cls,{noHint:true,rapid:true,keepPrompt:true,silentTap:true,...cfg});
     b.dataset.action=key;return b;
   },
   nav(key,pic,rect,label,fn,cls=''){
     const b=this.tap(key,pic,rect,label,()=>fn(),'care-station '+cls);
     if(label)make('span','station-label',b).textContent=label;
     return b;
   },
   // 一个触点同时接受轻触、拖放和键盘。拖错时原地示范，避免把孩子困在拖拽精度上。
   act(key,pic,rect,label,to,then,cfg={}){
     const b=this.tap(key,pic,rect,label,(el,d)=>{
       // 允许手指轻微滑动。超过手指宽度才开始判断拖放目标。
       const moved=Math.hypot((d.pos.x-d.start.x)*layer.clientWidth/100,(d.pos.y-d.start.y)*layer.clientHeight/100)>24;
       if(to&&moved&&!cfg.anywhere){
        const dx=Math.abs(d.pos.x-to[0]),dy=Math.abs(d.pos.y-to[1]);
        if(dx>(cfg.tol?.[0]??17)||dy>(cfg.tol?.[1]??18)){
         move(el,...rect,300,0);Sound.fx('tap');g.focus=el;this.help();
         if(cfg.miss)this.say(cfg.miss);
         return;
        }
       }
       g.locked=true;g.drop(g.askTimer);this.uncue();
       el.classList.add('in-flight');Sound.fx(cfg.sound||'plop');
       const duration=stepWait(cfg.ms??(to?560:350));
       if(to)move(el,to[0],to[1],to[2]??rect[2],to[3]??rect[3],duration,cfg.angle||0);
       else pose(el,cfg.pose||'pop',duration);
       cfg.begin?.(el,d,duration);
       this.later(duration+(cfg.hold?stepWait(cfg.hold):0),()=>{
         if(!cfg.noSpark)g.burst(el);
         then(el,d);
       });
     },'ready '+(cfg.className||''),{drag:!!to,cancel:el=>{el.style.transition=''},move:cfg.move});
     b.dropAim=to;if(!g.focus)g.focus=b;
     if(cfg.plain)b.classList.add('subtle');
     if(!s.solo&&!cfg.plain)glints(b,2);
     return b;
   },
   uncue(){g.focus=null;g.idle();$$('.care-hand,.glints,.care-aim',layer).forEach(el=>el.remove());$$('.ready',layer).forEach(el=>el.classList.remove('ready','hinted'))},
   aim(rect,pic=null,cls=''){
    const o=this.art(pic,rect,'care-aim '+cls);return o;
   },
   next(to=s.step+1){s.step=to;this.draw()},
   finish(line,payload){
    const stamp=Growth.finish(id,payload);
    if(stamp.stale){s.step=0;delete s.flower;this.draw();return}
    g.done=true;g.locked=false;g.focus=null;g.reward=stamp;g.endLine=line;saved.delete(id);
    g.prompt=line;this.say(line);Sound.fx('chime');
    g.burst($('.care-hero',layer)||layer);
    this.later(stepWait(660),()=>this.draw());
   },
   celebrate(){
    const {newPal,newBadge,earned,leaves}=g.reward;
    const pic=id==='K8'?(s.harvest?flowerPics[s.flower]:todayPlant(Growth.open())):displayShoe(id);
    const end=make('div','care-finish',layer);
    const poster=make('div','proud',end);
    img('t-wave','proud-panda',poster);img(pic,'proud-art',poster);
    if(newPal)img(palImage(newPal),'proud-pal',poster);
    glints(poster,3);
    const title=make('strong','',end);
    title.textContent=careLine(g.endLine,options.language==='en'?'en':'zh');
    const earnedMessage=newPal?'新朋友 · '+palNames[newPal]:newBadge?emblems[Growth.level()][1]:earned?'新叶子 · '+leaves:'我又练了一次';
    const leaf=button('查看成长册',()=>go('K10',true),'care-earned',end,childImage(newPal?palImage(newPal):'t-leaf')+safe(earnedMessage));
    if(!earned)leaf.classList.add('again');
    if(Growth.note)make('small','local-message',end).textContent=Growth.note;
    bar.classList.add('care-choices');
    const plant=id==='K8',next=careNext[id];
    careLink(bar,'K0',()=>go('K0',true),'care-choice','回小屋');
    if(!plant)button('再练一次',()=>go(id,true),'care-choice',bar,icon('replay')+'<span>再练一次</span>');
    if(!plant)button('自己试试',()=>go(id,true,{solo:true}),'care-choice solo-choice',bar,icon('hand')+'<span>自己试</span>');
    else careLink(bar,'K8',()=>go('K8',true),'care-choice',s.harvest?'再种一盆':'看看花盆',s.harvest?'q-packet0':'q-sprout');
    careLink(bar,next,()=>go(next,true,id==='K6'?{washed:true,step:1}:null),'care-choice next-choice',CARE[next][0],displayShoe(next));
    if(!this.rewardHeard){
     this.rewardHeard=true;
     const voice=newPal?'qNewToy':earned?'qNewLeaf':s.solo?'qMade':'';
     if(voice)this.later(900,()=>g.whenSpoken(g.endLine,()=>{if(g.live()&&g.done&&g.lastLine===g.endLine)c.say(voice)}));
    }
   }
 };
 g.c=c;g.cleanupFns.push(()=>c.clearArms?.());
 c.draw();
 // 先让眼前的提示和图片加载。退出练习时，场景时钟会自动取消预取。
 if(id==='K1')g.after(480,()=>Sound.prepare('qMealSit','qMealToTable','qMealLift','qMealDone'));
 if(id==='K2')g.after(480,()=>Sound.prepare('qShoeSit','qShoeOther','qShoeDone'));
 prepareCareArt(id,s);
 if(hub&&Growth.note)toast(Growth.note,4200);
}

function roomArt(c,d,edit=false){
 const {g,layer}=c,v=c.portrait;
 const deco=d.space;
 const pic=edit?[v?36:34,v?21:22,v?19:15,v?13:16]:[v?39:39.7,v?22:22.8,v?22:15,v?14:16];
 const rug=[50,edit?55:69,v?68:51,edit?17:22],bell=[edit?(v?57:55):v?59:57,edit?20:v?22:19,v?11:9,edit?14:17];
 const plant=[v?79:83,v?31.6:33.3,v?19:16,v?15.4:21];
 function change(part){if(edit){c.s.part=part;c.draw(true);c.say('qRoom'+part[0].toUpperCase()+part.slice(1))}else c.go('K9',true,{part})}
 const add=(key,src,rect,name,cls='')=>c.tap(key,src,rect,name,el=>{pose(el);Sound.fx(key==='chime'?'bell':'tap');change(key)},'house-part '+cls);
 c.art('q-rug'+deco.rug,rug,'home-floor');
 const floor=c.tap('rug',null,[50,edit?58.4:74,v?38:27,edit?5:8],'换一块地毯',()=>change('rug'),'rug-touch');
 const wall=add('picture',null,pic,'换一幅画','wall-art');carePicture(wall,deco.picture,d);
 const chime=add('chime','q-chime'+deco.chime,bell,'换一个挂饰');
 if(!edit){
  const b=button('布置小屋',()=>c.go('K9',true),'decor-edit',wall.parentNode,icon('flower')+'<span>布置</span>');
  b.style.left=(pic[0]-pic[2]/2+1)+'%';b.style.top=(pic[1]+pic[3]/2-2.5)+'%';
  b.dataset.care='K9';
 }
 const k=d.pot,placed=todayPlant(d);
 const pot=c.tap('plant',placed,plant,'我的花盆',()=>c.go('K8',true),'care-station home-plant');
 pot.dataset.care='K8';
 if(!edit){
  make('span','station-label',pot).textContent=k?(k.stage===3?'开花啦':k.watered?'看花盆':'浇浇水'):'种花';
  if(!k)img('q-packet'+((d.display+1)%3),'packet-in-pot',pot);
  if(k&&!k.watered)glints(pot);
  if(k?.watered)img('t-can','today-water',pot);
 }
 if(d.display!==-1&&d.pot)c.art(flowerPics[d.display],[plant[0]-plant[2]*.66,plant[1]+plant[3]*.17,plant[2]*.53,plant[3]*.61]);
 const pal=add('pal',palImage(deco.pal),[edit?(v?66:65):v?65.5:65.8,edit?47:v?64:62,v?18:16,edit?17:v?18:22],'换一个玩偶','little-pal');
 const heroBox=[edit?45:46.5,edit?41:49,v?34.5:27,edit?30:38];
 const hero=edit?c.art('q-slipperpanda',heroBox,'panda-seat'):c.tap('panda','q-slipperpanda',heroBox,'抱抱七仔',el=>{
  pose(el,'jumping',820);g.burst(el);c.say('qHug');
  for(let i=0;i<3;i++)c.later(i*170,()=>{const h=dotAt(43+7*i,43,'heart-float',layer,1300);h.innerHTML=paw});
 },'care-hero panda-seat');
 const feet=make('span','inside-sitter',hero);
 if(d.shoes){
  for(const side of ['first','second'])img('q-'+d.shoes+'on','wearing '+side,feet)
 }
 if(edit){
  const item={picture:wall,chime,rug:floor,pal}[c.s.part];
  if(item)glints(item);
  pal.setAttribute('aria-label','选择玩偶');
 }
}
CARE_VIEWS.K0=(c,s,d)=>{
 const {g,bar,go}=c;
 roomArt(c,d);
 const v=c.portrait;
 const locations=[
   ['K5',v?15:16,v?39:39,v?22:17,19,'q-pot'],
   ['K4',v?15:16,66,v?24:18,20,'t-box'],
   ['K3',v?86:85,62,v?23:19,21,'q-sponge']
 ];
 for(const [id,x,y,w,h,pic] of locations){
   const station=c.nav(id,pic,[x,y,w,h],CARE[id][0],()=>go(id));
   station.dataset.care=id;
   if(id==='K4'){img('t-bear','in-box',station);img('t-ball','near-box',station)}
   if(id==='K3'){img('t-duck','on-foam',station);img('t-bubble','soap-bubble',station)}
   if(Growth.has(id))make('i','today-made',station).innerHTML=icon('check');
 }
 const grown=button('七仔的成长册，已有 '+Growth.score()+' 片叶子',()=>go('K10',true),'care-extra growth-chip',tools,childImage('t-leaf')+'<b>'+Growth.score()+'</b><span>成长册</span>');
 grown.dataset.care='K10';
 const words=button('生活词卡，听英文和例句',()=>go('K11',true),'care-extra vocabulary-chip',tools,bookImage+'<span>听单词</span>');
 words.dataset.care='K11';
 bar.classList.add('daily-rail');bar.setAttribute('aria-label','生活小本领');
 for(const id of ['K1','K2','K6','K7']){
   const b=careLink(bar,id,()=>go(id),'daily-choice',CARE[id][0],displayShoe(id,d));
   if(id==='K2')img(displayShoe(id,d),'companion-shoe',b);
   if(Growth.has(id))make('i','today-made',b).innerHTML=icon('check');
   if(saved.has(id))make('small','daily-resume',b).textContent='接着练';
 }
 // 只在孩子停留时发出一次邀请。不会自动进关，也不会打断另一次回应。
 const first=Growth.count()?(Growth.has('K1')?'qHappy':'qHappyAgain'):'qHome';
 const choices=['K1','K2','K6','K7','K5','K4','K3','K8'];
 const started=choices.find(k=>saved.has(k));
 const grownUp=d.pot&&!d.pot.watered;
 const next=started||(grownUp?'K8':choices.filter(k=>!Growth.has(k)).sort((a,b)=>Growth.times(a)-Growth.times(b))[0]);
 const wish=next?'qWish'+next.slice(1):'qWishAll';
 c.prompt(first);
 if(next){
   const idea=c.tap('wish',displayShoe(next,d),[v?27.5:30.3,v?41:40,12.5,11.8],LINES[wish][0],()=>go(next),'wish-cloud');
   idea.dataset.wish=next;
   if(!c.silent)g.invitation=c.later(4900,()=>{
     if(!g.pointer&&!g.speaking&&g.lastLine===first){pose(idea);g.prompt=wish;c.say(wish)}
   });
 }
 Sound.prepare(wish,'qHug');

};
const roomKinds={
 picture:['挂画','q-picture0',['小鸭游水','彩虹','月亮鲸鱼'],'qRoomPicture'],
 rug:['地毯','q-rug0',['小雏菊','小狮子','小池塘'],'qRoomRug'],
 chime:['挂饰','q-chime1',['小灯笼','小鸟风铃','星星月亮'],'qRoomChime'],
 pal:['玩偶','t-bear',typeof palNames==='undefined'?[]:palNames,'qRoomPal']
};
CARE_VIEWS.K9=(c,s,d)=>{
 s.part??='picture';const {layer,bar,go}=c;
 const k=s.part,cfg=roomKinds[k],picked=d.space[k];
 roomArt(c,d,true);
 const tabs=make('div','decor-tabs',layer);
 for(const [part,[label,pic,_,line]] of Object.entries(roomKinds)){
  const btn=button(label,()=>{s.part=part;c.draw(true);c.say(line);Sound.fx('flip')},'decor-tab',tabs,childImage(pic)+'<span>'+label+'</span>');
  btn.setAttribute('aria-pressed',String(k===part));btn.dataset.part=part;
 }
 bar.classList.add('decor-options');
 const select=make('div','things',bar);
 const n=k==='pal'?Growth.pals():k==='picture'&&d.drawing?4:3;
 const page=k==='pal'?(s.page??Math.floor(picked/5)):0;
 if(n>5)button(page?'上一组':'下一组',()=>{s.page=page?0:1;c.draw(true);Sound.fx('flip')},'decor-switch',select,icon('replay'));
 for(let i=page*5;i<Math.min(n,page*5+5);i++){
  const name=cfg[2][i]||'我的画';
  const b=button(name,()=>{
    Growth.changeRoom(k,i);c.draw(true);
    Sound.fx(k==='chime'?'bell':'chime');c.say(k==='pal'?'qPal'+palIds[i]:k==='picture'&&i===3?'qHomeDraw':'qRoomDone');
    const item=$('[data-action="'+k+'"]',layer);c.g.burst(item);pose(item);
  },'thing',select,'<span class="swatch"></span>');
  const holder=$('.swatch',b);
  if(k==='picture')carePicture(holder,i,d);else img(k==='pal'?palImage(i):'q-'+k+i,'object',holder);
  b.dataset.pick=i;b.setAttribute('aria-pressed',String(i===picked));
 }
 if(k==='picture'&&!d.drawing)careLink(select,'H0',()=>go('H0'),'thing tiny-draw','自己画','t-stamp');
 if(k==='pal'&&n<palSteps.length&&page*5+5>=n){
  const peek=button('去成长册',()=>go('K10',true),'thing next-friend',select,childImage(palImage(n))+'<small>再得 '+(palSteps[n]-Growth.score())+' 片</small>');
  peek.dataset.care='K10';
 }
 button('布置好了',()=>go('K0',true),'decor-accept',bar,icon('check')+'<span>好了</span>');
 c.prompt(cfg[3]);
};
CARE_VIEWS.K10=(c,s,d)=>{
 const {layer,bar,go}=c;
 const leaves=Growth.score(),level=Growth.level(),pals=Growth.pals();
 const page=make('div','keepsake',layer);page.dataset.page=s.tab||'days';
 const header=make('header','keepsake-heading',page);
 const emblem=make('strong','care-medal',header);emblem.innerHTML=careBadge(level);
 make('span','',header).textContent='一起练了 '+Growth.count()+' 天';
 const total=make('span','care-total',header);total.innerHTML=childImage('t-leaf')+leaves+' 片';
 if(s.tab==='tree'){
  const tree=make('div','medal-tree',page);
  emblems.forEach(([days,name,pic],i)=>{
   const achieved=level>=i;
   const b=button(name+'，'+days+' 天',()=>{
     pose(b);c.say(achieved?i===1?'qStorySprout':'qStoryFlower':'qFinger');
     if(achieved){c.g.burst(b);Sound.fx('xylo',i)}else toast('一起玩到第 '+days+' 天，就能收下「'+name+'」。');
   },'growth-bud',tree,childImage(pic)+'<strong>'+name+'</strong><small>'+(days?'第 '+days+' 天':'初次见面')+'</small>');
   b.classList.toggle('sleeping',!achieved);if(i===level)b.classList.add('current-bud');
  });
  make('p','album-help',page).textContent='有练习的一天就会留下印章 · 休息几天也不会丢';
 }else if(s.tab==='friends'){
  const shelf=make('div','toy-shelf',page);
  palNames.forEach((name,i)=>{
   const open=i<pals;
   const b=button(name+(open?'':'，还差 '+(palSteps[i]-leaves)+' 片叶子'),()=>{
    if(!open){pose(b);toast('一起练习，再收集 '+(palSteps[i]-leaves)+' 片叶子。');c.say('qInvite');return}
    Growth.changeRoom('pal',i);c.draw(true);c.say('qPal'+palIds[i]);Sound.fx('chime');
   },'pal-option',shelf,childImage(palImage(i))+'<span>'+name+'</span>');
   b.classList.toggle('sleeping',!open);b.dataset.pal=i;
   b.setAttribute('aria-pressed',String(i===d.space.pal));
   if(!open)make('small','',b).innerHTML=childImage('t-leaf')+palSteps[i];
  });
  make('p','album-help',page).textContent='点亮的玩偶可以带回小屋 · 现在陪你的是'+palNames[d.space.pal];
 }else if(s.tab==='flowers'){
  const garden=make('div','flower-shelf',page);
  d.blooms.forEach((count,i)=>{
   const b=button(flowerNames[i],()=>{
    if(!count){go('K8',true);return}
    Growth.chooseFlower(i);c.draw(true);Sound.fx('chime');c.say(['qPlantDaisy','qPlantSunny','qPlantRed'][i]);
   },'flower-option',garden,childImage(flowerPics[i])+'<span>'+flowerNames[i]+' · '+count+' 盆</span>');
   b.classList.toggle('sleeping',!count);b.setAttribute('aria-pressed',String(i===d.display));
  });
  make('p','album-help',page).textContent='点开过的花，换到窗边。花浇过水后，下一天会长大一点。';
 }else{
  const tree=make('div','skill-stamps',page);
  for(const id of routines){
   const days=Growth.times(id);
   const b=careLink(tree,id,()=>go(id),'skill-stamp',CARE[id][0],displayShoe(id,d));
   make('small','',b).textContent=days?'练了 '+days+' 天':'一起试试';
   if(Growth.has(id))make('i','today-made',b).innerHTML=icon('check');
  }
  const next=emblems[level+1];
  make('p','album-help',page).textContent=Growth.note||(next?'再一起练 '+(next[0]-Growth.count())+' 天就能获得「'+next[1]+'」':'收集齐七枚成长印章啦！')+' · 不用连续';
 }
 bar.classList.add('album-tabs');
 for(const [key,name,pic] of [['days','小本领','t-leaf'],['tree','印章','t-daisy'],['friends','玩偶','q-pal2'],['flowers','花园','q-sunny']]){
  const tab=button(name,()=>{s.tab=key;c.draw(true);Sound.fx('flip')},'album-tab',bar,childImage(pic)+'<span>'+name+'</span>');tab.dataset.tab=key;
  tab.setAttribute('aria-pressed',String(key===(s.tab||'days')));
 }
 c.prompt(s.tab==='flowers'?'qPlantVisit':s.tab==='friends'?'qRoomPal':s.tab==='tree'?'qStoryFlower':leaves?'qStoryPractice':'qInvite');
};
CARE_VIEWS.K11=(c,s,d)=>{
 s.index??=0;s.mode??=0;
 const {layer,bar}=c;
 const [zh,en,pic,word,sentence]=lifeWords[s.index];
 const page=make('div','keepsake word-keepsake',layer);
 const illustration=button('听'+zh,()=>{s.mode=s.mode?0:1;c.draw()},'word-flash',page,childImage(pic));
 if(s.index===3)img(pic,'word-pair',illustration);
 if(s.index===4){illustration.classList.add('two-feet')}
 const caption=make('strong','word-pair-title',page);
 caption.textContent=options.language==='zh'?zh:options.language==='en'?en:en+'  ·  '+zh;
 if(options.labels){
  const sentenceText=make('p','word-sentence',page);
  sentenceText.textContent=options.language==='zh'?LINES[sentence][0]:options.language==='en'?LINES[sentence][1]:LINES[sentence][1]+'  '+LINES[sentence][0];
 }
 const list=make('div','word-steps',page);
 for(let i=0;i<lifeWords.length;i++)make('i',i===s.index?'now':'',list);
 const practice=wordPractice[s.index];
 careLink(page,practice,()=>c.go(practice,true),'word-play','去练习',displayShoe(practice));
 bar.classList.add('album-tabs');
 const jump=n=>{s.index=(s.index+n+lifeWords.length)%lifeWords.length;s.mode=0;Sound.fx('flip');c.draw();prepareCareArt('K11',s)};
 button('上一个词',()=>jump(-1),'album-tab',bar,icon('back')+'<span>上一个</span>');
 const hear=button(s.mode?'听单词':'听句子',()=>{s.mode=s.mode?0:1;c.draw()},'album-tab',bar,icon('sound')+'<span>'+(s.mode?'听单词':'听句子')+'</span>');
 hear.setAttribute('aria-pressed','true');
 button('下一个词',()=>jump(1),'album-tab',bar,'<span>下一个</span>'+icon('play'));
 c.prompt(s.mode?sentence:word);Sound.prepare(word,sentence,lifeWords[(s.index+1)%lifeWords.length][3]);
};

function careParents(parent){
 const box=make('div','parent-care',parent);
 function paint(){
  const d=Growth.open();
  box.replaceChildren();
  const btn=button('七仔的成长记录',careRecord,'parent-growth',box,childImage('q-cottage'));
  const info=make('span','',btn);
  make('strong','',info).textContent='七仔的成长记录';
  make('small','',info).textContent=Growth.note||'一起练了 '+Growth.count()+' 天 · '+Growth.score()+' 片叶子 · '+d.atHome.length+' 项在家试过';
  make('span','look-in',btn).textContent='查看 ›';
 }
 paint();
}
function afterGrowthChange(message){
 for(const id of [...routines,'B0','K0','K9','K10'])saved.delete(id);
 if(game?.care||game?.id==='B0'){cleanup();play.view='home';play.recent=null}
 careRecord(message);
}
function saveTools(body){
 if(Growth.status==='off')return;
 const io=make('div','growth-files',body);
 make('p','hint',io).textContent='换设备前可把进度存成文件。文件里有练习日期、家长勾选和最近挂的画，请妥善保管。恢复只会替换成长存档，语言、时长和最近活动不变。';
 const tools=make('div','save-actions',io);
 const info=make('p','hint file-result',io);
 info.setAttribute('role','status');
 const choose=make('input','',io);choose.hidden=true;choose.type='file';choose.accept='.json,application/json';
 button('备份到文件',()=>{
  let url;
  try{
   const blob=new Blob([Growth.backup()],{type:'application/json'});
   if(blob.size>Growth.maxBytes)throw Error();
   url=URL.createObjectURL(blob);
   const link=make('a','',io);link.hidden=true;link.href=url;
   link.download='七仔的成长-'+gardenDay()+'.json';
   link.click();link.remove();
   info.textContent='请在下载列表或「文件」里确认「七仔的成长」已保存。也可以在系统菜单里选「存储到文件」。';
  }catch{info.textContent='没有生成备份。请检查浏览器能否保存文件。'}
  finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),60000)}
 },'secondary backup-save',tools);
 if(Growth.status!=='local')return;
 button('从文件恢复',()=>{choose.value='';choose.click()},'secondary backup-load',tools);
 choose.addEventListener('change',async()=>{
  const file=choose.files[0];
  if(!file)return;
  info.textContent='正在检查备份…';
  let next;
  try{
   if(!file.size||file.size>Growth.maxBytes)throw Error();
   next=Growth.previewBackup(await file.text());
   if(next.drawing){const pic=new Image();pic.src=next.drawing;await pic.decode();if(pic.naturalWidth!==420||pic.naturalHeight!==295)throw Error()}
  }catch{
   info.textContent='文件无法读取或内容不完整。请选择从这里备份的「七仔的成长」文件。现有存档没有更改。';return;
  }
  if(!body.isConnected)return;
  const p=panel('恢复成长存档？','gate-panel restore-growth',careRecord);
  const row=(label,days,leaves)=>make('p','',p).textContent=label+'　'+days+' 天 · '+leaves+' 片叶子';
  row('当前进度',Growth.count(),Growth.score());
  row(next.date+' 的备份',next.days,next.leaves);
  make('p','hint',p).textContent='恢复后，当前的练习记录、小屋、画和花草都会被文件里的内容替换，两份进度不会相加。想保留现在的小屋，可以先取消并备份。';
  const controls=make('div','save-actions',p);
  button('取消',careRecord,'primary',controls);
  button('确认替换',()=>{
   if(next.apply())afterGrowthChange('已恢复备份。');
   else careRecord('没有替换。请检查剩余空间，或确认其他页面是否改过进度，再重新选择文件。');
  },'secondary backup-confirm',controls);
 });
}
function careRecord(message=''){
 const d=Growth.open();
 const body=panel('七仔的成长记录','parents growth-record',parentHub);
 const top=make('div','growth-intro',body);
 make('strong','care-medal',top).innerHTML=careBadge(Growth.level());
 make('p','',top).textContent=Growth.count()+' 天  ·  '+Growth.score()+' 片叶子  ·  '+d.blooms.reduce((a,b)=>a+b,0)+' 盆开过的花';
 make('p','hint',body).textContent='同一天每项练习只添一片叶子，可以反复玩。游戏只记练习天数，孩子在生活中试过哪些动作，欢迎你亲手勾选。勾选和天数都不代表已经掌握。';
 if(typeof message==='string'&&message){
  const note=make('p','file-feedback',body);note.setAttribute('role','status');note.textContent=message;
 }
 const week=make('div','care-week',body);week.setAttribute('aria-label','最近七个自然日');
 for(let i=6;i>=0;i--){
  const date=new Date();date.setDate(date.getDate()-i);
  const day=gardenDay(date),num=routines.filter(id=>Growth.has(id,day)).length;
  const el=make('span',num?'practiced':'',week);
  make('small','',el).textContent=i?date.getMonth()+1+'/'+date.getDate():'今天';
  make('b','',el).textContent=num?num+' 项':'—';
 }
 const list=make('div','at-home',body);
 for(const id of routines){
  const row=make('div','skill-record',list);
  img(displayShoe(id,d),'',row);
  const info=make('div','',row);
  make('h3','',info).textContent=CARE[id][0]+'  ·  '+Growth.times(id)+' 天';
  make('span','hint',info).textContent=CARE[id][2];
  const mark=button(CARE[id][0]+'，在家试过',()=>{
   Growth.markHome(id);mark.setAttribute('aria-pressed',String(Growth.open().atHome.includes(id)));
   if(Growth.status==='temporary')status.textContent=Growth.note;
  },'at-home-toggle',row,icon('check')+'<span>在家试过</span>');
  mark.setAttribute('aria-pressed',String(d.atHome.includes(id)));
 }
 make('h3','',body).textContent='成长存档';
 const status=make('p','hint',body);
 status.textContent=Growth.note||'只放在当前设备的这个浏览器里，包含练习日期、家长勾选、房间布置、挂起的画、花草和最近选择的食物与拖鞋。不会录音，也不会上传这些记录。更换设备、使用无痕浏览或清除网站数据会影响保存。';
 saveTools(body);
 const row=make('div','save-actions',body);
 const confirm=(save)=>{
   const p=panel(save?'清空成长存档？':'关闭并清空成长存档？','gate-panel',careRecord);
   make('p','',p).textContent='会移除练习天数、家长勾选、叶子、花园、玩偶、房间布置和挂起的画。'+(save?'之后会重新开始记录。':'之后只在当前页暂存。')+'语言和最近活动设置会保留。';
   const controls=make('div','save-actions',p);
   button('取消',careRecord,'primary',controls);
   button(save?'确认清空':'确认关闭并清空',()=>{
    const ok=Growth.reset(save);
    if(!ok){careRecord();return}
    afterGrowthChange(save?'已清空成长存档。':'已关闭成长存档。')
   },'secondary',controls);
 };
 if(Growth.status==='off'){
  button('开启成长存档',()=>{Growth.enable();careRecord()},'secondary',row);
 }else{
  button('清空成长存档',()=>confirm(true),'plain',row);
  button('关闭并清空',()=>confirm(false),'plain',row);
 }
 const foot=make('div','settings-foot',body);
 button('返回家长小屋',parentHub,'primary',foot,icon('back')+'返回家长小屋');
}
