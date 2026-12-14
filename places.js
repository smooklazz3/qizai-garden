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
const ACTIVITIES=typeof STORIES==='object'?{...ROOMS,...STORIES}:null;
const isRoom=id=>Object.hasOwn(ROOMS,id);
