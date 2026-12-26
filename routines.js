'use strict';
// 资源没下全时保留重新打开入口，等对应的主脚本可用后再注册互动。
if(typeof CARE_VIEWS==='object'){
// 用画面自身的高度来定位嘴、脚和手。屏幕比例变化时，画和触点采用同一比例重新放置。
function fitProp(c,cx,cy,maxW,maxH,aspect){
 const ratio=c.layer.clientWidth/c.layer.clientHeight;
 const h=Math.min(maxH,maxW*ratio/aspect),w=h*aspect/ratio;
 return [cx,cy,w,h];
}
// 袖口和道具是手臂的两个端点，肘部始终朝外。在抓取、过渡与转屏时更新，静止时不占用逐帧回调。
function seatedArms(c,rect){
 const {g,layer,s}=c;
 const meal=g.id==='K1',n=s.step;
 const [x,y,w,h]=rect;
 const root=make('div','panda-arms',layer);layer.prepend(root);
 const watchers=[];
 for(const sign of [-1,1]){
  const left=sign<0;
  let selector=null,offset=[.5,.5];
  if(meal){
   if(left&&n>=4&&n<=9)selector=n===4?'[data-action=hold]':'.bowl-paw';
   if(!left&&n>=5&&n<=8){
    selector=n===5?'[data-action=grip]':n===6?'[data-action=scoop]':n===7?'[data-action=lift]':'.at-rest-spoon';
    offset=[.71,.49];
   }
   if(left&&n===10){selector='[data-action=wipe]';offset=[.25,.68]}
  }else{
    if(n===1&&left||n===2&&!left)selector='[data-action=hand'+n+']';
    if(n===2&&left)selector='.cup-grip';
    if(n>=3)selector=left?'.hold-cup:not(.other)':'.hold-cup.other';
  }
  const upper=img('q-upper','arm-piece',root),fore=img('q-fore','arm-piece',root);
  let resting;
  if(!selector||meal&&n===5&&!left){
   resting=c.art('q-restpaw',fitProp(c,x+sign*w*.305,52,w*.343,h*.198,1.1),'relaxed-paw'+(left?'':' mirror-paw'));
  }
  function link(el,from,to,thickness){
    const [ax,ay]=from,[bx,by]=to;
    const len=Math.hypot(bx-ax,by-ay);
    const px=v=>v.toFixed(2)+'px';
    el.style.width=px(len+thickness*.93);el.style.height=px(thickness);
    el.style.left=px((ax+bx)*.5);el.style.top=px((ay+by)*.5);
    el.style.transform='translate(-50%,-50%) rotate('+Math.atan2(by-ay,bx-ax)+'rad)';
  }
  watchers.push((box)=>{
    const moving=selector&&$(selector,layer);
    const hold=moving&&(!resting||moving.classList.contains('in-flight')||moving.classList.contains('dragging'));
    if(resting)resting.hidden=!!hold;
    const t=hold?moving:resting;
    if(!t)return;
    const b=t.getBoundingClientRect(),ox=hold?offset[0]:.5,oy=hold?offset[1]:.5;
    const hand=[b.x-box.x+b.width*ox,b.y-box.y+b.height*oy];
    const shoulder=[(x+sign*w*.376)*box.width/100,(y+h*.23)*box.height/100];
    const unit=h*box.height/100;
    const delta=Math.min(.16,Math.max(.016,.15-Math.hypot(hand[0]-shoulder[0],hand[1]-shoulder[1])/unit*.11));
    const elbow=[(shoulder[0]+hand[0])*.5+unit*delta*sign,(shoulder[1]+hand[1])*.5+unit*(hand[1]<shoulder[1]?.153:.036)];
    link(upper,shoulder,elbow,unit*.148);link(fore,elbow,hand,unit*.142);
  });
 }
 let frame=0,until=0;
 function align(){
   frame=0;if(!root.isConnected||g.dead)return;
   const screen=layer.getBoundingClientRect();
   for(const render of watchers)render(screen);
   if(g.live()&&(g.pointer||g.locked||performance.now()<until))frame=requestAnimationFrame(align);
 }
 const track=()=>{until=performance.now()+450;if(!frame)frame=requestAnimationFrame(align)};
 const events=['pointerdown','pointerup','click','transitionrun'];
 const observer=new ResizeObserver(track);observer.observe(layer);
 events.forEach(e=>layer.addEventListener(e,track,true));
 c.clearArms=()=>{cancelAnimationFrame(frame);observer.disconnect();events.forEach(e=>layer.removeEventListener(e,track,true));c.clearArms=null};
 track();
}

function foodPanda(c,bib=false,sit=false){
 const separate=c.id!=='K5';
 const rect=fitProp(c,50,33,65,41,separate?.771:.757);
 const [,,w,h]=rect;rect[1]=54-h/2;
 const panda=c.art(separate?'q-body':'q-eater',rect,'care-hero eating-friend');
 if(separate)seatedArms(c,rect);
 if(bib)c.art('q-bib',[50,54-h*.191,w*.456,h*.327],'worn-bib');
 const mouth=[50,54-h*.486],chest=[50,54-h*.18];
 const paw=[50-w*.295,54-h*.09],paw2=[50+w*.295,54-h*.09];
 if(sit)pose(panda,'jumping',640);
 return {panda,rect,mouth,chest,paw,paw2};
}
function littleLabel(b,label){
 const tag=make('span','little-label',b);tag.textContent=label;
 return b;
}
function warmMeal(c,s){
 c.backdrop('q-mealroom');
 const {g}=c,step=s.step,type=s.food;
 const bowl=fitProp(c,47,68,32,25,1.29);
 const spoon=fitProp(c,c.portrait?82:76,67,c.portrait?28:22,15,3.02);
 const dish='q-'+type,loaded='q-grip'+type;
 const {panda,mouth,chest,paw,paw2}=foodPanda(c,step>=4,step===2);
 const bib=fitProp(c,22,64,23,24,.964),tray=fitProp(c,c.portrait?81:78,70,c.portrait?32:29,19,1.94);
 const fill=fitProp(c,56,59,24,17,1.55);
 const held=fitProp(c,67,54,23,17,1.55);
 const next=()=>c.next();
 const dynamic=step===9?10:step;
 if(step===2){
   const chosen=c.act('food',dish,[c.portrait?74:75,70,27,21],'把饭放到桌上',bowl,next);
   c.aim([47,62,34,21]);
   c.prompt('qMealToTable',3,11,chosen);return;
 }
 if(step!==11)c.art(dish,bowl,'food-bowl');
 if(step>=5&&step<=9){
   const hand=fitProp(c,bowl[0]-bowl[2]*.5,64,16,14,1);
   c.art('q-hold',hand,'bowl-paw');
 }
 if(step<5)c.art('q-spoon',spoon);
 if(step===3){
  const b=c.act('bib','q-bib',bib,'戴好围兜',[...chest,20,16],next,{sound:'swish'});
  c.aim([...chest,19,15]);c.prompt('qMealBib',4,11,b);
 }else if(step===4){
  const hand=fitProp(c,bowl[0]-bowl[2]*.5,64,16,14,1);
  const start=fitProp(c,paw[0]-3,paw[1]+1,16,14,1);
  const b=c.act('hold','q-hold',start,'扶好碗',hand,next,{tol:[24,21]});
  c.aim([hand[0]+3,hand[1]+1,15,14]);
  c.tap('bowl',null,bowl,'轻轻扶好小碗',()=>b.click(),'care-transparent');
  c.prompt('qMealBowl',5,11,b);
 }else if(step===5){
  const b=c.act('grip','q-spoon',spoon,'用另一只手握小勺',[paw2[0]+5,paw2[1]+5,22,12],next,{tol:[24,23],begin:el=>{replaceArt(el,'q-grip')}});
  c.aim([paw2[0]+4,paw2[1]+4,16,14]);c.prompt('qMealGrip',6,11,b);
 }else if(step===6){
  const b=c.act('scoop','q-grip',held,'舀一小勺饭',fill,next,{angle:-8,tol:[25,20],begin:(el,d,t)=>c.later(t*.76,()=>replaceArt(el,loaded)),hold:210});
  c.aim([47,63,bowl[2]*.86,15]);
  c.tap('small-bite',null,bowl,'从碗里舀一口',()=>b.click(),'care-transparent');
  c.prompt('qMealScoop',7,11,b);
 }else if(step===7){
  const target=fitProp(c,mouth[0],mouth[1]+1,26,17,1.55);
  target[0]+=target[2]*.295;
  const b=c.act('lift',loaded,fill,'送到嘴边',target,next,{ms:730,tol:[20,20],hold:400,begin:(el,d,t)=>{
    c.later(t*.93,()=>{replaceArt(el,'q-grip');pose(panda,'nibble',760);Sound.fx('tap')});
  }});
  c.aim([...mouth,12,11]);c.prompt('qMealLift',8,11,b);
 }else if(step===8){
  c.art('q-grip',held,'at-rest-spoon');
  const b=c.act('chew',null,[50,mouth[1],27,21],'小口慢慢嚼',null,next,{ms:1150,sound:'tap',begin:()=>{
    pose(panda,'nibble',1150);
    for(const side of [-1,1])c.art(null,[50+side*10,mouth[1]+1,5,4],'rosy-cheek');
  }});
  b.classList.add('care-touch');c.prompt('qMealChew',9,11,b);
 }else if(step===9){
  const left=c.portrait?16:19,right=c.portrait?84:80;
  const more=littleLabel(c.act('more','q-spoon',[right,62,24,16],'再吃一口',null,()=>{s.bites=(s.bites||1)+1;c.next(6)},{begin:()=>c.say('qMealWant'),ms:650}),'再吃一口');
  const full=littleLabel(c.act('full','q-napkin',[left,62,21,15],'我吃饱了',null,next,{begin:()=>{c.say('qMealFull');pose(panda)},ms:1100}),'吃饱了');
  if(options.language!=='zh'){
   $('.little-label',more).textContent='More';
   $('.little-label',full).textContent='All done';
  }
  // 两种回答都有效，不用小手指着其中一个催孩子选。
  c.prompt('qMealEnough',9,11);
 }else if(step===10){
  const b=c.act('wipe','q-napkin',[20,68,23,19],'用餐巾擦擦嘴',[...mouth,18,15],next,{sound:'swish',hold:660,begin:(el,d,t)=>c.later(t,()=>pose(el,'wiping',630))});
  c.aim([...mouth,15,13]);c.prompt('qMealWipe',10,11,b);
 }else if(step===11){
  c.art('q-tray',tray);
  const b=c.act('tray','t-bowl',bowl,'把碗放在托盘上',[tray[0],tray[1]-2,tray[2]*.62,15],()=>c.finish('qMealDone'),{hold:300});
  c.aim(tray);c.prompt('qMealClear',11,11,b);
 }
}
// 吃饭前先洗手。也可以从刚完成的完整洗手练习进入餐桌。
CARE_VIEWS.K1=(c,s,d)=>{
 s.food??=d.food;
 if(s.step===0){
  c.backdrop('q-bathroom');
  const b=c.act('wash','q-paws',[50,60,41,35],'洗洗小手',null,()=>c.next(),{ms:1300,sound:'rain',begin:(el,_,t)=>{
    replaceArt(el,'q-bubbles');bubbles(c.g,50,46,4);
    c.later(t*.7,()=>{replaceArt(el,'q-backs');drops(c.g,50,42,50,67,5)});
  }});
  c.art('t-tap',[50,27,25,23]);c.art('t-soap',[23,59,17,18]);
  c.prompt('qMealWash',1,11,b);
 }else if(s.step===1){
  c.backdrop(c.portrait?'q-upright':'q-familyroom');
  c.art('q-rug'+d.space.rug,[50,72,63,24]);
  c.art('t-chair',[c.portrait?70:68,55,33,38]);
  const b=c.act('sit','t-dress',[c.portrait?29:32,47,36,60],'坐稳吃饭',[c.portrait?70:68,47,40,57],()=>c.next(),{hold:480,begin:(el,_,t)=>c.later(t*.8,()=>replaceArt(el,'q-slipperpanda'))});
  c.aim([c.portrait?70:68,52,29,32]);
  c.prompt(s.washed?'qMealStart':'qMealSit',2,11,b);
 }else warmMeal(c,s);
};
function sticker(holder,index){
 const symbol=make('span','pair-mark mark-'+index,holder);
 img(index?'t-star':'t-daisy','',symbol);
}
function shoePanda(c,s){
 const {portrait:v}=c,rect=fitProp(c,50,39,56,53,.579);
 rect[1]=65-rect[3]/2;
 const hero=c.art('q-slipperpanda',rect,'care-hero');
 const spots=[-1,1].map((dir,i)=>{
  const x=50+rect[2]*(i?.154:-.209),y=65-rect[3]*.063;
  return [x,y,rect[2]*.355,rect[3]*.174];
 });
 return {hero,spots,rect};
}
CARE_VIEWS.K2=(c,s,d)=>{
 const {g,portrait:v}=c;
 const step=s.step,shoe='q-'+s.kind;
 const rug=c.art('q-rug'+d.space.rug,[50,69,74,30]);
 if(step===0){
  c.art('t-wave',[50,34,v?49:35,39],'care-hero');
  const select=(name,x,label)=>{
   const b=c.act(name,'q-'+name+'side',[x,64,v?32:25,23],label,null,()=>{
    s.kind=name;s.turned=Math.random()<.5?0:1;s.worn=[];c.next();
   },{ms:880,begin:()=>c.say(name==='duck'?'qShoeDuck':'qShoeFrog')});
   img('q-'+name+'side','second-shoe',b);
   b.classList.add('choose-pair');
   return littleLabel(b,options.language==='zh'?label:name==='duck'?'Duck':'Frog');
  };
  select('duck',27,'小鸭拖鞋');select('frog',73,'青蛙拖鞋');
  c.prompt('qShoeChoose',1,7);return
 }
 if(step===1){
  c.art('t-chair',[69,56,34,40]);
  const b=c.act('sit','t-dress',[30,48,36,58],'坐稳穿鞋',[69,48,37,53],()=>c.next(),{hold:570,begin:(el,_,t)=>c.later(t*.85,()=>replaceArt(el,'q-slipperpanda'))});
  c.aim([69,51,30,34]);c.prompt('qShoeSit',2,7,b);return;
 }
 const {hero,spots,rect}=shoePanda(c,s),starts=[v?21:27,v?79:73].map(x=>fitProp(c,x,69,25,22,.82));
 if(step===2){
  const wrong=s.turned;
  const a=c.art(shoe+'open',starts[1-wrong]);sticker(a,1-wrong);
  const b=c.act('turn',shoe+'open',starts[wrong],'转一转，让鞋尖朝前',null,()=>c.next(),{ms:790,pose:'shoe-turn',sound:'swish'});
  b.classList.add('reversed');sticker(b,wrong);
  c.prompt('qShoeTurn',3,7,b);return;
 }
 let focus=null;
 for(const i of [0,1]){
  const foot=spots[i],worn=s.worn.includes(i),heel=step===5&&i===(s.worn[1]??1);
  if(worn&&!heel){
   const fixed=c.art(shoe+'on',foot,'on-foot');sticker(fixed,i);continue
  }
  if(heel){
   const b=c.act('heel',shoe+'on',[foot[0],foot[1]-2,foot[2],foot[3]],'脚跟放稳',foot,()=>c.next(),{ms:550,anywhere:true});
   b.classList.add('on-foot');sticker(b,i);focus=b;continue;
  }
  const ghost=c.aim(foot,null,'foot-spot');sticker(ghost,i);
  const distance=Math.abs(spots[0][0]-spots[1][0]);
  const b=c.act('shoe'+i,shoe+'open',starts[i],i?'星星拖鞋':'花朵拖鞋',foot,()=>{
    if(!s.worn.includes(i))s.worn.push(i);
    c.next(s.worn.length===2?5:4)
  },{tol:[Math.min(19,distance*.73+1),17],miss:'qShoeMatch',ms:620,hold:180,begin:(el,_,t)=>c.later(t*.77,()=>replaceArt(el,shoe+'on'))});
  sticker(b,i);focus??=b;
 }
 if(step===6){
  const b=c.act('wiggle',null,[50,62,Math.max(rect[2]*.94,22),18],'动动小脚，舒服吗',null,()=>c.finish('qShoeDone',s.kind),{ms:1060,sound:'chime',begin:()=>{
   $$('.on-foot',c.layer).forEach((el,i)=>c.later(i*170,()=>pose(el,'wave-shoe',760)));
  }});
  b.classList.add('care-touch');focus=b;
 }
 c.prompt(['','','','qShoeToes','qShoeOther','qShoePull','qShoeCheck'][step],step+1,7,focus);
};

CARE_VIEWS.K3=(c,s)=>{
 const {g,portrait:v}=c,n=s.step;
 const area=fitProp(c,50,48,65,61,.936);
 const bath=c.art('q-bathpanda',area,'care-hero');
 const x=area[2]*.255,y=48+area[3]*.058;
 const spots=[[50-x,y],[50+x,y]];
 const soapPos=fitProp(c,50,76,26,18,1);
 function wash(el,d,t){c.later(.57*t,()=>{bubbles(g,50,y,4);pose(bath,'wiggle',570)})}
 if(n>1)c.art('t-duck',[50-area[2]*.425,y+1,12,13],'duck-in-bath');
 if(n>=4&&n<6)c.art('t-soap',[...spots[0],11,9],'on-hand');
 if(n===5)c.art('t-soap',[...spots[1],11,9],'on-hand');
 let b;
 if(n===0){
  b=c.act('bubble','t-bubble',[50,69,24,19],'大人陪着洗澡',null,()=>c.next(),{begin:()=>bubbles(g,52,50,8),ms:800});
 }else if(n===1){
  const dest=[50-area[2]*.425,y+1,12,13];
  b=c.act('duck','t-duck',[v?16:19,70,22,19],'小鸭放进浴盆',dest,()=>c.next(),{sound:'quack',begin:wash});
  c.aim(dest);
 }else if(n===2){
  b=c.act('foam','q-sponge',soapPos,'搓一搓海绵',null,()=>c.next(),{ms:860,pose:'wiping',begin:()=>{bubbles(g,53,67,6);Sound.fx('swish')}});
 }else if(n===3||n===4){
  const i=n-3;
  b=c.act('paw'+i,'q-sponge',[i?80:20,71,21,17],i?'洗另一只手':'洗一只小手',[...spots[i],13,12],()=>c.next(),{ms:530,hold:560,sound:'swish',begin:(el,d,t)=>{
   c.later(t*.88,()=>{pose(el,'wiping',550);bubbles(g,spots[i][0],y,5)});
  }});
  c.aim([...spots[i],15,13]);
 }else if(n===5){
  b=c.act('rinse','q-dipper',[v?82:79,37,25,18],'和大人一起冲干净',[58,y-7,25,15],()=>c.next(),{angle:-35,ms:620,hold:750,begin:(el,d,t)=>{
    c.later(t*.7,()=>{Sound.fx('rain');drops(g,50,y-6,50,y+6,6);$$('.on-hand',c.layer).forEach(disappear)});
  }});
  c.aim([50,y,20,12]);
 }else{
  b=c.act('towel','t-towel',[50,77,26,15],'用毛巾擦一擦',[50,y,37,19],()=>c.finish('qBathDone'),{sound:'swish',hold:680,begin:(el,d,t)=>c.later(t,()=>pose(el,'wiping',670))});
  c.aim([50,y,27,14]);
 }
 c.prompt(['qBathStart','qBathDuck','qBathSoap','qBathLeft','qBathRight','qBathRinse','qBathDry'][n],n+1,7,b);
};
CARE_VIEWS.K4=(c,s)=>{
 const {portrait:v,g}=c;
 const set=[
  ['t-bear','t-cushion','小熊坐到垫子上','qTidyBear',[.68,-5]],
  ['t-sidecar','q-garage','把小车送进车库','qTidyCar',[.65,2]],
  ['t-block','t-box','把积木放回盒子','qTidyBlock',[.56,-4]],
  ['t-book','q-shelf','把绘本放回书架','qTidyBook',[.59,-1]]
 ];
 s.order??=shuffled([0,1,2,3]);s.found??=[];
 const stations=[14,38,62,86].map(x=>[x,v?39:38,22,v?22:24]);
 const starts=[14,38,62,86].map(x=>[x,v?69:70,20,20]);
 let first=null;
 set.forEach(([pic,house,label,line,[scale,up]],i)=>{
   const dest=stations[i],onShelf=[dest[0],dest[1]+up,scale*dest[2],scale*dest[3]];
   c.art(house,dest,'tidy-home');
   if(s.found.includes(i)){
    c.art(pic,onShelf);return;
   }
   const order=s.order.indexOf(i);
   const b=c.act('tidy'+i,pic,starts[order],label,onShelf,()=>{
    s.found.push(i);
    if(s.found.length===4)c.finish('qTidyDone');else c.next(s.found.length)
   },{ms:600,hold:390,plain:i!==s.order.find(n=>!s.found.includes(n)),tol:[13,20],miss:line,
    sound:['chime','motor','tap','flip'][i],begin:()=>{if(i!==s.order.find(n=>!s.found.includes(n)))c.say(line)}});
   if(i===s.order.find(n=>!s.found.includes(n))){
     first=b;c.aim(dest,pic,'tidy-shadow');
   }
 });
 const i=s.order.find(n=>!s.found.includes(n));
 c.prompt(s.found.length?set[i][3]:'qTidyPick',s.found.length+1,4,first);
};
CARE_VIEWS.K5=(c,s)=>{
 const {g,portrait:v}=c;
 const step=s.step,mash=s.food==='mash',type=mash?'cubes':'grains';
 const pan=fitProp(c,50,59,46,37,1.34);
 const serveStep=mash?6:5;
 if(!step){
  foodPanda(c);
  let focus;
  for(const [key,x,name,line] of [['rice',26,'米饭','qMealRice'],['mash',74,'南瓜泥','qMealSquash']]){
   const b=c.act(key,'q-'+key,[x,66,31,25],name,null,()=>{s.food=key;c.next()},{ms:880,begin:()=>c.say(line)});
   littleLabel(b,name);focus??=b;
  }
  c.prompt('qCookPick',1,6,focus);return
 }
 const body=c.art(step===4?'q-pot':'q-pan',pan,'care-hero');
 const top=[50,pan[1]-pan[3]*.297,pan[2]*.637,pan[3]*.31];
 if(step>1&&step!==4){
  const food=c.art('q-'+(step>4&&step===serveStep?s.food:type),top,'pan-food');
  food.classList.toggle('is-mash',step===6);
 }
 let b;
 if(step===1){
  b=c.act('fill','q-'+type,[23,31,27,21],'把食材倒进小锅',[42,37,26,18],()=>c.next(),{angle:68,hold:540,sound:'shaker',begin:(el,d,t)=>{
   c.later(t*.72,()=>{for(let i=0;i<5;i++)c.later(i*65,()=>{
    const food=c.art(mash?'t-orange':'q-seed',[45+(i%3)*2,38,4,4]);
    move(food,48+(i%4)*2,top[1],3,3,330)
   })});
  }});
  c.aim(top);c.prompt('qCookBowl',2,serveStep+1,b);
 }else if(step===2){
  b=c.act('water','q-jug',[77,31,25,25],'给锅里加水',[59,32,24,23],()=>c.next(),{angle:-43,hold:720,begin:(el,d,t)=>c.later(t*.7,()=>{
    Sound.fx('rain');drops(g,49,28,50,47,7)
   })});c.aim(top);c.prompt('qCookWater',3,serveStep+1,b);
 }else if(step===3){
  b=c.act('lid','q-lid',[50,25,35,19],'盖好盖子，交给大人',[50,top[1]-2,pan[2]*.8,20],()=>c.next(),{hold:510});
  c.aim(top);c.prompt('qCookLid',4,serveStep+1,b);
 }else if(step===4){
  const clock=c.art(null,[50,27,23,21],'little-clock');
  shape(clock,svg('<circle cx="16" cy="16" r="13" fill="#fff8e4" stroke-width="2.4" stroke="#eda746"/><path d="M16 8v8l6 3" stroke="#81451d"/><circle cx="16" cy="16" r="2" fill="#e06d3d" stroke="none"/>'));
  b=c.act('wait',null,[50,27,24,22],'等大人做好，再放凉',null,()=>c.next(),{ms:1280,begin:()=>{
    Sound.fx('bell');pose(clock,'turning',1200);pose(body,'wiggle',430)
   }});b.classList.add('care-touch');
  c.prompt('qCookTime',5,serveStep+1,b);
 }else if(mash&&step===5){
  b=c.act('mash','q-masher',[72,31,23,27],'轻轻压成南瓜泥',[50,38,18,25],()=>c.next(),{ms:480,hold:980,begin:(el,d,t)=>c.later(t,()=>pose(el,'mashing',940))});
  c.aim(top);c.prompt('qCookMash',6,7,b);
 }else{
  const target=[v?81:80,70,26,19];
  c.art('t-bowl',target);
  const spoon=c.act('serve','q-spoon'+s.food,[55,41,31,16],'盛到碗里',[target[0]+4,62,25,15],()=>c.finish('qCookDone',s.food),{ms:640,hold:730,begin:(el,d,t)=>c.later(t,()=>{
    c.art('q-'+s.food,target);replaceArt(el,'q-spoon');disappear(el)
   })});
  c.aim(target);c.prompt('qCookServe',serveStep+1,serveStep+1,spoon);
 }
};
CARE_VIEWS.K6=(c,s)=>{
 const {g,portrait:v}=c,n=s.step;
 const tap=[v?51:53,v?41:43,v?17:15,16],paws=[50,v?63:62,36,25];
 if(n>0&&n<7){
  const flow=c.art(null,[50,v?54.7:51,3.6,v?18:22],'running-water');
  flow.innerHTML='<i></i><i></i><i></i>';
 }
 const name=n===0||n===1||n===2?'q-paws':n===3||n===4||n===5?'q-bubbles':'q-backs';
 const hand=c.art(name,paws,'care-hero');
 if(n!==2)c.art('t-soap',[21,61,17,14]);
 if(n!==7)c.art('t-towel',[80,65,20,16]);
 const washStep=()=>c.next();
 const splash=(el,d,t)=>{Sound.fx('rain');drops(g,tap[0],tap[1]+3,50,63,6);pose(hand,'wiping',840)};
 let b;
 if(n===0||n===6){
  b=c.act(n?'off':'on',null,tap,n?'关好水龙头':'打开水龙头',null,washStep,{ms:710,begin:n?()=>Sound.fx('tap'):splash});b.classList.add('care-touch');
 }else if(n===2||n===7){
  b=c.act(n===2?'soap':'dry',n===2?'t-soap':'t-towel',[n===2?19:81,63,21,19],n===2?'抹上香皂':'擦干小手',[50,62,26,20],n===7?()=>c.finish('qHandsDone'):washStep,{hold:760,sound:'swish',begin:(el,d,t)=>c.later(t,()=>{
    pose(el,'wiping',730);if(n===2)bubbles(g,50,59,6)
   })});
  c.aim(paws);
 }else{
  const scrub=n===3||n===4;
  b=c.act('wash'+n,null,paws,['','打湿小手','','搓搓手心和手背','搓搓指缝','冲掉泡泡'][n],null,washStep,{ms:scrub?1250:840,sound:'swish',begin:scrub?()=>{
    pose(hand,'wiping',1200);bubbles(g,52,59,6);c.later(580,()=>replaceArt(hand,n===3?'q-backs':'q-paws'))
   }:splash});
  b.classList.add('care-touch');
 }
 c.prompt(['qHandsTap','qHandsWet','qHandsSoap','qHandsRub','qHandsFingers','qHandsRinse','qHandsStop','qHandsDry'][n],n+1,8,b);
};
CARE_VIEWS.K7=(c,s)=>{
 const {g}=c,n=s.step;
 const {panda,mouth,paw,paw2}=foodPanda(c);
 const base=fitProp(c,50,68,31,24,1.34),up=fitProp(c,50,mouth[1]+7,25,19,1.34);
 if(n===0){
  c.art('q-cup',base);
  const b=c.act('sit',null,[50,34,32,38],'坐好准备喝水',null,()=>c.next(),{ms:760,begin:()=>pose(panda,'jumping',720)});
  b.classList.add('care-touch');c.prompt('qDrinkSit',1,5,b);
 }else if(n<3){
  c.art('q-cup',base);
  const right=n===2;
  if(right)c.art('q-hold',[50-base[2]*.46,68,base[2]*.41,base[3]*.69],'cup-grip');
  const x=50+(right?1:-1)*base[2]*.46;
  const b=c.act('hand'+n,'q-hold',[right?77:23,52,17,16],right?'另一只手也拿好':'小手拿住杯子',[x,68,base[2]*.41,base[3]*.69],()=>c.next(),{className:right?'mirror-paw':'',tol:[24,22],hold:170});
  c.aim([x,68,15,13]);c.prompt('qDrinkGrip',n+1,5,b);
 }else{
  const lifted=n===4;
  const b=c.act(lifted?'down':'sip','q-cup',lifted?up:base,lifted?'把水杯放回桌面':'慢慢喝一口水',lifted?base:up,lifted?()=>c.finish('qDrinkDone'):()=>c.next(),{ms:690,hold:lifted?420:820,begin:(el,d,t)=>c.later(t,()=>{if(!lifted){pose(panda,'nibble',720);Sound.fx('plop')}})});
  img('q-hold','hold-cup',b);img('q-hold','hold-cup other',b);
  c.aim(lifted?base:[...mouth,16,12]);
  c.prompt(lifted?'qDrinkDown':'qDrinkSip',n+1,5,b);
 }
};

CARE_VIEWS.K8=(c,s,d)=>{
 const {g,portrait:v,bar}=c,p=d.pot;
 const bottom=78;
 function growImg(picture,stage){
  const shape=fitProp(c,50,50,45,stage===0?27:stage===1?34:stage===2?44:49,[1.07,.89,.675,.61][stage]);
  shape[1]=bottom-shape[3]/2;
  c.art(picture,shape,'care-hero planted');
  return [50,bottom-(stage===0?shape[3]*.84:shape[2]*c.layer.clientWidth/c.layer.clientHeight*.68),shape[2]*.82,10];
 }
 const flower=p?.flower??s.flower,stage=p?.stage??0;
 const smallPic=stage===3?flowerPics[flower]:['q-soil','q-sprout','q-bud'][stage];
 const water=(to,plant=false)=>{
  const can=[v?79:77,47,27,25];
  const b=c.act('can','t-can',can,'给花盆浇水',[65,to[1]-17,24,22],()=>{
    c.finish('qPlantWait',{plant,flower});
   },{ms:630,angle:-36,hold:1100,sound:'swish',tol:[26,31],begin:(el,d,t)=>c.later(t*.7,()=>{
    drops(g,55,to[1]-18,50,to[1],9);Sound.fx('rain')
   })});
  c.aim(to);
  const intro=stage===1?'qPlantHi':stage===2?'qPlantBud':null;
  c.prompt('qPlantWater',plant?5:1,plant?5:1,b);
  if(intro&&!c.silent){
    g.drop(g.askTimer);g.askTimer=c.later(120,()=>{
      c.say(intro);
      c.later(450,()=>g.whenSpoken(intro,()=>{if(!g.locked&&!g.done&&g.lastLine===intro)c.say('qPlantWater')}));
    });
  }
 };
 function insects(y=44){
  for(const [key,x,line] of [['bee',22,'qPlantBee'],['butterfly',79,'qPlantButterfly']]){
   const rect=[x,y+(key==='bee'?-4:5),v?23:17,17];
   c.tap(key,'t-'+key,rect,key==='bee'?'蜜蜂采蜜':'蝴蝶闻花',el=>{
    c.say(line);Sound.fx('chirp');
    move(el,key==='bee'?43:58,y-4,14,15,640);
    g.drop(el.return);el.return=c.later(1650,()=>move(el,...rect,760))
   },'tiny-insect',{drag:true});
  }
 }
 if(p?.stage===3){
  s.flower=p.flower;
  const pot=fitProp(c,50,56,46,48,.61);
  insects(39);
  const b=c.act('display',flowerPics[flower],pot,'把花放到窗边',[50,47,37,42],()=>{
    s.harvest=true;c.finish(['qPlantDaisy','qPlantSunny','qPlantRed'][flower],{harvest:true,flower});
   },{ms:660,anywhere:true,hold:820,begin:()=>{c.backdrop(v?'q-upright':'q-familyroom');$$('.tiny-insect',c.layer).forEach(disappear);c.say('qPlantKeep')}});
  b.classList.add('care-hero');
  c.prompt('qPlantBloom',1,1,b);return;
 }
 if(p?.watered){
  growImg(smallPic,stage);insects(47);
  const sun=c.tap('sun','t-sun',[50,26,v?23:19,19],'晒晒太阳',el=>{c.say('qPlantSun');Sound.fx('chime');pose(el,'turning',900);pose($('.planted',c.layer),'growing',760)});
  const moon=c.tap('moon','t-moon',[21,73,19,14],'和种子说晚安',el=>{c.say('qPlantSleep');Sound.fx('night');pose(el);c.layer.classList.toggle('moon-time')});
  c.prompt('qPlantWait');
  bar.classList.add('care-choices');
  careLink(bar,'K0',()=>c.go('K0',true),'care-choice','回小屋');
  careLink(bar,'B0',()=>c.go('B0'),'care-choice next-choice','去花园','t-can');
  careLink(bar,'K10',()=>c.go('K10',true,{tab:'flowers'}),'care-choice','看花册','q-tulip');
  return;
 }
 if(p){const soil=growImg(smallPic,stage);water(soil);return}
 const n=s.step;
 if(n===0){
  const pot=growImg('q-soil',0);let first;
  for(let i=0;i<3;i++){
   const b=c.act('flower'+i,'q-packet'+i,[22+i*28,32,22,24],flowerNames[i],null,()=>{
    s.flower=i;c.next()
   },{ms:860,begin:()=>c.say(['qPlantDaisy','qPlantSunny','qPlantRed'][i])});
   littleLabel(b,flowerNames[i]);first??=b;
  }
  c.prompt('qPlantSeed',1,5,first);return
 }
 const soil=growImg('q-soil',0);
 if(n===4){water(soil,true);return}
 c.art('q-packet'+s.flower,[22,30,20,21]);
 if(n===2||n===3)c.art(null,[50,soil[1],12,4],'soil-hole');
 if(n===3)c.art('q-seed',[50,soil[1]-1,8,6]);
 const drop=n===2;
 const b=c.act(drop?'seed':n===1?'dig':'cover',drop?'q-seed':'q-shovel',[73,35,drop?15:21,drop?14:22],drop?'放进一颗种子':n===1?'挖个小坑':'盖上松土',[53,soil[1]-(drop?1:6),drop?8:20,drop?7:19],()=>c.next(),{
   ms:600,hold:420,sound:'swish',begin:(el,d,t)=>c.later(t,()=>pose(el,'wiping',390))
  });
 c.aim(soil);c.prompt(['','qPlantDig','qPlantDrop','qPlantCover'][n],n+1,5,b);
};
}
