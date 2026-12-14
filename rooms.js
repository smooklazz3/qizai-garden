'use strict';
// 资源没下全时保留重新打开入口，等对应的主脚本可用后再注册互动。
if(typeof ROOM_GAMES==='object'){
// 每个物件都保留单点入口。拖动与轻触共用结果，孩子松手后物件会回到可触摸的地方。
function putBack(el,rect,ms=410){move(el,...rect,ms)}
function byOrientation(g,fn){
 fn();vertical.addEventListener?.('change',fn);g.cleanupFns.push(()=>vertical.removeEventListener?.('change',fn))
}
function toyChip(g,label,fn,x,y,mark,cls=''){
 const el=button(label,(_,b)=>{if(g.live()){g.suggest(null);fn(b)}},'mini-choice '+cls,g.scene,mark+'<span>'+safe(label)+'</span>');
 el.style.left=x+'%';el.style.top=y+'%';return el;
}
const countNames=['','one','two','three','four','five'];

// 小池塘 · 揭荷叶、声音捉迷藏、自由游泳、捏泡泡
ROOM_GAMES.A=(g,s)=>{
 g.bg('pond');
 s.swimmers??={duck:[44,51],frog:[76,42],fish:[66,71],turtle:[22,71],crab:[86,70],boat:[15,40]};
 if(!Object.hasOwn(s,'hidden'))s.hidden='duck';s.leaf??=[44,51];
 const friends={},sizes={duck:[23,25],frog:[20,20],fish:[16,15],turtle:[19,17],crab:[14,15],boat:[18,17],leaf:[15,14]};
 g.use('water',[50,57,100,63],(_,d)=>{
   const {x,y}=d.pos;ripple(g,x,y);Sound.fx('plop');
   if(!s.hidden)travel('duck',d.pos);
   else {g.tell('under','leaf');g.suggest(cover)}
 },{label:'点水面，让小鸭游过来',sprite:null,silentTap:true});
 const wake=(k)=>{
  const [x,y]=s.swimmers[k];ripple(g,x,y+5);
  if(k==='duck'||k==='frog')Sound.fx(k==='duck'?'quack':'croak');
  else Sound.fx(k==='boat'?'swish':'plop');
 };
 function separate(k,x,y){
   // 保留一个可单独点击的中心点，放在同一位置时自动靠在一起。
   const others=Object.entries(s.swimmers).filter(([key])=>key!==k);
   if(!s.hidden&&k!=='leaf')others.push(['leaf',s.leaf]);
   const choices=[[x,y],...Array.from({length:6},(_,j)=>Array.from({length:10},(_,i)=>[10+i*8.9,34+j*8])).flat()];
   let best,bestD=Infinity;
   for(let [a,b] of choices){
     a=clamp(a,10,90);b=clamp(b,32,75);
     const cost=Math.hypot(a-x,b-y)+others.reduce((sum,[key,[cx,cy]])=>{
       const gapX=(sizes[k][0]+sizes[key][0])*.4,gapY=(sizes[k][1]+sizes[key][1])*.4;
       return sum+Math.max(0,1-Math.hypot((cx-a)/gapX,(cy-b)/gapY))*180;
     },0);
     if(cost<bestD){bestD=cost;best=[a,b]}
   }
   return best;
 }
 function travel(k,pos=null){
   const el=friends[k],[x,y]=s.swimmers[k];
   const [a,b]=separate(k,pos?.x??(x>50?17+Math.random()*20:66+Math.random()*19),k==='crab'?y:pos?.y??(k==='boat'?37:40+Math.random()*32));
   s.swimmers[k]=[a,b];wake(k);
   if(k==='frog'){pose(el,'jumping',730);move(el,a,b,undefined,undefined,600);move(pad,a,b+6,undefined,undefined,610)}
   else if(k==='duck'||k==='fish'||k==='turtle'){
     swim(g,el,a,b,k==='fish'?590:k==='turtle'?1750:900);
     if(k==='fish')for(let i=0;i<3;i++)addBubble(clamp(a+(i-1)*11,8,92),clamp(b-15-i%2*11,23,60));
   }else move(el,a,b,undefined,undefined,800);
   g.nameIt(k,'do_'+k,!!pos);
 }
 const pad=g.art('t-pad',s.swimmers.frog[0],s.swimmers.frog[1]+6,22,16);
 let call=false,answer='duck',callTimer;
 function stopCall(){
   call=false;g.drop(callTimer);callButton.classList.remove('active');g.review=null;
 }
 function listenAgain(){
   if(!call)return;
   g.tell('findVoice',null,'natural',true);
   g.drop(callTimer);callTimer=g.after(options.sound?1150:150,()=>{
     if(!call)return;
     g.whenSpoken('findVoice',()=>{
       if(!call)return;
       wake(answer);g.suggest(friends[answer]);if(!options.sound)g.guide();
     });
   });
 }
 for(const k of ['boat','crab','turtle','frog','fish','duck']){
   const el=g.use(k,[...s.swimmers[k],...sizes[k]],(el,d)=>{
     if(call){
       wake(k);pose(el,'jumping',740);
       if(k===answer){
        g.drop(callTimer);g.burst(el);g.tell(k==='duck'?'duckHere':'frogHere',k);
        stopCall();s.lastCall=k;
       }else{g.tell('see_'+k,k,'natural');g.suggest(friends[answer]);g.drop(callTimer);callTimer=g.after(1550,()=>wake(answer))}
       if(d.moved)putBack(el,[...s.swimmers[k],...sizes[k]]);
       return;
     }
     g.suggest(null);travel(k,d.moved?d.pos:null)
   },{drag:true,cls:k==='crab'?'':'floating'});
   friends[k]=el;
 }
 const cover=g.use('leaf',[...s.leaf,28,28],(el,d)=>{
   el.querySelector('.glints')?.remove();
   if(s.hidden)reveal(d.moved?d.pos:null);
   else{
     const {x,y}=d.pos;
     const sorted=Object.entries(s.swimmers).sort(([,a],[,b])=>Math.hypot(a[0]-x,a[1]-y)-Math.hypot(b[0]-x,b[1]-y));
     if(d.moved)hide(sorted[0][0]);else hide();
   }
 },{label:'揭开荷叶或盖住小伙伴',drag:true,cls:'pond-leaf'});
 function hide(k=null){
   stopCall();
   s.hidden=k||shuffled(['duck','frog','turtle','crab','boat'].filter(key=>key!==s.lastHidden))[0];
   s.leaf=s.swimmers[s.hidden];friends[s.hidden].classList.add('hidden-friend');
   putBack(cover,[...s.leaf,28,28],520);Sound.fx('swish');g.suggest(cover);
   g.tell(s.hidden==='duck'?'hideMore':'PA','leaf');
 }
 function reveal(pos=null,quiet=false){
   const k=s.hidden;if(!k)return;
   const friend=friends[k];friend.classList.remove('hidden-friend');pose(friend,'growing',590);g.burst(friend);
   s.lastHidden=k;s.hidden=null;s.leaf=separate('leaf',pos?.x??46,pos?.y??73);
   putBack(cover,[...s.leaf,15,14],470);g.suggest(null);
   if(!quiet){wake(k);g.nameIt(k)}
 }
 const callButton=toyChip(g,'听叫声',b=>{
   g.endMission?.();if(s.hidden)reveal(null,true);
   call=true;answer=s.lastCall==='duck'?'frog':s.lastCall==='frog'?'duck':Math.random()>.5?'duck':'frog';
   b.classList.add('active');g.review=listenAgain;listenAgain();
 },17,20,icon('sound'),'call-friends');
 let bubblesLive=[];
 function addBubble(x,y){
  if(bubblesLive.length>=4){const i=bubblesLive.findIndex(el=>!el.classList.contains('helper-target'));if(i!==-1)bubblesLive.splice(i,1)[0].remove()}
  const b=g.use('bubble',[x,y,11,13],el=>{
    Sound.fx('plop');g.burst(el);el.remove();bubblesLive=bubblesLive.filter(q=>q!==el);
    g.nameIt('bubble');g.suggest(null);
  },{cls:'toy-bubble'});
  bubblesLive.push(b);
  const popAfterPlay=()=>{if(b.classList.contains('helper-target')){g.after(2500,popAfterPlay);return}b.remove();bubblesLive=bubblesLive.filter(q=>q!==b)};
  g.after(8000,popAfterPlay);
 }
 g.action('吹泡泡',()=>{for(const [x,y] of [[36,31],[51,26],[64,33],[49,45]])addBubble(x,y);g.tell('blowBubbles','bubble');Sound.fx('plop')},childImage('t-bubble'));
 g.preparePrompt=key=>{
   if(call)stopCall();
   if(key==='.pond-leaf'&&!s.hidden)hide('duck');
   if(key==='duck'&&s.hidden==='duck')reveal(null,true);
   if(key===s.hidden&&key!=='.pond-leaf')reveal(null,true);
   if(key==='bubble'&&!bubblesLive.length)addBubble(53,32);
 };
 if(s.hidden){friends[s.hidden].classList.add('hidden-friend');signal(cover);g.intro('PA',cover)}
 else {put(cover,...s.leaf,15,14);g.intro('playOn',friends.duck)}
};

// 小花园 · 三块花圃分别生长。既能直接浇水，也能拖着水壶选一块地。
ROOM_GAMES.B=(g,s)=>{
 g.bg('meadow');const prior=Growth.open().garden;s.beds=prior.beds.slice();s.picked=prior.picked;
 const pots=[],positions=[19,49,78],stages=['soil','leaf','bud','daisy'];
 const rainBow=g.art(null,50,42,70,48,'rainbow');
 rainBow.innerHTML=svg(['#e87965','#ffc756','#91c775','#5bb2cc','#b895cd'].map((c,i)=>'<path d="M'+(10+5*i)+' 85a'+(70-i*5)+' '+(70-i*5)+' 0 0 1 '+(140-10*i)+' 0" stroke="'+c+'" stroke-width="6"/>').join(''),'0 0 160 94');
 const bloom=(n)=>{
  const level=s.beds[n],el=pots[n];replaceArt(el,'t-'+stages[level]);
  put(el,positions[n],level===0?69:level===1?63:57,level===0?21:level===1?16:21,level===0?14:level===1?18:33);
  el.setAttribute('aria-label',['种子','小苗','花苞','摘一朵花'][level]);el.dataset.level=level;
  el.style.setProperty('--hue',level===3?[0,-40,18][n]+'deg':'0deg');
  rainBow.classList.toggle('appears',s.beds.every(n=>n===3));
 };
 const thirsty=()=>s.beds.indexOf(Math.min(...s.beds));
 function water(n,announce=true){
  if(s.beds[n]===3){
    if(announce)pick(n);return;
  }
  s.beds[n]++;Growth.saveGarden(s);bloom(n);const el=pots[n];pose(el,'growing',640);
  if(s.beds[n]===3)g.burst(el);
  if(announce)g.tell(s.beds.every(t=>t===3)?'rainbow':['','sprout','grow','do_flower'][s.beds[n]],s.beds[n]===1?'leaf':'flower');
  g.suggest(s.beds[n]===3?bee:el);
 }
 function pick(n){
  if(s.picked===5){g.tell('full','basket');g.suggest(basket);return}
  s.picked++;s.beds[n]=0;Growth.saveGarden(s);const flower=g.art('t-daisy',positions[n],59,14,24,'picked-daisy');
  g.after(30,()=>move(flower,91,45,7,12,700,20));g.after(780,()=>{flower.remove();showBunch()});
  Sound.fx('chime');bloom(n);g.tell('againSeed','flower');g.suggest(can);
 }
 for(let i=0;i<3;i++){
   g.art('t-soil',positions[i],69,21,14);
   const el=g.use('flower',[positions[i],60,20,32],()=>pour(i),{cls:'plant'});
   pots.push(el);bloom(i);
 }
 let returnJob;
 const can=g.use('can',[33,43,20,21],(el,d)=>{
    const index=d.moved?clamp(Math.round((d.pos.x-19)/30),0,2):thirsty();
    pour(index,true);
 },{drag:true,cls:'water-can'});
 function pour(i,fromCan=false){
   if(s.beds[i]===3&&!fromCan){pick(i);return}
   const x=positions[i];
   g.drop(returnJob);move(can,x+10,42,19,19,350,-32);
   g.after(240,()=>drops(g,x+1,44,x,65,8));Sound.fx('rain');
   if(s.beds[i]<3)water(i);else g.tell('washFlower','can');
   returnJob=g.after(1100,()=>move(can,33,43,20,21,490));
 }
 const sun=g.use('sun',[15,21,18,19],el=>{
   pose(el,'turning',1550);g.burst(el);Sound.fx('chime');const i=thirsty();water(i,false);
   g.tell(s.beds.every(t=>t===3)?'rainbow':'do_sun','sun');
 },{cls:'floating'});
 const cloud=g.use('cloud',[51,23,23,17],el=>{
   pose(el);Sound.fx('rain');
   positions.forEach((x,i)=>{drops(g,50+(i-1)*9,27,x,61,11);water(i,false)});
   g.tell(s.beds.every(t=>t===3)?'rainbow':'rainfall','cloud');
 },{cls:'floating'});
 const pin=g.use('wind',[83,23,17,18],el=>{
   pose(el,'turning',1600);Sound.fx('wind');g.nameIt('wind');
   move(cloud,parseFloat(cloud.style.left)>49?37:54,24,undefined,undefined,1150);
   for(const el of pots)pose(el);
 },{cls:'bladed',move:(_,el,p)=>{if(!p.twirl){p.twirl=true;pose(el,'turning',1650)}}});
 const basket=g.use('basket',[91,49,15,14],el=>{
   if(s.picked){g.tell(countNames[s.picked],'flower');g.burst(el);Sound.fx('chime');s.picked=0;Growth.saveGarden(s);showBunch()}
   else{g.tell('do_basket','basket');g.suggest(pots[thirsty()])}
 });
 function showBunch(){
  $$('.bunch',g.scene).forEach(el=>el.remove());
  for(let j=0;j<Math.min(5,s.picked);j++){const f=g.art('t-daisy',90+(j%3-1)*3,44-Math.floor(j/3)*4,7,10,'bunch');f.style.rotate=(j%3-1)*20+'deg'}
 }
 showBunch();
 function visit(el,d,k){
   const i=d.moved?clamp(Math.round((d.pos.x-19)/30),0,2):s.beds.indexOf(Math.max(...s.beds));
   const flower=s.beds[i]===3;
   move(el,positions[i]+7,flower?48:56,12,14,600);
   if(!flower)water(i,false);else g.burst(pots[i]);
   Sound.fx('swish');g.tell(k==='bee'&&flower?'buzz':'do_'+k,k);
   g.drop(el.returnJob);el.returnJob=g.after(1480,()=>putBack(el,el.home,770));
 }
 const bee=g.use('bee',[65,40,12,13],(el,d)=>visit(el,d,'bee'),{drag:true,cls:'floating'});bee.home=[65,40,12,13];
 const butterfly=g.use('butterfly',[9,42,13,14],(el,d)=>visit(el,d,'butterfly'),{drag:true,cls:'floating'});butterfly.home=[9,42,13,14];
 g.action('再种一回',()=>{s.beds=[0,0,0];Growth.saveGarden(s);pots.forEach((_,i)=>bloom(i));g.tell('fresh');g.suggest(can)},icon('replay'));
 g.intro('PB',can);
};

// 野餐会 · 食物能在篮子、桌面和七仔之间来回移动
ROOM_GAMES.C=(g,s)=>{
 g.frame('cloth');s.foods??=['apple','banana','pear','berry'];s.basket??=[];s.bites??=0;s.stock??=['melon','orange','carrot'];
 const menu=g.room.words.filter(k=>k!=='basket');
 const positions=[[15,49],[84,49],[18,72],[82,72]];
 const basket=g.use('basket',[50,67,34,36],()=>{
   if(requested){repeatOrder();return}
   if(s.basket.length)share(s.basket[0]);else{g.tell('do_basket','basket');g.suggest(items[0])}
 },{cls:'picnic-basket'});
 const items=[];
 let requested=null,served=0,later;
 const panda=g.use('panda',[50,23,32,29],()=>{
   if(requested){repeatOrder();return}
   const i=s.basket[0]??(s.bites%4);share(i);
 },{label:'喂七仔吃一口',sprite:null,cls:'ghost'});
 function layout(animate=false){
   items.forEach((el,i)=>{
     const j=s.basket.indexOf(i);
     const rect=j===-1?[...positions[i],21,21]:[39+11*j,57.5+(j%2)*1.4,11.5,13.8];
     if(animate)putBack(el,rect,420);else put(el,...rect);
     el.classList.toggle('picked-fruit',j>=0);el.dataset.toy=s.foods[i];
     el.setAttribute('aria-label',WORDS[s.foods[i]][0]+(j<0?'放进篮子':'分给七仔'));
     replaceArt(el,pictureKey(s.foods[i]));
   });
 }
 function replace(i){
   if(!s.stock.length)s.stock=shuffled(menu.filter(k=>!s.foods.includes(k)));
   const next=s.stock.shift();s.foods[i]=next;
 }
 const order=toyChip(g,'点餐',()=>{
   if(requested){stopOrder();g.tell('moreSnack');return}
   g.endMission?.();g.drop(later);served=0;askFood();
 },83,24,childImage('t-plate'),'order-food');
 function stopOrder(){
   g.drop(later);requested=null;served=0;g.suggest(null);g.review=null;
   order.classList.remove('active');order.setAttribute('aria-label','七仔点餐');
   order.innerHTML=childImage('t-plate')+'<span>点餐</span>';
 }
 function repeatOrder(){
   if(!requested)return;
   g.drop(later);
   g.tell('order_'+requested,requested,'both',true);
   g.suggest(items[s.foods.indexOf(requested)]);
 }
 function askFood(){
   const fresh=s.foods.filter(k=>k!==s.lastOrder);
   requested=shuffled(fresh.length?fresh:s.foods)[0];
   order.classList.add('active');order.setAttribute('aria-label','结束点餐，继续自由玩');
   order.innerHTML=childImage(pictureKey(requested))+'<span>'+(served+1)+' / 3</span>'+icon('close');
   g.review=repeatOrder;repeatOrder();
 }
 g.preparePrompt=()=>{if(requested||served)stopOrder()};
 function give(i){
   if(!requested)return;
   const key=s.foods[i],el=items[i];layout(true);
   g.drop(later);Sound.fx('plop');
   if(key!==requested){
    pose(el);g.tell('see_'+key,key,'natural',true);g.suggest(items[s.foods.indexOf(requested)]);
    later=g.after(1300,()=>g.whenSpoken('see_'+key,()=>{if(requested&&g.prompt==='see_'+key){repeatOrder();g.guide()}}));return;
   }
   s.lastOrder=key;served++;g.burst(el);share(i,'thankFood');
   if(served===3){stopOrder();g.burst(panda);Sound.fx('chime');return}
   requested=null;g.suggest(null);g.review=null;
   order.innerHTML=childImage('t-plate')+'<span>点餐</span>';
   order.classList.remove('active');order.setAttribute('aria-label','继续点餐');
   later=g.after(900,()=>g.whenSpoken('thankFood',()=>{if(g.prompt==='thankFood'&&served&&!g.inMission?.())askFood()}));
 }
 function share(i,response){
   const el=items[i];if(!el)return;
   const k=s.foods[i];s.bites++;
   const [x,y]=[parseFloat(el.style.left),parseFloat(el.style.top)];
   const piece=g.art(pictureKey(k),x,y,15,17,'fruit-bite');
   s.basket=s.basket.filter(idx=>idx!==i);replace(i);layout(true);
   Sound.fx('swish');g.tell(response||(s.bites%2?'share':'yummy'),k,'both',!!response);g.suggest(null);
   g.after(24,()=>move(piece,51,26,7,7,500));
   g.after(575,()=>{piece.remove();wink($('.frame-image',g.scene),'nose',680);g.burst(panda);Sound.fx('plop')});
 }
 for(let i=0;i<4;i++){
   const el=g.use(s.foods[i],[...positions[i],21,21],(el,d)=>{
     if(requested){give(i);return}
     const k=s.foods[i],held=s.basket.includes(i);
     if(d.moved&&d.pos.y<40){share(i);return}
     if(held&&d.moved&&Math.abs(d.pos.x-50)>20){s.basket=s.basket.filter(j=>j!==i);g.tell('see_'+k,k);layout(true);return}
     if(held){share(i);return}
     if(s.basket.length===3){
       layout(true);g.tell('full','basket');g.suggest(panda);pose(basket);return
     }
     s.basket.push(i);layout(true);Sound.fx('plop');g.nameIt(k);g.suggest(s.basket.length===3?basket:panda);
   },{drag:true,cls:'picnic-food'});
   items.push(el);
 }
 layout();
 g.action('换一盘',()=>{
   stopOrder();const other=shuffled(menu.filter(k=>!s.foods.includes(k)));s.basket=[];
   s.foods=[...other,s.foods[Math.floor(Math.random()*4)]];
   s.stock=shuffled(menu.filter(k=>!s.foods.includes(k)));
   layout(true);items.forEach(el=>pose(el,'growing',600));Sound.fx('flip');g.tell('findFood');g.suggest(items[0])
 });
 g.intro('PC',items[0]);
};

// 穿衣镜 · 同类换装，帽子、眼镜、领结和鞋袜能自由搭配
ROOM_GAMES.D=(g,s)=>{
 g.bg('floor');s.wearing??={};
 const platform=put(make('div','dress-stand',g.scene),50,50,56,67);
 img('t-dress','dress-doll',platform);g.targetBox=platform;
 const wardrobe={hat:'head',sunhat:'head',glasses:'eyes',bow:'neck',boots:'feet',sock:'feet'};
 const positions=[[14,24],[86,24],[14,47],[86,47],[14,71],[86,71]],pieces={},shelf=[];
 const nose=g.use('nose',[50,31,25,16],el=>{
   wink($('.dress-doll',g.scene),'nose',750);Sound.fx('plop');g.burst(el);g.nameIt('nose');
 },{sprite:null,cls:'ghost'});
 function layout(){
   const wornRect={hat:[50,9,93,28],sunhat:[50,9,106,26],glasses:[50,26,62,20],bow:[50,46,40,16],
       boots:[50,92,74,23],sock:[50,92,71,22]};
   for(const [part,node]of Object.entries(pieces))put(node,...wornRect[s.wearing[part]]);
 }
 function wear(k,force=false){
   const part=wardrobe[k],old=s.wearing[part];
   pieces[part]?.remove();delete pieces[part];
   if(old===k&&!force){delete s.wearing[part];return false}
   s.wearing[part]=k;
   const art=g.art(pictureKey(k),50,40,20,21,'worn wear-'+part);
   if(k==='sock'){art.classList.add('sock-pair');img('t-sock','object',art)}
   if(k==='glasses'){
     const shape='<g stroke="#b5302b" stroke-width="6" fill="#ffe6b423"><circle cx="27" cy="24" r="20"/><circle cx="83" cy="24" r="20"/><path d="M47 21Q55 13 63 21"/></g><path d="M12 19Q14 8 26 9M68 19Q71 8 82 9" stroke="#fff8e5" stroke-width="2.8"/>';
     art.innerHTML=svg(shape,'0 0 110 49');
   }
   pieces[part]=art;layout();pose(art,'growing',650);return true
 }
 const indicate=()=>shelf.forEach(el=>el.setAttribute('aria-pressed',String(s.wearing[wardrobe[el.dataset.toy]]===el.dataset.toy)));
 Object.keys(wardrobe).forEach((k,i)=>{
  const base=[...positions[i],20,17];
  const el=g.use(k,base,(el,d)=>{
    const on=wear(k,d.moved);indicate();putBack(el,base);Sound.fx('swish');
    if(on){g.nameIt(k,'do_'+k,true);g.burst(pieces[wardrobe[k]])}
    else g.tell(wardrobe[k]==='head'?'hatOff':'off',k);
    g.suggest(nose);
  },{drag:true,parent:g.scene,cls:'wardrobe-option'});
  shelf.push(el);
 });
 for(const key of Object.values(s.wearing))wear(key,true);
 byOrientation(g,layout);indicate();
 g.action('搭一套',()=>{
   const outfit=[s.wearing.head==='hat'?'sunhat':'hat','bow',s.wearing.feet==='boots'?'sock':'boots'];
   if(!s.wearing.eyes)outfit.push('glasses');
   for(const part of Object.keys(pieces)){pieces[part].remove();delete pieces[part]}
   s.wearing={};outfit.forEach(k=>wear(k,true));indicate();Sound.fx('chime');g.burst(nose);g.tell('look','panda');
 });
 g.intro('PD',shelf[0]);
};

// 积木屋 · 挑形状、放高、拿回、推倒。位置和顺序在这一轮会保留。
ROOM_GAMES.E=(g,s)=>{
 g.bg('floor');s.stack??=[];
 const tower=[],choices=[],positions=[[14,26],[14,50],[14,74],[86,28],[86,53]];
 const base=g.use('build',[50,73,42,20],()=>{
   if(!s.stack.length){add('blue');return}
   g.tell(countNames[s.stack.length]);tower.forEach((el,i)=>g.after(i*280,()=>{if(!el.isConnected)return;pose(el,'jumping',680);Sound.fx('xylo',i)}));
 },{label:'数一数塔上的积木',sprite:null,cls:'build-base'});
 const num=make('span','tower-number',base);
 const guide=make('span','tower-outline',g.scene);
 function count(){
   num.textContent=s.stack.length||'+';base.setAttribute('aria-label','积木数量 '+s.stack.length);
   guide.style.top=(70-12*s.stack.length)+'%';guide.hidden=s.stack.length>=5;
 }
 function take(n){
   const [k]=s.stack.splice(n,1);
   const [item]=tower.splice(n,1);item.remove();
   tower.forEach((el,i)=>move(el,50,70-12*i,undefined,undefined,320));
   count();Sound.fx('plop');g.tell(s.stack.length?countNames[s.stack.length]:'down',k);g.suggest(choices[0]);
 }
 function add(k,initial=false,from=null){
   const i=tower.length;
   if(!initial){
     if(i>=5){g.tell('high',k);g.suggest(tower.at(-1));tower.forEach(el=>pose(el));return}
     s.stack.push(k);
   }
   const y=70-12*i;
   const el=g.use(k,[50,y,23,13.2],node=>take(tower.indexOf(node)),{label:'拿走'+WORDS[k][0],cls:'tower-piece',drag:true});
   tower.push(el);count();
   if(initial)return;
   if(from){
     put(el,...from,22,15);void el.offsetWidth;move(el,50,y,23,13.2,440);
   }
   Sound.fx('xylo',i);pose(el,'growing',610);g.suggest(null);
   if(s.stack.length===5){g.burst(el);Sound.fx('chime');g.tell('high',k)}
   else g.nameIt(k,countNames[i+1]);
 }
 g.room.words.forEach((k,i)=>{
   const rect=[...positions[i],19,17.5];
   const el=g.use(k,rect,(el,d)=>{
     add(k,false,d.moved?[d.pos.x,d.pos.y]:positions[i]);putBack(el,rect,350);
   },{drag:true,cls:'block-choice'});
   choices.push(el);
 });
 s.stack.forEach(k=>add(k,true));count();
 function tumble(){
   if(!tower.length){g.tell('againTower');g.suggest(choices[0]);return}
   for(const [i,el]of tower.entries()){
     el.disabled=true;move(el,30+(i%2)*36+Math.random()*7,67+Math.random()*8,16,14,470+i*95,(i%2?1:-1)*(90+Math.random()*110));
     g.after(460+i*105,()=>{Sound.fx(i%2?'big':'small');disappear(el);g.after(570,()=>el.remove())})
   }
   tower.length=0;s.stack=[];count();g.tell('down');g.suggest(choices[1]);
 }
 toyChip(g,'推倒',tumble,86,74,icon('replay'),'topple');
 g.action('数一数',()=>{
   if(!tower.length){g.tell('colorPick');g.suggest(choices[0]);return}
   const chain=tower.slice();let i=0;
   function next(){
    if(!chain[i]?.isConnected||chain[i]!==tower[i])return;
    const id=countNames[++i];g.tell(id);g.burst(chain[i-1]);pose(chain[i-1]);
    g.after(760,()=>{if(g.prompt===id)g.whenSpoken(id,()=>{if(g.prompt===id)next()})})
   }
   next();
 },icon('play'));
 g.preparePrompt=(key)=>{
  if(key.startsWith('.block-choice')&&tower.length===5)return ['.topple','pushDown'];
 };
 g.intro('PE',choices[0]);
};

// 小车站 · 同一条路换不同交通工具，灯真的能让车停在原处
ROOM_GAMES.F=(g,s)=>{
 g.bg('street');s.vehicle??='bus';s.green??=true;s.carPos??=22;s.direction??=1;s.rate??=1;s.going??=false;
 const keys=['bus','car','bike','train'],vehicleFx={bus:'horn',car:'motor',bike:'bell',train:'train'};
 const light=g.use('light',[89,36,15,30],el=>{
   s.green=!s.green;updateLight();Sound.fx(s.green?'chime':'tap');
   g.tell(s.green?'greenGo':'redStop','light');if(s.green&&!s.going)s.going=true;g.suggest(s.green?car:light);
 },{cls:'road-light',sprite:null});
 const post=make('span','stoplight',light);post.innerHTML='<i></i><i></i><i></i>';
 function updateLight(){
  post.classList.toggle('green',s.green);
  light.setAttribute('aria-label',s.green?'绿灯亮，点我变红灯':'红灯亮，点我变绿灯');
 }
 g.use('plane',[22,23,25,18],(el,d)=>{
  const side=(d.moved?d.pos.x:parseFloat(el.style.left)<50?76:20)<45;
  const [x,y]=[clamp(d.moved?d.pos.x:side?20:76,side?13:72,side?38:77),clamp(d.moved?d.pos.y:23,20,29)];
  $('.object',el).style.transform=x<(d.moved?d.start.x:parseFloat(el.style.left))?'scaleX(-1)':'';
  move(el,x,y,undefined,undefined,1550);Sound.fx('swish');g.nameIt('plane');g.suggest(null);
 },{drag:true,cls:'floating'});
 const garage=[];
 function setVehicle(){
   const k=s.vehicle;
   replaceArt(car,'t-'+(k==='bus'?'sidebus':k==='car'?'sidecar':k));
   car.dataset.toy=k;car.setAttribute('aria-label','开动或停下'+WORDS[k][0]);
   for(const b of garage)b.setAttribute('aria-pressed',String(b.dataset.toy===k));
   updateVehicle();
 }
 function updateVehicle(){
   car.style.left=s.carPos+'%';
   $('.object',car).style.transform=s.direction<0?'scaleX(-1)':'';
 }
 keys.forEach((k,i)=>{
   const el=g.use(k,[15+i*18,46,16,16],()=>{
      s.vehicle=k;s.going=true;setVehicle();
      Sound.fx(vehicleFx[k]);g.nameIt(k);g.suggest(s.green?null:light);
   },{cls:'garage-choice'});
   garage.push(el);
 });
 const car=g.use(s.vehicle,[s.carPos,71,31,22],(el,d)=>{
   if(!s.green){el.style.top='71%';updateVehicle();Sound.fx('tap');g.tell('redStop','light');g.suggest(light);return}
   if(d.moved){s.direction=d.pos.x>=d.start.x?1:-1;s.carPos=clamp(d.pos.x,15,85);s.going=true;el.style.top='71%';updateVehicle()}
   else s.going=!s.going;
   Sound.fx(s.going?vehicleFx[s.vehicle]:'tap');
   g.tell(s.going?'do_'+s.vehicle:'stop',s.vehicle);g.suggest(null);
 },{drag:true,cls:'on-road'});
 const speed=toyChip(g,'快一点',b=>{
  s.rate=s.rate===1?1.95:1;s.going=true;speedText();g.tell(!s.green?'redStop':s.rate>1?'fast':'slow',s.vehicle);
  Sound.fx('motor');g.suggest(s.green?null:light);
 },58,22,icon('play'),'faster');
 function speedText(){
  const label=s.rate===1?'快一点':'慢一点';$('span',speed).textContent=label;speed.setAttribute('aria-label',label);
 }
 setVehicle();updateLight();speedText();
 let frame=0,last=0;
 function travel(t){
   if(g.dead)return;
   const dt=Math.min(50,t-last);last=t;
   if(g.live()&&s.green&&s.going&&g.pointer?.el!==car){
     const velocity=({bus:15,car:21,bike:13,train:18})[s.vehicle]*s.rate;
     s.carPos+=s.direction*velocity*dt/1000;
     if(s.carPos>=85||s.carPos<=15){s.direction*=-1;s.carPos=clamp(s.carPos,15,85)}
     updateVehicle();
   }
   frame=requestAnimationFrame(travel);
 }
 frame=requestAnimationFrame(travel);g.cleanupFns.push(()=>cancelAnimationFrame(frame));
 g.action('按喇叭',()=>{Sound.fx(vehicleFx[s.vehicle]);pose(car);g.nameIt(s.vehicle);g.burst(car)},icon('sound'));
 g.intro('PF',car);
};

// 音乐屋 · 真正按拍下的间隔重放。只记按键和间隔，不采集声音。
ROOM_GAMES.G=(g,s)=>{
 g.frame('room');s.pattern??=[];s.demo??=0;
 const instruments={},keys=['drum','smallDrum','shaker','tamb'],effects=['big','small','shaker','tamb'];
 const colors=['#da5843','#f38b45','#efba36','#7cad60','#5299b4','#8f70ae'];
 const history=make('div','notes-strip',g.scene);
 function dots(){
  history.replaceChildren();
  for(const [k] of s.pattern){
    const note=make('i','',history);note.style.background=colors[Number.isInteger(k)?k:keys.indexOf(k)];
  }
 }
 const xylo=g.use('xylo',[50,71,63,27],()=>{},{
   cls:'xylo-keys',down:true,silentTap:true,move:(pos,el,p)=>{
     const rect=el.getBoundingClientRect(),parent=el.parentNode.getBoundingClientRect();
     const localX=(pos.x*parent.width/100+parent.left-rect.left)/rect.width;
     const k=clamp(Math.floor(localX*6),0,5);
     if(k!==p.note){p.note=k;hit(k)}
   }
 });
 // 分解为六个独立音条，手指滑过相邻音条也会响。
 const pads=make('span','xylo-pads',xylo);$('.object',xylo).remove();
 for(let i=0;i<6;i++){
   const bar=make('span','tone-bar',pads);bar.style.setProperty('--ink-bar',colors[i]);bar.style.height=100-i*5+'%';
   instruments[i]=bar;
 }
 let lastAt=-Infinity,lastWord=-Infinity,sequence=[],demoStep=0,copy=false;
 function cancelMusic(){
   for(const j of sequence)g.drop(j);sequence=[];
   $$('.playing,.copy-now',g.scene).forEach(el=>el.classList.remove('playing','copy-now'));
   if(replayButton)replayButton.classList.remove('active');
 }
 function playBeat(k){
   const el=instruments[k];wink(el,'beat',350);
   Sound.fx(typeof k==='number'?'xylo':effects[keys.indexOf(k)],typeof k==='number'?k:0);
   const r=el.getBoundingClientRect();
   const note=dotAt((r.left+r.width/2)/innerWidth*100,r.top/innerHeight*100,'little-note',world,1300);note.textContent='♪';
 }
 function hit(key){
   if(!g.live())return;
   cancelMusic();g.suggest(null);playBeat(key);
   const stamp=performance.now(),gap=stamp-lastAt;
   s.pattern.push([key,clamp(Math.round(stamp-lastAt),120,1120)]);s.pattern=s.pattern.slice(-16);lastAt=stamp;dots();
   const k=typeof key==='number'?'xylo':key;
   if(copy){
     if(key===copy[demoStep])demoStep++;
     if(demoStep>=copy.length){copy=false;Sound.fx('chime');g.burst(xylo);g.tell('found');return}
     instruments[copy[demoStep]].classList.add('copy-now');return;
   }
   if(stamp-lastWord>4200&&!s.heard[k]){lastWord=stamp;g.nameIt(k)}
   else if(stamp-lastWord>4900&&gap>1200){lastWord=stamp;g.nameIt(k)}
   else {g.word=k;g.utterance=['do_'+k,k,'both'];if(!Sound.talking)g.drawCaption('')}
 }
 xylo.addEventListener('pointerdown',evt=>{
   if(!g.live()||g.pointer?.id!==evt.pointerId)return;
   const r=xylo.getBoundingClientRect();const n=clamp(Math.floor((evt.clientX-r.left)*6/r.width),0,5);
   g.pointer.note=n;hit(n);
 });
 xylo.addEventListener('click',e=>{if(!e.detail)hit(0)});
 for(const [i,k]of keys.entries()){
   const rect=[[17,44,25,24],[83,44,24,22],[12,69,15,25],[89,69,17,20]][i];
   const el=g.use(k,rect,()=>hit(k),{down:true,silentTap:true,cls:'instrument',move:(pos,el,p)=>{
     if(i<2)return;
     if(Math.abs(pos.x-(p.last??p.start.x))>5&&performance.now()-(p.time||0)>180){p.last=pos.x;p.time=performance.now();hit(k)}
   }});
   instruments[k]=el;
 }
 function replay(list,follow=false){
  cancelMusic();copy=false;demoStep=0;g.suggest(null);Sound.stop();g.drop(g.askTimer);
  replayButton.classList.add('active');
  let at=100;
  list.forEach(([k,dt],i)=>{
   if(i)at+=dt;
   sequence.push(g.after(at,()=>playBeat(k)));
  });
  sequence.push(g.after(at+500,()=>{
    replayButton.classList.remove('active');sequence=[];
    if(follow){copy=list.map(([n])=>n);instruments[copy[0]].classList.add('copy-now');g.tell('yourBand')}
  }));
 }
 g.playingBack=()=>sequence.length>0;
 g.preparePrompt=()=>{if(copy||sequence.length){cancelMusic();copy=false}};
 const replayButton=g.action('听回放',()=>{
    if(sequence.length){cancelMusic();return}
    if(!s.pattern.length){g.tell('PG');g.suggest(instruments.drum);return}
    replay(s.pattern.slice());
 },icon('play'));
 toyChip(g,'跟我敲',()=>{
  g.endMission?.();const sequences=[['drum','smallDrum','drum'],[0,1,2],['tamb','shaker','tamb'],[0,2,4,2],[5,4,3,0]];
  replay(sequences[s.demo++%sequences.length].map(v=>[v,650]),true);
 },21,20,icon('sound'),'follow-me');
 toyChip(g,'清空',()=>{
  cancelMusic();copy=false;s.pattern=[];dots();Sound.fx('flip');g.tell('yourBand')
 },81,20,icon('replay'),'clear-beats');
 const hands=g.use('panda',[50,33,23,23],()=>{Sound.fx('clap');pose(hands);g.tell('clapAlong','panda')},{sprite:null,label:'七仔拍手',cls:'ghost'});
 dots();g.intro('PG',instruments.drum);
};

// 印画室 · 笔画保留相对坐标，横竖屏切换后重画，撤销以一次落笔为单位
ROOM_GAMES.H=(g,s)=>{
 g.bg('paper');s.paint??='stamp';s.page??=[];
 const paints={redColor:'#e65136',yellowColor:'#f39c20',greenColor:'#379260',blueColor:'#3578c2'};
 const stamps=['stamp','bug','star','rain'];
 const preload={};
 for(const k of ['bug','star']){const im=new Image();im.src=imageSrc(pictureKey(k));preload[k]=im;im.onload=()=>{if(g.live())draw()}}
 const surface=put(make('div','paint-sheet',g.scene),50,50,72,70);
 const canvas=make('canvas','',surface);canvas.setAttribute('aria-label','在这里画画或盖印章');canvas.tabIndex=0;
 const ctx=canvas.getContext('2d');let active=null;
 const brushButtons=[];
 function resize(){
   if(!surface.clientWidth)return;
   const scale=Math.min(devicePixelRatio||1,2);
   canvas.width=Math.round(surface.clientWidth*scale);canvas.height=Math.round(surface.clientHeight*scale);draw();
 }
 function drawOne(stroke){
   const w=canvas.width,h=canvas.height,r=Math.min(w,h),[x,y]=stroke.p[0];
   ctx.save();
   if(paints[stroke.k]){
     const size=r*.028;ctx.strokeStyle=ctx.fillStyle=paints[stroke.k];ctx.lineWidth=size;
     ctx.lineJoin='round';ctx.lineCap='round';
     ctx.beginPath();ctx.arc(x*w,y*h,size/2,0,2*Math.PI);ctx.fill();
     ctx.beginPath();ctx.moveTo(x*w,y*h);
     stroke.p.slice(1).forEach(([a,b])=>ctx.lineTo(a*w,b*h));ctx.stroke();
   }else{
     for(const [x1,y1] of stroke.p){
       ctx.save();ctx.translate(x1*w,y1*h);ctx.rotate((x1-y1)*.46);
       const a=r*.078;
       if(stroke.k==='stamp'){
         for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.fillStyle='#f57458';ctx.beginPath();ctx.ellipse(0,-a*.5,a*.35,a*.52,0,0,Math.PI*2);ctx.fill()}
         ctx.fillStyle='#ffcf46';ctx.beginPath();ctx.arc(0,0,a*.4,0,Math.PI*2);ctx.fill();
       }else if(stroke.k==='rain'){
         ctx.fillStyle='#5cb9de';ctx.beginPath();ctx.moveTo(0,-a);ctx.bezierCurveTo(-a*1.9,a*1.5,a*1.9,a*1.5,0,-a);ctx.fill();
         ctx.fillStyle='#b6eff4';ctx.beginPath();ctx.arc(-a*.19,a*.26,a*.14,0,Math.PI*2);ctx.fill()
       }else{
         const picture=preload[stroke.k];if(picture.complete&&picture.naturalWidth)ctx.drawImage(picture,-a,-a,2*a,2*a);
       }
       ctx.restore();
     }
   }
   ctx.restore();
 }
 function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);for(const stroke of s.page)drawOne(stroke);if(active)drawOne(active)}
 function add(e,first=false){
   const {x,y}=clientXY(e,canvas),next=[Math.round(x*10)/1000,Math.round(y*10)/1000];
   const last=active.p.at(-1);const paint=paints[active.k];
   if(last&&Math.hypot(next[0]-last[0],next[1]-last[1])<(paint?.004:.135))return;
   if(active.p.length>=1500)return;
   active.p.push(next);
   drawOne({k:active.k,p:paint&&last?[last,next]:[next]});
   if(!paint)Sound.fx(first?'plop':'tap');
 }
 function finish(){
   if(!active)return;
   const stroke=active;active=null;
   if(!stroke.p.length)return;
   s.page.push(stroke);
   g.didTouch?.(canvas);delete stroke.id;if(!paints[stroke.k])g.nameIt(stroke.k);else if(s.page.length===1)g.tell(stroke.k);
 }
 g.cleanupFns.push(()=>{observer.disconnect();active=null});
 const observer=new ResizeObserver(resize);observer.observe(surface);
 canvas.addEventListener('pointerdown',e=>{
   if(!g.live()||active||g.pointer||!e.isPrimary||e.button!==0)return;
   e.preventDefault();canvas.setPointerCapture?.(e.pointerId);g.drop(g.askTimer);
   active={k:s.paint,p:[],id:e.pointerId};
   g.pointer={id:e.pointerId,el:canvas};
   g.abortDrag=()=>{active=null;draw();g.abortDrag=null;g.pointer=null};
   add(e,true);
 });
 canvas.addEventListener('pointermove',e=>{if(active&&active.id===e.pointerId&&g.live())add(e)});
 canvas.addEventListener('pointerup',e=>{if(!active||e.pointerId!==active.id||!g.live())return;add(e);finish();g.abortDrag=null;g.pointer=null});
 for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(active?.id===e.pointerId)g.abortDrag?.()});
 canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&g.live()&&!active){e.preventDefault();active={k:s.paint,p:[[.5,.5]]};finish();draw()}});
 function markSelected(){
   for(const el of brushButtons)el.setAttribute('aria-pressed',String(el.dataset.paint===s.paint));
 }
 for(const [i,k] of [...Object.keys(paints),...stamps].entries()){
   const label=paints[k]?LINES[k][0].replace(/[！。]/g,''):WORDS[k][0];
   const el=button(label,()=>{
     if(!g.live())return;
     s.paint=k;markSelected();Sound.fx('tap');
     if(paints[k])g.tell(k);else g.tell('see_'+k,k);
   },'drawing-button',g.scene);
   el.style.left=(i<4?7:93)+'%';el.style.top=(22+i%4*17.3)+'%';el.dataset.paint=k;
   if(paints[k])make('span','paint-dot',el).style.background=paints[k];
   else tokenPicture(make('span','token',el),k);
   brushButtons.push(el);
 }
 markSelected();resize();
 let afterClear=null;
 toyChip(g,'撤销',()=>{
   if(afterClear&&!s.page.length){s.page=afterClear;afterClear=null}
   else s.page.pop();
   g.tell('undo');Sound.fx('flip');draw();
 },76,9,icon('back'),'art-undo');
 g.action('新画纸',()=>{
   if(s.page.length)afterClear=s.page;
   s.page=[];Sound.fx('flip');g.tell('wipe');draw();
 },icon('replay'));
 const hang=toyChip(g,'挂到小屋',()=>{
   if(!s.page.length){g.tell('draw');pose(hang);return}
   if(!Growth.hang(canvas)){toast('这幅画有点大，换张画纸再试试。');return}
   g.tell('qHomeDraw');g.burst(hang);Sound.fx('chime');
   toast(Growth.note||'挂好啦，去七仔的家看看吧！');
 },22,9,icon('home'),'art-hang');
 g.intro('PH');
};

