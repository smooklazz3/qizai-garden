'use strict';
/* 每个故事只保留可复原的步骤和孩子选择的位置，触摸、音频、暂停由 Round 统一管理。 */
const GAMES={};
function pose(el,cls='wiggle',ms=1300){wink($('.object',el)||el,cls,ms)}
function ripple(g,x,y){dotAt(x,y,'ripple',g.targetBox,940)}
function spark(g,x,y){const r=g.targetBox.getBoundingClientRect();sparkle((r.x+r.width*x/100)*100/innerWidth,(r.y+r.height*y/100)*100/innerHeight)}
function signal(el,n=2){return glints(el,n)}
function bubbles(g,x,y,count=4){
 for(let i=0;i<count;i++)g.after(i*145,()=>{
   const part=g.art('t-bubble',x+Math.sin(i*2)*6,y,5+i%3*1.4,9,'air-bubble');g.after(1580,()=>part.remove())
 })
}
function drops(g,x,y,toX,toY,count=9){
 for(let i=0;i<count;i++)g.after(i*98,()=>{
   const d=dotAt(x+Math.sin(i)*1.1,y,'drop',g.targetBox,910);
   d.style.setProperty('--fall',(toY-y)*g.targetBox.clientHeight/100+'px');
   d.style.setProperty('--flow',(toX-x+Math.sin(i)*2)*g.targetBox.clientWidth/100+'px')
 })
}
function swim(g,duck,x,y,dur=940){
 const x0=parseFloat(duck.style.left),y0=parseFloat(duck.style.top),im=$('.object',duck);
 im.style.transform=(x<x0)!==(duck.dataset.toy==='fish')?'scaleX(-1)':'scaleX(1)';
 ripple(g,x,y+5);
 pose(duck,'swimming',dur);move(duck,x,y,undefined,undefined,dur);
 for(let i=0;i<4;i++)g.after(i*dur*.2,()=>ripple(g,x0+(x-x0)*i*.25,y0+(y-y0)*i*.25+9))
}
function listenPair(g,one,two,fx1,fx2,wrong,celebrate){
 const free=options.mode==='free';
 function press(el,yes){
   const kind=yes?fx1:fx2;Sound.fx(kind);pose(el);g.burst(el);
   if(yes)celebrate?.(el);
   if(g.done){g.say(yes?g.id+'ok':wrong,'both');return}
   if(yes||free)g.finish(yes?g.id+'ok':wrong,1950,true);
   else{g.say(wrong,'both');g.missed()}
 }
 const a=g.target(...one,e=>press(e,true),'',{}),b=g.target(...two,e=>press(e,false));
 g.point(free?null:a);
 if(!free){
  g.after(450,()=>{if(g.done||g.presses)return;Sound.fx(fx1);pose(a);if(!options.sound)signal(a)});
 }else{g.state.silent=true;g.prompt='pick';g.after(360,()=>{if(!g.done)g.say('pick')})}
 return [a,b]
}
// A · 小池塘
GAMES.A1=(g,s)=>{
 const found=!!s.step;g.frame(found?'pond':'hide');warm(['pond','t-pad','t-glide','shore']);
 if(!found)Sound.fx('quack');
 let leaf,duck;
 const shore=(pos)=>{
   if(!s.step){Sound.fx('plop');ripple(g,pos.x,pos.y);g.missed();return}
   g.locked=true;g.point(null);snip(duck);
   if(g.lastLine==='duckWater')Sound.stop();
   swim(g,duck,clamp(pos.x,14,85),clamp(pos.y,41,78));Sound.fx('plop');
   g.after(1050,()=>{swim(g,duck,30,61,780);Sound.fx('quack')});
   g.after(1870,()=>{
     g.swap('shore');disappear(duck);disappear(leaf);snip(water);spark(g,59,40);
     g.whenSpoken('A1ok',()=>g.finish('there',1800))
   })
 };
 const water=g.target('点点水面',null,50,67,100,66,(el,e,{pos})=>shore(pos),'water-area',{noHint:true,silentTap:true,keepPrompt:!found});
 function emerge(first){
   g.mark();leaf=g.art('t-pad',22,69,34,24,'lotus');
   duck=g.target('小鸭，点一下听叫声，拖一拖游泳','t-glide',58,56,32,36,(el,e,{moved,pos})=>{
     if(moved)return shore(pos);
     Sound.fx('quack');replaceArt(duck,'t-flap');pose(duck);ripple(g,58,70);
     g.after(570,()=>{if(!g.locked)replaceArt(duck,'t-glide')})
   },'duck-on-water',{drag:true,move(pos){if(!g.lastRipple||performance.now()-g.lastRipple>180){ripple(g,pos.x,pos.y+4);g.lastRipple=performance.now()}}});
   make('i','waterline',duck);
   g.point(water,'duckWater');
   if(first){
     g.swap('pond');leaf.classList.add('uncover');duck.classList.add('emerging');Sound.fx('swish');
     g.say('A1ok');g.after(530,()=>{ripple(g,58,71);g.burst(duck)});
     const invite=()=>{if(g.locked||g.done)return;if(g.speaking)return g.after(120,invite);ripple(g,76,76);g.say('duckWater')};
     g.after(2750,invite)
   }else g.after(400,()=>ripple(g,74,76));
 }
 if(found)emerge(false);
 else{
   const cover=g.target('揭开荷叶或碰鸭嘴',null,44,52,79,64,el=>{el.remove();emerge(true)},'ghost big-leaf',{silentTap:true});
   g.point(cover);g.after(1450,()=>{if(!s.step)spark(g,68,56)})
 }
};
GAMES.A2=g=>{
 g.bg('pond');g.art('t-pad',75,68,38,24,'lotus');
 listenPair(g,['听小鸭叫','t-glide',28,56,35,42],['听小青蛙叫','t-frog',75,55,32,40],'quack','croak','frog',el=>{
   replaceArt(el,'t-flap');ripple(g,28,76);g.after(1080,()=>replaceArt(el,'t-glide'))
 })
};
GAMES.A3=(g,s)=>{
 g.bg('pond');const start=s.pos||{x:23,y:54};
 const water=g.target('点水面，让小鸭游过来',null,50,64,100,72,(el,e,{pos})=>go(pos),'water-area',{silentTap:true});
 const duck=g.target('带小鸭游泳','t-glide',start.x,start.y,31,34,(el,e,{pos,moved})=>go(moved?pos:{x:s.step?27:73,y:57}),'duck-on-water',{drag:true});
 make('i','waterline',duck);
 function go(pos){
  g.locked=true;g.point(null);const x=clamp(pos.x,15,85),y=clamp(pos.y,37,76);s.pos={x,y};
  swim(g,duck,x,y);Sound.fx('plop');
  g.after(960,()=>{
   if(!s.step){g.mark();g.locked=false;g.point(water,'again');ripple(g,x>48?20:78,67);g.say('again')}
   else{swim(g,duck,x>50?83:17,48,720);g.after(610,()=>{Sound.fx('quack');g.finish()})}
  })
 }
 g.point(water,s.step?'again':null);g.after(1200,()=>{if(!g.locked)ripple(g,68,60)})
};
GAMES.A4=(g,s)=>{
 g.bg('pond');
 function fish(first){
  g.mark();const f=g.target('点小鱼，吐泡泡','t-fish',50,61,41,38,el=>{
    bubbles(g,60,48,6);Sound.fx('plop');g.after(270,()=>Sound.fx('plop'));pose(el);g.finish(g.lastLine==='A4ok'?null:'A4ok',2250,true)
  },first?'emerging':'');g.point(f,'fish');
 }
 if(s.step)fish(false);
 else g.target('戳大泡泡','t-bubble',50,52,42,55,el=>{
  Sound.fx('plop');g.burst(el);el.remove();g.say('A4ok');fish(true)
 },'drifting')
};
// B · 小花园
GAMES.B1=g=>{
 g.frame('seed');warm(['pour','dusk','grow']);
 const pour=()=>{
   g.locked=true;g.point(null);snip(can);snip(plant);
   g.swap('pour');Sound.fx('rain');drops(g,vertical.matches?30:34,58,21,84,11);
   g.after(1300,()=>{ripple(g,19,84);Sound.fx('plop')});
   g.after(1910,()=>{g.swap('dusk');Sound.fx('night');g.say('time')});
   g.after(4250,()=>{g.swap('grow');Sound.fx('chime');spark(g,24,53)});
   g.after(4850,()=>g.finish())
 };
 const can=g.target('提起浇水壶',null,46,62,39,54,pour,'ghost',{silentTap:true});
 const plant=g.target('给小苗喝水',null,18,82,25,31,pour,'ghost',{silentTap:true});
 g.point(can);
};
GAMES.B2=(g,s)=>{
 g.frame('dew');
 const locations=[[23,51],[50,27],[77,52]],touched=new Set(s.touched||[]);
 const leaves=locations.map(([x,y],i)=>g.target(['左边的叶子','上面的叶子','右边的叶子'][i],null,x,y,i===1?21:25,35,el=>{
   if(touched.has(i)){Sound.fx('swish');return}
   touched.add(i);s.touched=Array.from(touched);drops(g,x,y-3,49,84,1);Sound.fx('plop');wink(el,'sway',750);
   g.after(630,()=>ripple(g,49,84));
   if(touched.size===2)g.finish();
   else{g.say('leaf');g.point(leaves.find((n,j)=>!touched.has(j)),'leafTwo')}
 },'ghost',{silentTap:true}));
 g.point(leaves.find((n,i)=>!touched.has(i)),touched.size?'leafTwo':null)
};

