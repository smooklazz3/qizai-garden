'use strict';
// 从同一张图进入自由玩、听音找找和原有的小故事。词卡编号同时用于配音和图画。
const ART_KEYS={
  leaf:'lotus',flower:'daisy',wind:'pin',nose:'point',blue:'block',red:'redblock',triangle:'roof',circle:'wheel',
  drum:'bigdrum',smallDrum:'smalldrum',tamb:'tambourine',rain:'bubble',panda:'wave',blanket:'quilt',brush:'toothbrush'
};
const pictureKey=k=>'t-'+(ART_KEYS[k]||k);
const ROOMS={};
function locationInfo(id,icon,title,tip,keys){
 const words=keys.split(' ');
 ROOMS[id+'0']={icon,title,tip,words};
}
locationInfo('A','duck','小池塘','掀荷叶、听叫声、追泡泡，带小动物游泳。','duck frog fish turtle boat leaf bubble crab');
locationInfo('B','can','小花园','浇水、晒太阳、请蜜蜂来采蜜，收一篮花。','can flower bee sun cloud wind butterfly leaf');
locationInfo('C','basket','野餐会','自选食物放进篮子，分给七仔，再换一盘。','apple banana pear berry orange melon carrot basket');
locationInfo('D','sunhat','穿衣镜','换上帽子、领结和鞋袜，碰碰七仔的小鼻子。','hat sunhat bow glasses boots sock nose');
locationInfo('E','block','积木屋','搭塔再推倒，或按图拼小房子、汽车、火箭和城堡。','blue red triangle star circle');
locationInfo('F','bus','小车站','开车、控灯、让飞机起飞，还能开巴士接送小动物。','bus car bike plane train light');
locationInfo('G','xylo','音乐屋','敲鼓、滑奏木琴，回放自己敲的节奏。','drum smallDrum shaker xylo tamb');
locationInfo('H','stamp','印画室','四支画笔、花朵和小动物印章，画一张自己的画。','stamp rain bug star sun flower');
locationInfo('I','ball','小熊家','和小熊接球，送花、抱一抱，逗小鸟飞。','bear panda ball bird flower butterfly');
locationInfo('J','rabbit','晚安房','刷牙、翻绘本、盖被子，陪小兔关灯数星星。','rabbit kitten blanket lamp book brush moon star');
const TALK_GAMES={
 T1:{title:'小车出发',icon:'t-sidecar',back:'street',word:'Go! · Stop!',voice:true,off:'拿一辆玩具车。说 Ready, set… 等孩子出声或示意，再把小车推给他。'},
 T2:{title:'水果点心',icon:'t-apple',back:'q-mealroom',word:'Apple · More',off:'拿出两样水果，问 Apple or banana? 孩子说或指了，就把选中的那样递给他。'},
 T3:{title:'泡泡乐',icon:'t-bubble',back:'pond',word:'Pop! · More!',voice:true,off:'和孩子假装吹个大泡泡。等他说 Pop 或伸手戳，你再用手比出泡泡破掉的样子。'},
 T4:{title:'挑拖鞋',icon:'q-duckside',back:'q-familyroom',word:'Duck · Frog',off:'把小鸭和青蛙画在纸上，让孩子选。听到 Duck 就学小鸭叫，听到 Frog 就学青蛙跳。'},
 T5:{title:'彩色花园',icon:'t-daisy',back:'meadow',word:'Red · Blue',off:'给孩子看两支彩笔。他说或指一种，你就用那种颜色画一朵花，再交换角色。'},
 T6:{title:'小兔晚安',icon:'t-rabbit',back:'bed',word:'Good night',voice:true,off:'放下屏幕，和孩子一起给玩偶盖好被子，轻轻说 Good night。'}
};
const isTalk=id=>Object.hasOwn(TALK_GAMES,id);
const ACTIVITIES=typeof STORIES==='object'?{...ROOMS,...STORIES,...TALK_GAMES}:null;
const isRoom=id=>Object.hasOwn(ROOMS,id);