// 小熊家 · 传球、送花、打招呼和陪伴
ROOM_GAMES.I=(g,s)=>{
 g.frame('grass');s.atBear??=false;s.gift??=false;s.friendly??=false;s.flying??=false;
 const bigFriend=g.use('bear',[74,54,37,45],el=>{
    s.friendly=!s.friendly;showBear();pose(el,'jumping',800);Sound.fx('chime');
    if(s.friendly){g.burst(el);g.tell('smile','bear')}else g.tell('see_bear','bear');
 },{cls:'visit-bear'});
 const panda=g.use('panda',[29,45,31,39],el=>{
    wink($('.frame-image',g.scene),'nose',730);Sound.fx('clap');g.burst(el);g.nameIt('panda');
 },{label:'和七仔挥手',sprite:null,cls:'ghost'});
 function showBear(){replaceArt(bigFriend,s.friendly?'t-waving':'t-bear')}
 showBear();
 function ballHere(){return [s.atBear?65:37,72,19,18]}
 g.preparePrompt=key=>{if(key==='ball'&&s.atBear)return ['ball','ballPanda']};
 const ball=g.use('ball',ballHere(),(el,d)=>{
   const to=d.moved?d.pos.x>50:!s.atBear;s.atBear=to;
   const [x,y,w,h]=ballHere();move(el,x,y,w,h,850,to?340:0);
   Sound.fx('swish');g.tell(to?'toward':'ballPanda','ball');
   g.drop(ball.arrive);ball.arrive=g.after(790,()=>{
     Sound.fx('plop');g.burst(el);if(to)pose(bigFriend);else wink($('.frame-image',g.scene),'nose',600)
   });
 },{drag:true});
 const flower=g.use('flower',[s.gift?60:15,s.gift?54:72,15,20],(el,d)=>{
   s.gift=d.moved?d.pos.x>45:!s.gift;move(el,s.gift?60:15,s.gift?54:72,15,20,760,s.gift?20:-8);
   Sound.fx('chime');if(s.gift){s.friendly=true;showBear();pose(bigFriend)}
   g.tell(s.gift?'send':'back','flower');
 },{drag:true});
 const bird=g.use('bird',[s.flying?65:20,21,15,14],(el,d)=>{
   s.flying=!s.flying;move(el,d.moved?clamp(d.pos.x,10,89):s.flying?62:19,d.moved?clamp(d.pos.y,17,34):21,16,15,930);
   $('.object',el).style.transform=s.flying?'':'scaleX(-1)';g.nameIt('bird');Sound.fx('chirp');
 },{drag:true,cls:'floating'});
 const fly=g.use('butterfly',[85,24,15,16],(el,d)=>{
    const atLeft=parseFloat(el.style.left)<50;
    move(el,d.moved?clamp(d.pos.x,10,90):atLeft?85:37,d.moved?clamp(d.pos.y,17,36):atLeft?24:29,15,16,1240);
    pose(el,'turning',1290);g.nameIt('butterfly');Sound.fx('wind');
 },{drag:true,cls:'floating'});
 let together;
 function meet(){
   s.friendly=true;showBear();g.tell('hug','bear');Sound.fx('chime');
   move(bigFriend,49,53,33,40,730);g.drop(together);
   together=g.after(2300,()=>move(bigFriend,74,54,37,45,910));
   for(let i=0;i<4;i++)g.after(480+i*230,()=>spark(g,41+Math.random()*14,40+Math.random()*9));
 }
 g.action('抱一抱',meet,paw);g.intro('PI',ball);
};