GAMES.B3=g=>{
 g.bg('meadow');
 g.art('t-point',23,63,34,51,'blowing facing-left');
 g.art(null,63,67,2.3,43,'pole');
 const leaf=g.art('t-leaf',79,80,18,22);
 const spin=g.target('让风车转起来','t-pin',63,42,42,50,el=>{
   Sound.fx('wind');pose(el,'spin',2240);pose(leaf,'breeze',1950);
   for(let i=0;i<4;i++)g.after(i*350,()=>{const breeze=dotAt(33,38+i*7,'wind-trail',g.targetBox,1100);breeze.innerHTML=svg('<path stroke="#ffffed" stroke-width="2" d="M2 15Q23 22 51 10T85 12Q90 20 82 19"/>','0 0 90 30')});
   g.after(1100,()=>{if(!g.done)g.finish(undefined,1400,true)})
 },'pinwheel',{silentTap:true});
 g.point(spin)
};
GAMES.B4=(g,s)=>{
 g.bg('meadow');g.art('t-soil',52,80,42,15,'soil');
 const star=g.art('t-sun',22,26,21,23);
 const flower=g.target('轻碰花苞和花心',s.step?'t-daisy':'t-bud',52,55,43,54,el=>{
  if(!s.step){
   g.locked=true;g.mark();g.point(null);Sound.fx('wind');g.say('time');
   const shade=make('div','night-shade',g.scene);star.style.zIndex=3;
   g.after(430,()=>{replaceArt(star,'t-moon');Sound.fx('night')});
   g.after(1870,()=>{disappear(shade);replaceArt(star,'t-sun');pose(star);replaceArt(el,'t-daisy');pose(el,'bloom',960);Sound.fx('chime')});
   g.after(2370,()=>{g.locked=false;signal(el);g.point(el,'tapFlower');g.say('B4ok')})
  }else{
   const fly=g.art('t-butterfly',86,32,14,14,'butterfly');
   g.after(55,()=>move(fly,59,35,14,14,1470,18));g.burst(el);Sound.fx('music',2);g.finish(null,2000)
  }
 },'blooming');
 g.point(flower,s.step?'tapFlower':null)
};
// C · 草地野餐
function basketFront(g,x,y,w,h,kind='basket'){
 const part=g.art('t-'+kind,x,y,w,h,'front-rim '+kind);part.style.zIndex=3;return part
}
function choiceStart(g,preferred){
 const free=options.mode==='free';
 if(free){g.state.silent=true;g.prompt='pick';g.point(null,'pick');g.after(380,()=>{if(!g.done&&!g.speaking&&!g.locked)g.say('pick')})}
 else g.point(preferred)
}
GAMES.C1=(g,s)=>{
 g.bg('cloth');
 const swapped=s.switchSides&&!s.gentle&&options.mode==='guide',ax=swapped?45:18,bx=swapped?18:45;
 if(swapped)g.prompt='chooseApple';
 g.art('t-basket',76,56,31,44);
 const fruit=(el,isApple)=>{
  if(!isApple&&options.mode!=='free'){
   pose(el);g.say('banana','both');Sound.fx('tap');g.missed();move(el,bx,68,23,24,370);return
  }
  g.locked=true;g.point(null);Sound.fx('flip');
  const rim=basketFront(g,76,56,31,44);rim.style.zIndex='5';
  move(el,75,47,18,20,540,isApple?15:-24);
  g.after(520,()=>{move(el,76,58,16,18,330);Sound.fx('plop')});
  g.after(890,()=>{spark(g,76,46);g.finish(isApple?'C1ok':'banana')})
 };
 const apple=g.target('苹果','t-apple',ax,60,22,28,el=>fruit(el,true),'',{drag:true});
 g.target('香蕉','t-banana',bx,68,23,24,el=>fruit(el,false),'',{drag:true});
 g.target('点篮口，放入苹果',null,76,56,29,42,()=>fruit(apple,true),'destination',{noHint:true,silentTap:true});
 choiceStart(g,apple);if(swapped)g.point(apple,'chooseApple')
};
GAMES.C2=(g,s)=>{
 g.bg('cloth');
 const banana=g.target('剥香蕉',s.step?'t-peel':'t-banana',50,60,42,46,(el,e,{moved,start,pos})=>{
  Sound.fx('swish');
  if(!s.step&&!(moved&&pos.y-start.y>9)){g.mark();replaceArt(el,'t-peel');pose(el);g.say('peel');g.point(el,'peel');return}
  replaceArt(el,'t-peeled');pose(el,'bloom',840);g.burst(el);g.finish()
 },'',{silentTap:true});
 g.point(banana,s.step?'peel':null)
};
GAMES.C3=g=>{
 g.bg('cloth');
 const one=g.art('t-bowl',28,66,32,29);
 g.target('从篮子里再拿一只碗','t-basket',73,59,29,43,el=>{
   g.locked=true;g.point(null);move(el,86,42,17,22,760);Sound.fx('flip');
   const two=g.art('t-bowl',74,50,17,18,'emerging');g.after(150,()=>move(two,65,66,32,29,620));
   g.after(910,()=>{pose(one);Sound.fx('music',0);spark(g,28,59)});
   g.after(1030,()=>g.finish(undefined,2100));
   g.after(1770,()=>{pose(two);Sound.fx('music',2);spark(g,65,59)})
 })
};
GAMES.C4=(g,s)=>{
 g.bg('meadow');
 const people=[];
 for(let i=0;i<2;i++){
   const x=i?74:26;
   const friend=g.target(i?'分给小熊':'分给七仔',i?'t-bear':'t-wave',x,48,37,50,()=>share(i),'facing-left',{noHint:true});
   people.push(friend)
 }
 const mat=g.art(null,50,74,85,24,'tablecloth');
 function lay(i){
   const x=i?72:28;g.art('t-plate',x,73,25,20);snip(people[i]);pose(people[i])
 }
 function share(i){
   if(people[i].disabled)return;
   Sound.fx('plop');lay(i);spark(g,i?72:28,64);
   if(s.first===undefined){s.first=i;g.point(people[1-i],'other');g.say('other')}
   else{pose(people[1-i]);g.finish()}
 }
 if(s.first!==undefined)lay(s.first);
 g.point(people[s.first===undefined?0:1-s.first],s.first===undefined?null:'other')
};
// D · 出门穿衣镜
GAMES.D1=g=>{
 g.frame('mirror');
 g.target('给七仔戴蓝帽子','t-hat',21,73,36,31,el=>{
  g.locked=true;g.point(null);Sound.fx('swish');
  el.classList.add('fitted-hat');move(el,48,23,42,30,870,-5);
  g.after(820,()=>{pose(el);spark(g,42,24);g.finish()})
 },'',{drag:true})
};
GAMES.D2=g=>{
 g.frame('mirror');
 const nose=g.target('摸摸小鼻子',null,51,50,24,25,el=>{
  g.locked=true;g.point(null);Sound.fx('plop');spark(g,51,51);
  wink($('.frame-image',g.scene),'nose',700);g.finish()
 },'ghost',{silentTap:true});
 const cue=dotAt(51,51,'nose-guide',g.targetBox,2240);cue.innerHTML=icon('hand');g.point(nose)
};
GAMES.D3=g=>{
 g.frame('mirror');const bell=g.art('t-bell',82,61,18,25);
 const ears=[36,67].map((x,i)=>g.target((i?'右':'左')+'边的小耳朵',null,x,29,24,30,()=>{
  g.locked=true;g.point(null);pose(bell);
  for(const [j,xx] of [x,103-x].entries())g.after(j*470,()=>{
   Sound.fx('bell');const px=vertical.matches?(xx<50?26:74):xx,py=vertical.matches?32:28;spark(g,px,py);const p=dotAt(px,py,'ripple',g.targetBox,900);p.style.height='8vmin';
   wink($('.frame-image',g.scene),'listen',430)
  });
  g.after(800,()=>g.finish())
 },'ghost '+(i?'ear-right':'ear-left'),{silentTap:true}));
 g.point(ears[0]);g.after(780,()=>{if(!g.locked){Sound.fx('bell');pose(bell)}})
};
GAMES.D4=g=>{
 g.bg('floor');g.art(null,50,25,94,1.1,'string');
 g.art('t-sock',41,39,20,28,'pinned');g.art('t-basket',74,70,27,34);
 const striped=g.target('条纹袜子','t-sock',26,70,24,31,el=>{
  g.locked=true;g.point(null);move(el,61,39,20,28,660);Sound.fx('flip');
  g.after(680,()=>{el.classList.add('pinned');pose(el);g.burst(el);g.finish()})
 },'',{drag:true});
 g.target('点点袜子','t-dots',72,62,22,30,el=>{
   Sound.fx('tap');pose(el);
   if(options.mode==='free')g.finish('dots',1450,true);else{g.missed();g.say('dots','both')}
 });
 basketFront(g,74,70,27,34);choiceStart(g,striped)
};

