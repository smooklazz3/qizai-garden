'use strict';
// 生活练习沿用回合时钟和语音，首页两个自选位仍专属于原来的自由场景和短故事。
const CARE={
 K0:['七仔的家','q-cottage','回到生活中，选一件孩子愿意和你一起做的小事。'],
 K1:['自己吃饭','q-rice','吃饭时让孩子试着一手扶碗、另一手舀一小勺。吃饱了就停。'],
 K2:['穿拖鞋','q-duckside','请孩子坐稳，摆好两只合脚的拖鞋，再试着一只一只穿进去。'],
 K3:['泡泡澡','q-bathpanda','大人全程陪在身边，洗澡时让孩子试着擦一擦自己的小手。'],
 K4:['收玩具','t-box','和孩子各收一件玩具，边放边说它的家在哪里。'],
 K5:['小厨房','q-pot','和孩子用玩具锅碗做一顿饭。加热和接触热食都交给大人。'],
 K6:['洗小手','t-soap','一起洗手，边洗边说手心、手背、指缝。画面里的时间有缩短。'],
 K7:['杯子喝水','q-cup','一起坐好，给孩子双手扶杯、小口喝水的机会。'],
 K8:['我的花盆','q-daisy','和孩子一起看看真花，找找花瓣和叶子。'],
 K9:['布置小屋','q-picture1','一起选一幅孩子的画，挂在家里。'],
 K10:['成长册','t-leaf','和孩子说说今天一起试过的事。'],
 K11:['生活词卡','q-spoon','找一找家里的勺子和杯子，听一听它们的英文名字。']
};
if(typeof ACTIVITIES!=='undefined'&&ACTIVITIES)for(const [id,[title,icon,off]] of Object.entries(CARE))ACTIVITIES[id]={title,icon,off};
const isCare=id=>Object.hasOwn(CARE,id);
const together=id=>(isCare(id)?ACTIVITIES[id].off:SCENES[id?.[0]]?.off)||'放下平板，和家人一起玩一会儿吧。';
const routines=['K1','K2','K3','K4','K5','K6','K7','K8'];
const palSteps=[0,1,3,6,10,15,21,28,36,48];
const palNames=['小熊','小猪','小狐狸','小狮子','小象','小狗','长颈鹿','小企鹅','小恐龙','小羊'];
const palIds=['Bear','Pig','Fox','Lion','Elephant','Puppy','Giraffe','Penguin','Dino','Lamb'];
const palImage=i=>i?'q-pal'+i:'t-bear';
const flowerNames=['雏菊','向日葵','郁金香'],flowerPics=['q-daisy','q-sunny','q-tulip'];
const emblems=[
 [0,'小小种子','q-seed'],[1,'冒出新芽','t-leaf'],[3,'小小花苞','t-bud'],[7,'朵朵花开','t-daisy'],
 [14,'蝴蝶来啦','t-butterfly'],[30,'阳光伙伴','t-sun'],[60,'闪亮星星','t-star']
];
// 一项练习在本地日历的同一天最多记一片叶子。重玩照常互动，天数没有连续要求。
function gardenDay(date=new Date()){
 return date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
}
const Growth=(()=>{
 const key='tg:growth',offKey='tg:growthOff';
 let status='local',note='',raw=null,notified=false;
 const fresh=()=>({version:1,days:{},atHome:[],garden:{beds:[0,1,0],picked:0},pot:null,blooms:[0,0,0],display:-1,
    space:{picture:0,chime:0,rug:0,pal:0},drawing:null,shoes:'',food:'rice'});
 let data=fresh();
 const n=(v,max,alt=0)=>Number.isInteger(v)&&v>=0&&v<=max?v:alt;
 function calendar(s){
  if(typeof s!=='string'||!/^\d{4}-\d\d-\d\d$/.test(s))return false;
  const a=new Date(s+'T12:00:00');
  return Number.isFinite(+a)&&gardenDay(a)===s;
 }
 function score(d=data){let x=0;for(const m of Object.values(d.days))for(let i=m;i;i&=i-1)x++;return x}
 const count=(d=data)=>Object.keys(d.days).length;
 const level=(d=data)=>emblems.filter(([from])=>from<=count(d)).length-1;
 const pals=(d=data)=>palSteps.filter(t=>t<=score(d)).length;
 function restore(value){
  const d=fresh();
  if(!value||value.version!==1)throw Error('version');
  for(const [date,m] of Object.entries(value.days||{}))if(calendar(date)&&n(m,255))d.days[date]=m;
  d.atHome=routines.filter(id=>Array.isArray(value.atHome)&&value.atHome.includes(id));
  const g=value.garden;
  if(Array.isArray(g?.beds)&&g.beds.length===3)d.garden.beds=g.beds.map(b=>n(b,3));
  d.garden.picked=n(g?.picked,5);
  const p=value.pot;
  if(p&&n(p.flower,2,-1)>=0&&n(p.stage,3,-1)>=0){
   d.pot={flower:p.flower,stage:p.stage,watered:calendar(p.watered)?p.watered:'',born:calendar(p.born)?p.born:''};
  }
  d.blooms=d.blooms.map((_,i)=>n(value.blooms?.[i],1e6));
  if(n(value.display,2,-1)>=0&&d.blooms[value.display])d.display=value.display;
  if(typeof value.drawing==='string'&&value.drawing.length<280000&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(value.drawing))d.drawing=value.drawing;
  for(const k of Object.keys(d.space))d.space[k]=n(value.space?.[k],k==='pal'?pals(d)-1:k==='picture'&&d.drawing?3:2);
  if(['duck','frog'].includes(value.shoes))d.shoes=value.shoes;
  if(value.food==='mash')d.food='mash';
  return d;
 }
 function fallback(message){
  status='temporary';note=message;
  if(!notified&&typeof document!=='undefined'&&document.querySelector('.care-stage')&&typeof toast==='function'){notified=true;toast(message,4200)}
 }
 function refresh(){
  if(status==='temporary')return;
  try{
   if(localStorage.getItem(offKey)==='1'){
    if(status!=='off'){status='off';data=fresh();raw=null}
    return;
   }
   if(status==='off'){status='local';data=fresh();raw=null}
   const s=localStorage.getItem(key);
   if(raw!==s){data=s===null?fresh():restore(JSON.parse(s));raw=s}
  }catch{fallback('暂时无法读取成长存档，本次进度只保留到关闭页面。')}
 }
 function flush(){
  if(status!=='local')return;
  try{
   const next=JSON.stringify(data);
   if(next===raw)return;
   localStorage.setItem(key,next);raw=next;
  }catch{fallback('浏览器没能保存，本次进度只保留到关闭页面。')}
 }
 function open(day=gardenDay()){
  refresh();
  const p=data.pot;
  // 浇一次水，下一次跨日时长一格。缺席不会让它枯萎，也不会跳过中间的阶段。
  if(p?.watered&&p.watered<day&&p.stage<3){p.stage++;p.watered='';flush()}
  return data;
 }
 function write(change){open();change(data);flush()}
 function has(id,date=gardenDay()){const i=routines.indexOf(id);return i!==-1&&!!(data.days[date]&(1<<i))}
 function times(id){return Object.keys(data.days).filter(date=>has(id,date)).length}
 function finish(id,value){
  const day=gardenDay(),d=open(day),before=pals(),rank=level(),i=routines.indexOf(id);
  if(i<0)throw Error('unknown routine');
  if(id==='K2'&&['duck','frog'].includes(value))d.shoes=value;
  if(id==='K5'&&['mash','rice'].includes(value))d.food=value;
  if(id==='K8'){
   if(value?.harvest){
    const p=d.pot;
    if(!p||p.stage!==3||p.flower!==value.flower)return {stale:true};
    d.blooms[p.flower]++;d.display=p.flower;d.pot=null;
   }else{
    if(!d.pot&&value?.plant&&n(value.flower,2,-1)>=0)d.pot={stage:0,flower:value.flower,born:day,watered:''};
    if(!d.pot||d.pot.stage===3||d.pot.flower!==value.flower||d.pot.watered)return {stale:true};
    d.pot.watered=day;
   }
  }
  const earned=!has(id,day);
  if(earned)d.days[day]=(d.days[day]||0)|(1<<i);
  const newPal=pals()>before?before:0;
  flush();
  return {earned,newPal,newBadge:level()>rank,leaves:score(),days:count()};
 }
 function reset(save=true){
  try{
   if(save)localStorage.removeItem(offKey);else localStorage.setItem(offKey,'1');
   localStorage.removeItem(key);raw=null;data=fresh();status=save?'local':'off';note='';notified=false;
   if(save)flush();return status!=='temporary';
  }catch{fallback('无法访问本机存档。请在浏览器设置中检查网站数据。');return false}
 }
 function changeRoom(part,id){
  write(d=>{
   if(!Object.hasOwn(d.space,part))return;
   const max=part==='pal'?pals()-1:part==='picture'&&d.drawing?3:2;
   if(n(id,max,-1)>=0)d.space[part]=id;
  });
 }
 const saveGarden=s=>write(d=>{d.garden={beds:s.beds.slice(),picked:s.picked}});
 function hang(canvas){
  const copy=document.createElement('canvas');copy.width=420;copy.height=295;
  copy.getContext('2d').drawImage(canvas,0,0,copy.width,copy.height);
  const url=copy.toDataURL('image/png');
  if(url.length>=280000)return false;
  write(d=>{d.drawing=url;d.space.picture=3});return true;
 }
 function enable(){
  if(status!=='off')return;
  try{localStorage.removeItem(offKey);status='local';note='';flush()}
  catch{fallback('浏览器无法开启本机存档。')}
 }
 // 只转移成长内容。备份不包含账号、家长设置、最近活动或音频。
 const maxBytes=1024*1024;
 function backup(){
  const value=restore(open());
  return JSON.stringify({kind:'qizai-garden',date:gardenDay(),state:value});
 }
 function previewBackup(text){
  const invalid=()=>{throw new Error('invalid-backup')};
  if(typeof text!=='string'||!text||text.length>maxBytes)invalid();
  const file=JSON.parse(text);
  if(file?.kind!=='qizai-garden'||!calendar(file.date)||!file.state)invalid();
  const next=restore(file.state);
  // 仅接收本版保存的完整结构。损坏的值不能被自动补成空存档再覆盖掉旧数据。
  const same=(a,b)=>{
   if(a===b)return true;
   if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
   const keys=Object.keys(a);
   return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]));
  };
  if(!same(next,file.state))invalid();
  if(next.drawing){
   const bytes=atob(next.drawing.slice(22));
   // 只允许由游戏画纸生成的固定大小 PNG。
   if(bytes.length<33||bytes.slice(0,8)!=='\x89PNG\r\n\x1a\n'||bytes.slice(12,16)!=='IHDR'||
      bytes.slice(16,24)!=='\0\0\x01\xa4\0\0\x01\x27')invalid();
  }
  const initial=JSON.stringify(open());
  const oldRaw=raw;
  return {date:file.date,days:count(next),leaves:score(next),drawing:next.drawing,
   apply(){
    if(status!=='local')return false;
    try{
     // 另一个标签页改过存档时，需要家长重新核对。写失败时保留原存档和当前画面。
     if(JSON.stringify(data)!==initial||localStorage.getItem(offKey)==='1'||localStorage.getItem(key)!==oldRaw)return false;
     const s=JSON.stringify(next);
     localStorage.setItem(key,s);raw=s;data=next;
     return true;
    }catch{return false}
   }
  };
 }
 return {backup,previewBackup,maxBytes,open,finish,score,count,level,pals,has,times,reset,enable,changeRoom,saveGarden,hang,
  markHome(id){if(routines.includes(id))write(d=>{d.atHome=d.atHome.includes(id)?d.atHome.filter(k=>k!==id):d.atHome.concat(id)})},
  chooseFlower(i){write(d=>{if(n(i,2,-1)>=0&&d.blooms[i])d.display=i})},
  get status(){return status},get note(){return status==='off'?'成长存档已关闭，本次进度只保留到关闭页面。':note}
 };
})();