// 晚安房 · 生活动作、灯光和一本孩子能自己翻页的小书
ROOM_GAMES.J=(g,s)=>{
 g.frame('bedroom');s.dark??=false;s.covered??=false;s.storyPage??=0;s.brushed??=0;
 const light=g.use('lamp',[85,32,19,27],el=>{
   s.dark=!s.dark;shade();Sound.fx(s.dark?'night':'chime');g.tell(s.dark?'lampOff':'lampOn','lamp');
 },{cls:'room-lamp'});
 const moon=g.use('moon',[17,20,18,18],el=>{
   Sound.fx('night');s.smile=!s.smile;replaceArt(el,s.smile?'t-sleepy':'t-moon');g.nameIt('moon');
   for(let i=0;i<4;i++)g.after(i*260,()=>spark(g,12+Math.random()*58,18+Math.random()*9))
 },{cls:'floating night-sky'});
 const bunny=g.use('rabbit',[39,58,32,26],el=>{
   if(s.covered){tuck(false);return}
   g.burst(el);pose(el,'jumping',690);Sound.fx('plop');g.nameIt('rabbit');g.suggest(blanket)
 },{cls:'bunny'});
 const blanket=g.use('blanket',[74,73,30,22],()=>tuck(!s.covered),{drag:true,cls:'baby-quilt'});
 const kitten=g.use('kitten',[12,68,21,19],el=>{
   pose(el,'growing',650);g.burst(el);Sound.fx('night');g.nameIt('kitten');
   for(let i=0;i<3;i++)g.after(i*280,()=>{const z=dotAt(14,57,'zzz',g.targetBox,1400);z.textContent='z'})
 });
 function quilt(){
  put(blanket,...(s.covered?[39,71,44,23]:[74,73,30,22]));bunny.classList.toggle('napping',s.covered);
 }
 function tuck(on){
   s.covered=on;move(blanket,...(s.covered?[39,71,44,23]:[74,73,30,22]),780);
   bunny.classList.toggle('napping',s.covered);Sound.fx('swish');g.tell(on?'do_blanket':'wake',on?'blanket':'rabbit');g.suggest(on?light:bunny)
 }
 quilt();
 const brush=g.use('brush',[13,43,18,16],(el,d)=>{
   s.brushed++;Sound.fx('swish');g.tell(s.brushed%2?'do_brush':'brushNext','brush');
   move(el,44,58,16,14,430,-25);bubbles(g,41,55,5);g.drop(brush.come);
   brush.come=g.after(1360,()=>move(el,13,43,18,16,520));
 },{drag:true});
 const book=g.use('book',[78,53,23,17],()=>{g.drop(g.openWait);g.openWait=g.after(80,()=>read(0))});
 const tint=make('div','night-tint',g.targetBox);
 function shade(){
   tint.classList.toggle('dim',s.dark);light.classList.toggle('dimmed',s.dark);
   light.setAttribute('aria-label',s.dark?'开灯':'关灯');
 }
 shade();
 const books=[
  {title:'小兔和星星',bg:'bedroom',pages:[['story','rabbit','flower'],['storyTwo','rabbit','star'],['oneMorePage','rabbit','blanket'],['storyThree','moon','star']]},
  {title:'池塘里的小船',bg:'pond',pages:[['boatDay','duck','boat'],['boatHop','frog','boat'],['boatRain','cloud','rain'],['boatHome','duck','frog']]},
  {title:'小熊的野餐',bg:'cloth',pages:[['cakeBear','bear','apple'],['cakePanda','panda','banana'],['cakeMeet','bird','basket'],['cakeShare','bear','bird']]},
  {title:'种子醒了',bg:'meadow',pages:[['seedBook','soil','leaf'],['seedBookRain','cloud','rain'],['seedBookSun','sun','leaf'],['seedBookBloom','bee','flower']]}
 ];
 s.bookNumber??=0;
 let open=null;
 function close(){
   if(!open)return;
   open.remove();open=null;g.suggest(null);
   const night=s.bookNumber===0;
   s.storyPage=0;s.bookOpen=false;s.bookNumber=(s.bookNumber+1)%books.length;
   g.tell(night?'nightBunny':'readQuiet','book');storyButton();
 }
 function next(){
   if(!open)read(0);else read(s.storyPage+1);
 }
 function storyButton(){
   g.action(!open?'讲故事':s.storyPage===3?'合上书':'翻一页',next,bookImage);
 }
 function read(i){
   const {title,pages,bg}=books[s.bookNumber];
   if(i>=pages.length){close();return}
   if(!open){
    open=make('div','tale',g.scene);
    button('收起绘本',close,'close-book',open,icon('close'));
    button('换一本',()=>{
     s.bookNumber=(s.bookNumber+1)%books.length;read(0)
    },'switch-book',open,mixArrow+'换一本');
   }
   s.bookOpen=true;s.storyPage=i;const [line,a,b]=pages[i];Sound.fx('flip');
   $('.paper-book',open)?.remove();$('.book-title',open)?.remove();
   make('div','book-title',open).textContent=title;
   const sheet=make('section','paper-book',open);
   const pagesEl=button(i+1<pages.length?'翻到下一页':'合上绘本',next,'page-turn',sheet,'<span></span>');
   const paper=put(make('div','book-illustration',sheet),50,34,89,58);
   img(bg,'book-setting',paper);
   for(const [j,k]of [a,b].entries()){
     const part=button(WORDS[k]?.[0]||'小种子',(_,el)=>{
       wink(el.firstChild,'jumping',710);g.burst(el);Sound.fx(({duck:'quack',frog:'croak',bird:'chirp',star:'music',cloud:'rain',rain:'plop'})[k]||'tap');
       if(k==='soil')g.tell('littleseed');else g.nameIt(k);
     },'paper-leaf',paper,'<span class="token"></span>');
     part.dataset.picture=k;
     tokenPicture(part.firstChild,k);
   }
   const tx=make('span','tale-copy',sheet);
   if(options.labels&&options.language!=='zh')make('strong','',tx).textContent=LINES[line][1];
   if(options.labels&&options.language!=='en')make('small','',tx).textContent=LINES[line][0];
   make('span','page-num',sheet).textContent=(i+1)+' / '+pages.length+'   ›';
   g.tell(line,'book','both',true);g.suggest(pagesEl);storyButton();
 }
 for(const [i,x]of [32,52,68].entries()){
   const el=g.use('star',[x,19,10,10],el=>{pose(el,'turning',1400);Sound.fx('xylo',i*2);g.burst(el);g.tell(countNames[i+1],'star')},{label:'小星星 '+(i+1),cls:'night-sky sky-star'});

 }
 storyButton();
 g.preparePrompt=key=>{
   if(open&&key!=='.page-turn'){close()}
   if(key==='blanket'&&s.covered)return ['kitten','find_kitten'];
   if(key==='lamp'&&s.dark)return ['moon','find_moon'];
 };
 if(s.bookOpen)read(s.storyPage);else g.intro('PJ',book);
};