// E · 积木小屋
GAMES.E1=g=>{
 g.bg('floor');
 const base=g.art('t-block',65,64,31,34,'block-wall');
 const roof=g.target('把三角屋顶盖上','t-roof',24,62,32,30,el=>{
  g.locked=true;g.point(null);Sound.fx('flip');
  el.classList.add('on-house');move(el,65,35,39,28,840);
  g.after(810,()=>{Sound.fx('tap');pose(base);g.burst(el);make('span','window',base);g.finish()})
 },'',{drag:true})
};
GAMES.E2=g=>{
 g.bg('floor');
 const car=g.art('t-sidecar',48,39,48,37,'toy-car');
 const slot=put(make('span','wheel-socket',car),74,79,24,34);
 const wheel=g.target('圆圆的轮子','t-wheel',27,71,24,26,el=>{
  g.locked=true;g.point(null);snip(el);Sound.fx('tap');
  const pt=clientXY({clientX:slot.getBoundingClientRect().left+slot.offsetWidth/2,clientY:slot.getBoundingClientRect().top+slot.offsetHeight/2},g.targetBox);
  move(el,pt.x,pt.y,11,13,680,250);
  g.after(710,()=>{slot.replaceChildren();img('t-wheel','',slot);el.remove();slot.style.background='transparent';slot.style.border=0;pose(slot,'spin',1420);move(car,67,40,48,37,1320);Sound.fx('motor');g.finish()})
 },'',{drag:true});
 g.target('方积木','t-block',72,72,21,25,el=>{
  pose(el);Sound.fx('tap');
  if(options.mode==='free')g.finish('square',1500,true);else{g.say('square','both');g.missed()}
 });
 choiceStart(g,wheel);
};
GAMES.E3=(g,s)=>{
 g.bg('floor');
 const big=g.target('大椅子','t-chair',73,60,34,48,()=>{
  g.locked=true;g.point(null);
  move(bear,70,54,27,38,850,-4);Sound.fx('swish');
  g.after(870,()=>{pose(bear);g.burst(bear);g.finish()})
 });
 const small=g.target('小椅子','t-chair',44,72,17,25,el=>{
  Sound.fx('plop');pose(el);
  if(!s.tiny)g.art('t-bear',43,68,15,20,'emerging tiny-bear');
  s.tiny=true;if(options.mode==='free')g.finish('small',1500,true);else{g.say('small','both');g.missed()}
 });
 if(s.tiny)g.art('t-bear',43,68,15,20,'tiny-bear');
 const bear=g.art('t-bear',19,56,32,49);
 choiceStart(g,big)
};
GAMES.E4=(g,s)=>{
 g.bg('floor');g.art('t-box',57,61,48,48);
 const ball=g.target('让小球滚出来','t-ball',56,49,24,26,el=>{
  g.locked=true;g.point(null);snip(el);Sound.fx('plop');
  if(g.speaking&&g.lastLine==='E4ok'){
    move(el,56,49,24,26,190);pose(el,'wiggle',1200);signal(el)
  }
  g.whenSpoken('E4ok',()=>{
    move(el,43,31,22,26,530,-120);
    g.after(540,()=>move(el,19,72,22,26,890,-420));
    g.after(1460,()=>{Sound.fx('tap');g.burst(el);g.finish('outside')})
  })
 },'',{drag:true});
 basketFront(g,57,61,48,48,'box');
 if(!s.step){
  ball.hidden=true;const lid=g.target('打开盒盖',null,57,52,53,38,el=>{
   g.mark();snip(el);Sound.fx('flip');move(el,37,26,44,22,490,-29);disappear(el);
   ball.hidden=false;ball.classList.add('emerging');g.burst(ball);g.say('E4ok');g.point(ball,'tapBall')
  },'box-cover',{silentTap:true});g.point(lid)
 }else g.point(ball,'tapBall')
};
// F · 门口的小巴士
GAMES.F1=g=>{
 g.bg('street');
 g.target('和小巴士打招呼','t-bus',54,55,65,57,el=>{
   Sound.fx('horn');const headlight=put(make('span','headlight',el),90,68,13,20);
   const hello=put(make('div','passenger',el),53,41,22,36);img('t-wave','',hello);pose(hello);
   g.burst(hello);g.after(1610,()=>{disappear(headlight);disappear(hello)});
   g.finish(undefined,1850,true)
 },'',{silentTap:true})
};
GAMES.F2=(g,s)=>{
 g.bg('street');
 const bus=g.art('t-sidebus',57,53,76,60,'door-bus');
 const doors=put(make('div','doorway',bus),74.3,44,18.5,54);
 make('i','plank first-door',doors);make('i','plank next-door',doors);
 let pair=[];
 if(!s.step){
  pair=[g.art('t-wave',19,66,18,29),g.art('t-bear',33,70,13,20)];
 }else doors.classList.add('opened');
 const door=g.target('开关车门',null,58,54,77,61,el=>{
   Sound.fx('swish');g.locked=true;g.point(null);
   if(!s.step){
    doors.classList.add('opened');g.say('F2ok');
    pair.forEach((p,i)=>{
      g.after(310+i*230,()=>move(p,74,61,12,21,1110));
      g.after(1330+i*230,()=>{move(p,74,49,8,13,340);disappear(p)})
    });
    g.after(2050,()=>{g.mark();g.locked=false;g.point(door,'shut');signal(doors)})
   }else{doors.classList.remove('opened');g.after(710,()=>{Sound.fx('tap');g.whenSpoken('F2ok',()=>g.finish('close'))})}
 },'door-hit',{silentTap:true});
 g.point(door,s.step?'shut':null)
};
GAMES.F3=g=>{
 g.bg('street');
 let trip;
 const bus=g.target('小巴士，停一停','t-sidebus',28,59,52,47,el=>{
  if(!g.parked){stop();return}
  g.parked=false;Sound.fx('motor');move(bus,68,59,52,47,1550);
  g.locked=true;g.after(1650,()=>{g.parked=true;g.locked=false;pose(bus);if(!g.done)g.finish(undefined,1700,true)})
 },'',{silentTap:true});
 function stop(){
  if(g.parked)return;
  g.drop(trip);g.parked=true;
  const bounds=bus.getBoundingClientRect();let percent=(bounds.left+bounds.width/2)*100/g.targetBox.clientWidth;
  move(bus,Math.min(60,percent+1.8),59,52,47,390);Sound.fx('swish');g.burst(bus);g.point(bus,'go');g.finish(undefined,1750,true)
 }
 g.after(140,()=>{if(!g.parked){Sound.fx('motor');move(bus,57,59,52,47,4380)}});trip=g.after(4650,stop)
};
GAMES.F4=g=>{
 g.bg('street');
 listenPair(g,['听自行车铃','t-bike',73,61,37,40],['听巴士声','t-bus',27,60,39,44],'bell','motor','bus')
};
// G · 窗边音乐屋
function drums(g,onBeat){
 g.bg('room');
 const pads=[['大鼓','t-bigdrum',30,66,36,37],['小鼓','t-smalldrum',72,69,30,29]].map((spec,i)=>g.target(...spec,el=>onBeat(i,el),'drum-pad',{rapid:true,down:true,silentTap:true}));
 g.point(pads[0]);return pads
}
function beat(g,el,i,echo=false){
 Sound.fx(i?'small':'big');pose(el,'beat',265);
 const n=dotAt(parseFloat(el.style.left)+(Math.random()-.5)*10,parseFloat(el.style.top)-16,'little-note'+(echo?' response':''),g.scene,880);
 n.textContent=echo?'♫':'♪'
}
GAMES.G1=g=>{
 let delay;
 drums(g,(i,el)=>{
   beat(g,el,i);g.point(null);
   if(g.done)return;
   g.drop(delay);delay=g.after(1270,()=>g.finish(undefined,1720,true))
 })
};
GAMES.G2=g=>{
 let history=[],scheduled=[],echoing=false,previous=0;
 const pads=drums(g,(i,el)=>{
  for(const j of scheduled)g.drop(j);
  scheduled=[];const now=performance.now();
  if(echoing||now-previous>1040){history=[];echoing=false}
  previous=now;history.push({t:now,i});history=history.slice(-3);
  Sound.stop();g.point(null);beat(g,el,i);
  scheduled.push(g.after(1030,()=>{
    echoing=true;let at=0;
    history.forEach((t,j)=>{
     at=t.t-history[0].t;
     scheduled.push(g.after(at,()=>beat(g,pads[t.i],t.i,true)))
    });
    scheduled.push(g.after(at+710,()=>{
     history=[];echoing=false;if(!g.done)g.finish(undefined,1650,true)
    }))
  }))
 })
};
GAMES.G3=g=>{
 g.bg('meadow');
 const panda=g.art('t-clap',50,40,45,48);
 const paws=g.target('拍拍小手','t-hands',50,74,37,28,el=>{
  pose(el,'clapping',680);Sound.fx('clap');replaceArt(panda,'t-clap');pose(panda);g.burst(el);g.finish(undefined,1750,true)
 },'',{silentTap:true});
 g.after(520,()=>{if(g.done)return;Sound.fx('clap');pose(panda,'clapping',750)});
 g.after(1620,()=>{if(!g.done){replaceArt(panda,'t-wave');g.point(paws,'turn');pose(paws)}})
};
GAMES.G4=g=>{
 g.bg('room');let jobs=[],playing=false;
 const box=g.target('开关音乐盒','t-music',50,65,42,43,el=>{
  if(playing){stop();return}
  playing=true;g.say('G4ok');el.classList.add('music-playing');el.classList.remove('music-still');
  for(let i=0;i<8;i++)jobs.push(g.after(i*465,()=>{
    Sound.fx('music',i);
    const n=dotAt(53+Math.sin(i)*11,42,'little-note',g.scene,1120);n.textContent=i%2?'♪':'♫'
  }));
  jobs.push(g.after(3910,stop));g.point(box,'switch')
 },'',{silentTap:true});
 function stop(){
  for(const j of jobs)g.drop(j);jobs=[];playing=false;Sound.quiet();box.classList.add('music-still');if(g.done)g.say('stop','both');else g.finish('stop',1700,true)
 }
 g.point(box)
};