// 在搭塔和拼图之间切换时分别保留进度。每次只给一个目标，按影子或按对应积木都能放好。
EXTRA_GAMES.E=(g,s)=>{
 g.bg('floor');
 const models=[
  ['小房子','makeHouse','houseBuilt',[
   ['blue',30,69,39,40],['red',70,69,40,40],['triangle',50,31,88,42],['circle',30,69,22,22]
  ]],
  ['小汽车','makeCar','carBuilt',[
   ['red',50,40,42,33],['blue',50,61,89,28],['circle',24,77,26,26],['circle',76,77,26,26]
  ]],
  ['小火箭','makeRocket','rocketBuilt',[
   ['blue',50,53,36,43],['triangle',50,22,42,28],['red',28,74,23,27],['red',72,74,23,27],['star',50,50,22,22]
  ]],
  ['小城堡','makeCastle','castleBuilt',[
   ['red',20,65,29,52],['red',80,65,29,52],['blue',50,73,31,36],['triangle',20,28,37,23],['triangle',80,28,37,23],['star',50,45,21,21]
  ]]
 ];
 s.construction??={model:0,placed:0};
 const task=s.construction,board=make('div','shape-table',g.scene),buttons={},guide=make('div','pattern-card',g.scene);
 const heading=make('h2','pattern-name',guide);
 const sample=make('div','shape-sample',guide),progress=make('div','shape-progress',g.scene);
 let model,pieces=[],chosen,waiting;
 const art=(kind,host,slot=false)=>{
  const [key,x,y,w,h]=kind;
  const el=put(make(slot?'button':'span','shaped-piece',host),x,y,w,h);
  el.dataset.shape=key;img(pictureKey(key),'',el);
  if(slot){
    el.type='button';el.setAttribute('aria-label','放一块'+WORDS[key][0]);
    el.addEventListener('click',()=>{if(g.live()&&el===chosen)place(key)});
  }
  return el
 };
 function show(){
   model=models[task.model];
   heading.textContent=model[0];
   sample.replaceChildren();board.replaceChildren();progress.replaceChildren();
   board.classList.remove('shapes-ready','launch');g.drop(waiting);
   pieces=model[3].map((kind,i)=>{
     art(kind,sample);
     const piece=art(kind,board,true);piece.dataset.step=i;
     make('i','',progress);return piece;
   });
   paint();
   if(task.placed<pieces.length){
     g.tell(model[1],null,'both',true);
     waiting=g.after(1600,()=>g.whenSpoken(model[1],()=>{if(g.prompt===model[1]&&chosen)g.review()}));
   }
 }
 function paint(){
   const full=task.placed===pieces.length;
   chosen=pieces[task.placed]||null;
   pieces.forEach((p,i)=>{
     p.disabled=p!==chosen;p.classList.toggle('placed',i<task.placed);
     p.classList.toggle('place-next',p===chosen);progress.children[i].classList.toggle('set',i<task.placed);
   });
   for(const [k,e]of Object.entries(buttons))e.classList.toggle('matches',chosen?.dataset.shape===k);
   const next=buttons[chosen?.dataset.shape];
   g.review=full?()=>g.tell(model[2],null,'both',true):()=>g.tell('find_'+chosen.dataset.shape,null,'both',true);
   board.classList.toggle('shapes-ready',full);
   if(full){
     g.suggest(null);g.action('再拼一个',other,mixArrow);
     g.tell(model[2],null,'both',true);return
   }
   g.action('换个造型',other,mixArrow);g.suggest(next);
 }
 function other(){task.model=(task.model+1)%models.length;task.placed=0;Sound.fx('flip');show()}
 function place(k){
   const slot=chosen;
   if(!slot){g.tell('see_'+k,k);return}
   g.drop(waiting);
   if(slot.dataset.shape!==k){
     g.tell('see_'+k,k,'natural',true);Sound.fx('tap');g.suggest(buttons[slot.dataset.shape]);
     waiting=g.after(1450,()=>g.whenSpoken('see_'+k,()=>{if(chosen===slot){g.review();g.guide()}}));return;
   }
   task.placed++;pose(slot.firstChild,'growing',620);g.burst(slot);Sound.fx('xylo',task.placed-1);paint();
   if(!chosen){
      Sound.fx('chime');g.burst(board);
      if(task.model===2)wink(board,'launch',1700);
      return;
   }
   g.tell('see_'+k,k,'natural',true);
   waiting=g.after(1380,()=>g.whenSpoken('see_'+k,()=>{if(chosen&&g.prompt==='see_'+k)g.review()}))
 }
 const locations=[[13,26],[13,50],[13,74],[87,74],[87,50]];
 g.room.words.forEach((k,i)=>{
   const rect=[...locations[i],18.5,17.5];
   buttons[k]=g.use(k,rect,(el,d)=>{putBack(el,rect,280);place(k)},{cls:'block-choice puzzle-choice',drag:true});
 });
 show();
};


// 小巴士。先选乘客再选地点，选到另一站可以认识那里，送到了才算这一趟结束。
EXTRA_GAMES.F=(g,s)=>{
 g.bg('street');
 const route=[
  {k:'duck',bg:'pond',label:'小池塘',line:'driveDuck',arrive:'byeDuck',place:'busPond'},
  {k:'rabbit',bg:'bedroom',label:'小兔的家',line:'driveRabbit',arrive:'byeRabbit',place:'busBed'},
  {k:'bear',bg:'cloth',label:'野餐会',line:'driveBear',arrive:'byeBear',place:'busPicnic'}
 ];
 s.trip??={guest:null,home:[],x:50};
 const trip=s.trip;
 let running=false,delay,passenger;
 const signs={},friends={},rider=g.art('t-sidebus',trip.x,71,30,22,'trip-bus');
 const board=make('div','trip-board',g.scene);
 const bus=g.use('bus',[trip.x,71,31,23],()=>{
  if(running){Sound.fx('horn');return}
  if(!trip.guest){if(trip.home.length===3){reset();return}g.tell('boardFirst');g.suggest(first());return}
  Sound.fx('horn');g.review();
 },{cls:'trip-target',label:'请上车，听听去哪里',sprite:null});
 const first=()=>friends[route.find(w=>!trip.home.includes(w.k))?.k];
 function reset(){
   running=false;g.drop(delay);trip.guest=null;trip.home=[];trip.x=50;
   put(rider,50,71,30,22);put(bus,50,71,31,23);
   rider.classList.remove('to-left');Sound.fx('flip');show();
 }
 function drawSeat(){
   passenger?.remove();passenger=null;
   if(trip.guest){
    passenger=img(pictureKey(trip.guest),'rider',rider);
    wink(passenger,'growing',660);
   }
 }
 function show(){
   drawSeat();
   const done=trip.home.length===3;
   for(const w of route){
    const atHome=trip.home.includes(w.k);
    const b=friends[w.k],stop=signs[w.k];
    b.disabled=atHome||w.k===trip.guest;
    b.classList.toggle('gone',b.disabled);
    stop.classList.toggle('visited',atHome);
    stop.classList.toggle('destination',trip.guest===w.k);
    stop.setAttribute('aria-label',(atHome?WORDS[w.k][0]+'到了，':'')+w.label);
   }
   g.action(done?'再接一趟':trip.guest?'换乘客':'按喇叭',()=>{
    if(running){Sound.fx('horn');return}
    if(done){reset();return}
    g.drop(delay);Sound.fx('horn');pose(rider);
    if(trip.guest){trip.guest=null;show()}
    else g.tell('getOn');
   },done||trip.guest?mixArrow:icon('sound'));
   const guest=route.find(r=>r.k===trip.guest);
   const say=guest?guest.line:done?'allDone':trip.home.length?'busAgain':'getOn';
   g.review=()=>g.tell(say,guest?.k||null,'both',true);
   g.suggest(guest?signs[guest.k]:first());
   g.review();
 }
 function choose(k){
   if(running||trip.home.includes(k))return;
   g.drop(delay);trip.guest=k;
   Sound.fx('bell');g.burst(bus);show();
 }
 function go(w,i){
   if(running)return;
   g.drop(delay);const stop=signs[w.k];wink(stop,'pop',540);
   if(trip.guest!==w.k){
    g.tell(w.place,null,'both',true);Sound.fx('tap');
    g.suggest(trip.guest?signs[trip.guest]:first());
    delay=g.after(1400,()=>g.whenSpoken(w.place,()=>{if(g.prompt===w.place){g.review();g.guide()}}));
    return;
   }
   running=true;g.suggest(null);
   const x=[19,50,81][i],from=trip.x;
   const midway=from===x?x<70?x+18:x-18:from+(x-from)*.5;
   rider.classList.toggle('to-left',midway<from);
   g.review=()=>g.tell('depart',w.k,'natural',true);
   g.review();Sound.fx('motor');
   move(rider,midway,70,30,22,640);move(bus,midway,70,31,23,640);
   g.after(640,()=>{
    rider.classList.toggle('to-left',x<midway);
    move(rider,x,71,30,22,700);move(bus,x,71,31,23,700);
   });
   g.after(1460,()=>{
     trip.x=x;trip.home.push(w.k);trip.guest=null;drawSeat();
     Sound.fx('chime');stop.classList.remove('destination');stop.classList.add('visited');g.burst(stop);
     g.review=()=>g.tell(w.arrive,w.k,'both',true);g.review();
     running=false;
     delay=g.after(1500,()=>g.whenSpoken(w.arrive,()=>{if(g.prompt===w.arrive)show()}));
     if(trip.home.length===3)g.action('再接一趟',reset,mixArrow);
     else{g.suggest(first());g.action('按喇叭',()=>{Sound.fx('horn');g.tell('busAgain')},icon('sound'))}
   });
 }
 route.forEach((w,i)=>{
   const b=button(w.label,()=>go(w,i),'trip-stop',board,'<span class="stop-picture"></span>');
   const pic=$('.stop-picture',b);img(w.bg,'town',pic);
   img(pictureKey(w.k),'arrived',pic);
   const label=make('span','place-label',b);label.textContent=w.label;
   signs[w.k]=b;
 });
 const order=[route[1],route[2],route[0]];
 order.forEach((w,i)=>{
   const r=[19+31*i,48,22,18];
   const b=g.use(w.k,r,(el,d)=>{if(d.moved)putBack(el,r);choose(w.k)},{drag:true,cls:'choose-rider'});
   friends[w.k]=b;
 });
 show();
};
}