// H · 小花印画室
function sketch(g,draw,points,x,y){
 const p={x:clamp(x,17,83),y:clamp(y,22,78),tilt:Math.round(Math.random()*50-25)};
 points.push(p);draw(p);
 if(points.length>65){points.shift();$('.drawing',g.targetBox)?.remove()}
}
function doneWhenQuiet(g,wait=1970,callback){
 if(g.done)return;
 g.drop(g.quietTimer);
 g.quietTimer=g.after(wait,()=>{callback?.();g.finish(undefined,1650,true)})
}
GAMES.H1=(g,s)=>{
 g.frame('paper');const points=s.points||(s.points=[]);
 const draw=({x,y,tilt})=>{
  const f=g.art(null,x,y,15,17,'drawing stamp-mark');
  f.style.setProperty('--tilt',tilt+'deg');
  shape(f,'<svg viewBox="0 0 100 100"><g fill="#e55232" stroke="#d6512a" stroke-width="2">'+[0,60,120,180,240,300].map(d=>'<ellipse transform="rotate('+d+' 50 50)" cx="50" cy="24" rx="17" ry="23"/>').join('')+'<circle fill="#ffc735" cx="50" cy="50" r="16"/><circle fill="#ffe885" stroke="none" cx="46" cy="46" r="8"/></g></svg>');
  pose(f,'print',345)
 };
 points.forEach(draw);
 const stamp=g.art('t-stamp',18,69,20,24,'stamp-tool');stamp.style.zIndex=4;
 function print(el,e,{pos}){
  const x=clamp(pos.x,17,83),y=clamp(pos.y,22,78);
  if(!points.length)g.point(null);
  Sound.fx('plop');move(stamp,x+1,y-7,17,19,90);
  sketch(g,draw,points,x,y);pose(stamp,'beat',240);
  g.drop(g.stampTimer);g.stampTimer=g.after(315,()=>move(stamp,8,78,13,17,270));doneWhenQuiet(g,1600)
 }
 g.target('在纸上印一朵花',null,50,50,92,82,print,'paper-hit',{rapid:true,silentTap:true})
};
GAMES.H2=(g,s)=>{
 g.frame('paper');const points=s.points||(s.points=[]);
 function draw({x,y,tilt}){
  const drop=g.art(null,x,y,4.5,5.4,'drawing blue-dot');drop.style.setProperty('--tilt',.4*tilt+'deg');
 }
 points.forEach(draw);
 const rain=(pt,drawLine)=>{
  const x=clamp(pt.x,20,80),y=clamp(pt.y,43,75);
  if(drawLine){sketch(g,draw,points,x,y)}
  else{
   for(let i=0;i<6;i++)g.after(i*84,()=>sketch(g,draw,points,x+Math.sin(i*2)*10,y+Math.cos(i*2)*9));
   drops(g,x,32,x,y,4);Sound.fx('rain')
  }
  doneWhenQuiet(g,1670)
 };
 const field=g.target('点一点，画蓝色雨滴',null,50,59,82,51,(_,e,d)=>rain(d.pos,d.moved),'paper-hit',{
   silentTap:true,rapid:true,move(p){if(!g.last||Math.hypot(g.last.x-p.x,g.last.y-p.y)>3.3){rain(p,true);g.last=p}}
 });
 const cloud=g.target('点云朵下小雨','t-cloud',50,29,37,24,(el,e,d)=>{
  pose(el);rain({x:clamp(d.pos.x,29,71),y:51+Math.random()*16},false)
 },'',{rapid:true,silentTap:true});g.point(cloud)
};
GAMES.H3=(g,s)=>{
 g.frame('paper');const sun=g.art('t-sun',50,50,52,61);
 const fog=g.target('擦开薄雾，让太阳露出来',null,50,50,67,69,(el,e,d)=>{
   wipe(e.clientX,e.clientY,!d.moved,e.detail===0&&e.type==='click');
   Sound.fx('wind');g.drop(g.clearTimer);
   g.clearTimer=g.after(670,()=>{g.locked=true;disappear(el);pose(sun,'bloom',820);g.burst(sun);g.after(420,()=>g.finish())})
 },'fog',{silentTap:true,move(p,el,press){
   if(!press.fogInit){Sound.fx('swish');press.fogInit=true}
   const r=g.targetBox.getBoundingClientRect();wipe(r.left+p.x*r.width/100,r.top+p.y*r.height/100,false)
 }});
 const cvs=make('canvas','',fog);cvs.width=780;cvs.height=650;
 const ctx=cvs.getContext('2d'),grad=ctx.createRadialGradient(390,325,10,390,325,405);
 grad.addColorStop(0,'#e7f1f7da');grad.addColorStop(.54,'#cee3eceb');grad.addColorStop(.77,'#cadce5c9');grad.addColorStop(1,'#ccdde000');
 ctx.fillStyle=grad;ctx.fillRect(0,0,cvs.width,cvs.height);
 ctx.globalCompositeOperation='destination-out';
 function wipe(x,y,large,center=false){
  const r=cvs.getBoundingClientRect();x=center?390:(x-r.x)/r.width*cvs.width;y=center?325:(y-r.y)/r.height*cvs.height;
  const radius=large?250:104;
  const grad=ctx.createRadialGradient(x,y,0,x,y,radius);grad.addColorStop(0,'#000');grad.addColorStop(.74,'#000');grad.addColorStop(1,'#0000');
  ctx.fillStyle=grad;ctx.fillRect(x-radius,y-radius,2*radius,2*radius)
 }
 g.point(fog)
};
GAMES.H4=(g,s)=>{
 g.frame('paper');
 const spots=s.spots||(s.spots=[]);
 const bug=g.target('给两边的翅膀点上圆点','t-bug',50,51,52,64,(el,e,d)=>{
  const r=shell.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width*100,ny=(e.clientY-r.top)/r.height*100;
  let y=clamp(ny,40,80);
  const spread=30*Math.sqrt(1-((y-61)/32)**2);
  let x=nx>=50?clamp(nx,59,50+spread):clamp(nx,50-spread,41);
  if(e.type==='click'){x=spots.length%2===0?32:68;y=55}
  if(spots.length>=14){spots.shift();$('.bug-dot',el)?.remove()}
  if(spots.some(pt=>Math.hypot(x-pt.x,y-pt.y)<9)){
    const choices=(x<50?[32,40,24]:[68,60,76]).flatMap((cx,i)=>[51,66,78,41].map(cy=>[cx,cy]));
    const clear=choices.find(([cx,cy])=>spots.every(pt=>Math.hypot(cx-pt.x,cy-pt.y)>13)&&!(cy===41&&(cx===24||cx===76)));
    if(clear)[x,y]=clear
  }
  spots.push({x,y});add(x,y);Sound.fx('plop');g.point(null);doneWhenQuiet(g,1490,()=>wink(shell,'wiggle',1100))
 },'ladybug',{silentTap:true,rapid:true});
 const shell=make('span','bug-shell',bug);shell.append($('.object',bug));
 function add(x,y){const dot=put(make('i','bug-dot',shell),x,y,13,11.6);wink(dot,'print',340)}
 spots.forEach(p=>add(p.x,p.y));g.point(bug)
};
// I · 小熊来做客
GAMES.I1=g=>{
 g.frame('grass');const bear=g.art('t-bear',78,58,34,49,'facing-left');
 const ball=g.target('把球滚给小熊','t-ball',38,76,19,21,el=>{
   g.locked=true;g.point(null);Sound.fx('swish');move(el,65,72,19,21,920,295);
   g.after(940,()=>{pose(bear);Sound.fx('tap');g.burst(el);if(!g.done)g.say('I1ok')});
   g.after(2100,()=>{move(el,38,76,19,21,1100,0);Sound.fx('swish')});
   g.after(3250,()=>{g.locked=false;Sound.fx('tap');if(!g.done)g.finish(null,1600,true)})
 },'',{drag:true})
};
GAMES.I2=g=>{
 g.bg('floor');g.art('t-sad',65,52,32,48,'sad-bear');
 const block=g.art('t-block',76,81,15,15);block.style.setProperty('--tilt','12deg');
 const top=g.art('t-roof',57,80,16,14);top.style.setProperty('--tilt','-17deg');
 g.target('坐到小熊身边','t-cushion',30,70,35,28,el=>{
  g.locked=true;g.point(null);Sound.fx('flip');
  const panda=g.art('t-point',-12,50,34,49,'facing-left');
  g.after(50,()=>move(panda,32,49,34,49,1140));
  g.after(1140,()=>{pose(el,'beat',500);g.say('friend')});
  g.after(3350,()=>g.finish())
 })
};
GAMES.I3=g=>{
 g.bg('meadow');const panda=g.art('t-point',25,56,37,46,'facing-left');
 const bear=g.target('和小熊挥挥手','t-waving',73,56,33,49,el=>{
   g.locked=true;g.point(null);replaceArt(panda,'t-wave');panda.classList.remove('facing-left');pose(panda);pose(el);g.burst(el);g.finish()
 });
 g.target('等小熊说想怎么玩',null,24,56,38,47,()=>{
   g.say('bear');g.point(bear,'palm');pose(bear)
 },'ghost',{noHint:true,silentTap:true});g.point(bear);
 g.after(610,()=>{if(!g.done)pose(bear)})
};
GAMES.I4=(g,s)=>{
 g.bg('meadow');const panda=g.art('t-wave',22,56,33,49);
 const recipient=g.target('小熊也送七仔一朵花','t-bear',75,56,34,50,el=>{
   if(!s.step){pose(el);g.missed();return}
   g.locked=true;g.point(null);
   const gift=g.art('t-daisy',65,62,20,25);gift.classList.add('pink');
   g.after(90,()=>move(gift,37,65,18,25,1350,-10));Sound.fx('swish');
   g.after(1400,()=>{pose(panda);spark(g,36,55);g.finish()})
 },'facing-left',{noHint:true});
 const flower=g.target('把小花送给朋友','t-daisy',s.step?62:40,s.step?65:62,20,29,el=>{
  g.locked=true;g.point(null);snip(el);move(el,62,65,20,29,860,14);Sound.fx('flip');
  g.after(970,()=>{g.locked=false;g.mark();pose(recipient);g.burst(el);g.say('back');g.point(recipient,'back')})
 },'',{drag:true});
 if(s.step)snip(flower);g.point(s.step?recipient:flower,s.step?'back':null)
};
// J · 月亮小房间
GAMES.J1=g=>{
 g.frame('sink');
 const paws=g.art('t-hands',51,64,36,28);
 const soap=g.art('t-soap',23,68,20,21);
 const towel=g.art('t-towel',82,67,20,23);
 const foam=Array.from({length:8},(_,i)=>g.art('t-bubble',37+Math.cos(i*1.2)*6+i*3.3,58+(i%3)*5,9+i%3*2,12,'washing'));
 const hand=g.target('点或搓搓小手',null,49,62,78,47,el=>{
  g.locked=true;g.point(null);Sound.fx('swish');pose(paws,'wash',1650);
  bubbles(g,51,64,6);move(soap,37,57,19,17,430,-20);g.after(550,()=>move(soap,23,68,20,21,470));
  g.after(1620,()=>{g.say('hands');Sound.fx('rain');drops(g,53,47,51,71,12);for(const f of foam)disappear(f)});
  g.after(3500,()=>{g.say('handsDry');move(towel,50,62,39,31,650,-7)});
  g.after(4370,()=>{pose(towel,'wash',930)});
  g.after(5370,()=>{move(towel,82,67,20,23,610);g.burst(paws)});
  g.after(5790,()=>g.finish())
 },'ghost',{silentTap:true,move(pos){if(!g.rub||performance.now()-g.rub>250){g.rub=performance.now();pose(paws,'wash',610);bubbles(g,pos.x,pos.y,1)}}});
 g.point(hand)
};
GAMES.J2=g=>{
 g.bg('floor');g.art('t-box',72,59,40,46);
 const car=g.target('收好小车','t-sidecar',25,70,32,28,el=>{
  g.locked=true;g.point(null);el.style.zIndex=1;Sound.fx('motor');move(el,69,41,21,20,890,4);
  g.after(920,()=>{move(el,72,60,17,16,560);Sound.fx('flip')});
  g.after(1500,()=>{disappear(el);const lid=g.art(null,72,49,42,24,'closed-lid');pose(lid);Sound.fx('tap');g.finish()})
 },'',{drag:true});
 basketFront(g,72,59,40,46,'box');
 g.target('点盒子，收好小车',null,72,59,40,46,()=>car.click(),'ghost',{noHint:true,silentTap:true,rapid:true})
};
GAMES.J3=g=>{
 g.frame('bedroom');const bunny=g.art('t-rabbit',37,64,40,30);
 g.target('轻轻盖上小被子','t-quilt',65,82,36,25,el=>{
  g.locked=true;g.point(null);Sound.fx('swish');el.classList.add('blanket-on');move(el,37,84,57,28,1270);
  g.after(1340,()=>{pose(bunny,'breathing',1400);Sound.fx('night');g.finish()})
 },'',{drag:true});
 g.art('t-lamp',85,31,21,31,'night-lamp')
};
GAMES.J4=g=>{
 g.frame('bedroom');g.art('t-rabbit',37,64,40,30);
 g.art('t-quilt',37,84,57,28,'bed-cover');
 const lamp=g.target('关掉小灯','t-lamp',85,31,23,34,el=>{
  g.locked=true;g.point(null);Sound.fx('tap');el.classList.add('light-off');
  const dark=make('div','lights-out',g.targetBox);Sound.fx('night');g.after(1420,()=>g.finish(undefined,2470))
 },'lamp',{silentTap:true});
 g.point(lamp)
};
