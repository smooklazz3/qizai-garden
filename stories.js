const SCENES = {
 "A": {
  "name": "荷叶小池塘",
  "short": "小池塘",
  "topic": "动物与声音 · 藏与现",
  "art": "duck",
  "off": "拿本书挡住玩偶，露出一点点。等孩子指一指，再让它探头。没有玩偶就用手遮脸。"
 },
 "B": {
  "name": "梨树下的小花园",
  "short": "小花园",
  "topic": "自然观察 · 变化与时间",
  "art": "garden",
  "off": "交给孩子一只轻杯子，家长扶着手，给家里适合浇水的植物浇一点水。没有花盆就看看窗外的树。"
 },
 "C": {
  "name": "草地野餐会",
  "short": "野餐会",
  "topic": "食物与数量 · 分给朋友",
  "art": "picnic",
  "off": "用两只大号不易碎的碗玩摆餐桌。你放一只，孩子放一只，一起说“一、二”。"
 },
 "D": {
  "name": "出门穿衣镜",
  "short": "穿衣镜",
  "topic": "身体认知 · 穿衣与自理",
  "art": "hat",
  "off": "家长先摸自己的鼻子，等孩子模仿。再把一顶真实的帽子递给孩子，让他决定谁来戴。"
 },
 "E": {
  "name": "积木小木屋",
  "short": "积木屋",
  "topic": "大小、形状与空间",
  "art": "blocks",
  "off": "用大纸盒和软玩具玩“放进去、拿出来”。轮流藏，露出玩偶的一只耳朵。"
 },
 "F": {
  "name": "门口的小巴士",
  "short": "小车站",
  "topic": "交通工具 · 停、走与开关",
  "art": "bus",
  "off": "回到屋里，在地毯上推玩具车。大人轻声说“走、停”，孩子也可以发号施令，让大人推。"
 },
 "G": {
  "name": "窗边音乐屋",
  "short": "音乐屋",
  "topic": "节奏与听觉 · 轮到谁",
  "art": "drum",
  "off": "把平板放下，在膝盖上轻拍一下，等孩子回应。下一轮让孩子先拍，你照着学。"
 },
 "H": {
  "name": "小花印画室",
  "short": "印画室",
  "topic": "颜色与图形 · 自由表达",
  "art": "art",
  "off": "和孩子在家里找一样红色物件，再指指衣服上的花纹。孩子指到别的颜色，就说那个颜色。"
 },
 "I": {
  "name": "小熊来做客",
  "short": "小熊家",
  "topic": "情绪、友谊与表达选择",
  "art": "bear",
  "off": "大人摊开手问“要抱抱，还是挥挥手？”等孩子用动作回应。摇头、走开也算回答。"
 },
 "J": {
  "name": "月亮小房间",
  "short": "晚安房",
  "topic": "生活习惯 · 清洁、明暗与告别",
  "art": "bed",
  "off": "选一个今天要收好的玩具，和孩子一起把它放回固定位置。给它挥挥手，平板也收起来。"
 }
};
const STORIES = {
 "A1": {
  "title": "小鸭躲猫猫",
  "type": "揭开找找",
  "word": "duck",
  "icon": "duck",
  "cn": "小鸭躲在哪里呀？",
  "en": "Where is the duck?",
  "answer": "小鸭在这里！",
  "say": "A duck!",
  "tip": "点荷叶或鸭嘴，叶子放平，小鸭现身。点水面，小鸭游到岸边，七仔挥手。"
 },
 "A2": {
  "title": "听，谁在叫",
  "type": "听声找找",
  "word": "quack",
  "icon": "frog",
  "cn": "嘎嘎，谁在叫？",
  "en": "Who says quack?",
  "answer": "小鸭，嘎嘎！",
  "say": "Quack, quack!",
  "tip": "鸭子和青蛙并排。点谁谁就叫，点到鸭子时，它拍拍翅膀回应刚才的叫声。"
 },
 "A3": {
  "title": "跟着水圈游",
  "type": "送到那里",
  "word": "swim",
  "icon": "swim",
  "cn": "点点水，小鸭游过去。",
  "en": "Tap the water.",
  "answer": "小鸭游起来啦！",
  "say": "Swim, duck!",
  "tip": "点一片水面，小鸭游向那里，身后留下弯弯的水纹。游两次后，它就近靠岸。"
 },
 "A4": {
  "title": "小鱼冒泡",
  "type": "碰一碰",
  "word": "bubble",
  "icon": "bubble",
  "cn": "戳戳大泡泡。",
  "en": "Pop the bubble!",
  "answer": "泡泡，啵！",
  "say": "A bubble!",
  "tip": "点大泡泡，泡泡噗地散掉，小鱼探头。再点鱼，它吐出一串小泡泡。"
 },
 "B1": {
  "title": "小苗喝水",
  "type": "照料扮演",
  "word": "water",
  "icon": "can",
  "cn": "给小苗浇点水吧。",
  "en": "Water the plant.",
  "answer": "小苗喝到水啦！",
  "say": "The plant got a drink!",
  "tip": "点壶或小苗，水滴落下，泥土变深。翻过几个日夜，小苗舒展出新叶。"
 },
 "B2": {
  "title": "一片小叶子",
  "type": "碰一碰",
  "word": "leaf",
  "icon": "leaf",
  "cn": "碰一碰叶子。",
  "en": "Touch a leaf.",
  "answer": "绿绿的叶子。",
  "say": "A green leaf.",
  "tip": "点哪片叶子，哪片就轻弯，露珠滚进土里。最后只留叶尖一滴水。"
 },
 "B3": {
  "title": "风来啦",
  "type": "轮流模仿",
  "word": "wind",
  "icon": "pin",
  "cn": "点一点，让风车转起来。",
  "en": "Spin the pinwheel.",
  "answer": "风车转起来啦！",
  "say": "Here comes the wind!",
  "tip": "七仔鼓起脸。孩子可以学着吹，点风车就会转，旁边草叶也朝同一方向弯。"
 },
 "B4": {
  "title": "小花开了",
  "type": "碰一碰",
  "word": "flower",
  "icon": "daisy",
  "cn": "看看花苞。",
  "en": "Look at the flower!",
  "answer": "小花开了！",
  "say": "A flower!",
  "tip": "点花苞，太阳和月亮交替翻页，白花逐渐打开。再点花心，蝴蝶轻轻落下。"
 },
 "C1": {
  "title": "苹果进篮子",
  "type": "送到那里",
  "word": "apple",
  "icon": "apple",
  "cn": "把苹果放进篮子吧。",
  "en": "Find the apple.",
  "answer": "苹果，放好啦！",
  "say": "An apple!",
  "tip": "点苹果就自动入篮，也能拖进去。点香蕉先听到“香蕉”，它留在原地等下轮。"
 },
 "C2": {
  "title": "香蕉脱外衣",
  "type": "揭开找找",
  "word": "banana",
  "icon": "banana",
  "cn": "剥开香蕉看看。",
  "en": "Peel the banana.",
  "answer": "香蕉剥好啦！",
  "say": "A banana!",
  "tip": "点整根香蕉，果皮松开。再点一下或向下抹，果皮卷起，露出果肉。"
 },
 "C3": {
  "title": "再摆一只碗",
  "type": "送到那里",
  "word": "two",
  "icon": "bowl",
  "cn": "再来一只吧。",
  "en": "One more bowl, please.",
  "answer": "一只，两只。",
  "say": "One, two.",
  "tip": "桌上已有一只碗。点篮子添一只，七仔依次指向两只碗，慢慢数出一、二。"
 },
 "C4": {
  "title": "你一份，我一份",
  "type": "照料扮演",
  "word": "share",
  "icon": "plate",
  "cn": "送给谁呢？",
  "en": "Who wants some fruit?",
  "answer": "一起分享吧！",
  "say": "Let’s share.",
  "tip": "点七仔或小熊，先给它一份切好的软水果。下一份留给另一位，两位一起道谢。"
 },
 "D1": {
  "title": "帽子飞起来",
  "type": "照料扮演",
  "word": "hat",
  "icon": "hat",
  "cn": "给七仔戴帽子。",
  "en": "Put on the hat.",
  "answer": "帽子戴好啦！",
  "say": "Hat on!",
  "tip": "点蓝帽子，它落在头上。也可以拖到头附近，帽檐轻弹，七仔照照镜子。"
 },
 "D2": {
  "title": "我的小鼻子",
  "type": "轮流模仿",
  "word": "nose",
  "icon": "nose",
  "cn": "摸摸鼻子。",
  "en": "Touch the nose.",
  "answer": "这是鼻子。",
  "say": "There’s the nose!",
  "tip": "七仔先指自己。点鼻子，它皱皱鼻尖。孩子也可以摸自己的鼻子，由大人帮忙点。"
 },
 "D3": {
  "title": "耳朵动一动",
  "type": "听声找找",
  "word": "ears",
  "icon": "ears",
  "cn": "小耳朵在哪里？",
  "en": "Can you find the ears?",
  "answer": "两只小耳朵！",
  "say": "Two ears!",
  "tip": "七仔侧耳。点任一只耳朵，两只耳朵依次弹动，铃声再轻响一次。"
 },
 "D4": {
  "title": "袜子找朋友",
  "type": "配成一对",
  "word": "socks",
  "icon": "sock",
  "cn": "找一样的袜子。",
  "en": "Find the matching sock.",
  "answer": "袜子是一对！",
  "say": "Two socks!",
  "tip": "一只条纹袜等着配对。点另一只条纹袜，两只并排晾好。圆点袜抖一抖留在篮里。"
 },
 "E1": {
  "title": "屋顶盖好啦",
  "type": "送到那里",
  "word": "roof",
  "icon": "roof",
  "cn": "给小屋盖屋顶。",
  "en": "Put the roof on.",
  "answer": "盖好屋顶啦！",
  "say": "The roof is on!",
  "tip": "点三角屋顶，它自动贴上方形墙面。拖到墙面周围也能落稳，窗户随即亮起。"
 },
 "E2": {
  "title": "圆圆会滚",
  "type": "配成一对",
  "word": "circle",
  "icon": "wheel",
  "cn": "哪个轮子能装上？",
  "en": "Find the wheel.",
  "answer": "圆圆的轮子。",
  "say": "A circle!",
  "tip": "点圆片装进圆形轮位，小车向前滚一小段。点方块，它会轻轻停在地板上。"
 },
 "E3": {
  "title": "大熊坐大椅",
  "type": "配成一对",
  "word": "big",
  "icon": "chair",
  "cn": "给大熊找椅子。",
  "en": "Find the big chair.",
  "answer": "大熊坐大椅！",
  "say": "A big chair.",
  "tip": "点大椅子，大熊坐下。点小椅子，小熊先坐上去，大椅子仍留给大熊。"
 },
 "E4": {
  "title": "盒子里面",
  "type": "揭开找找",
  "word": "inside",
  "icon": "box",
  "cn": "小球藏在哪里呀？",
  "en": "Where is the ball?",
  "answer": "球在里面。",
  "say": "It’s inside!",
  "tip": "点盒盖，露出里面的球。再点球，它滚到盒子外面，两个位置形成对照。"
 },
 "F1": {
  "title": "巴士来接我",
  "type": "碰一碰",
  "word": "bus",
  "icon": "bus",
  "cn": "跟小巴士打个招呼。",
  "en": "Say hello to the bus.",
  "answer": "小巴士，你好！",
  "say": "Here’s the bus!",
  "tip": "点站台旁的小巴士，车灯柔和亮起，乘客隔窗挥手。车辆保持停稳。"
 },
 "F2": {
  "title": "车门开啦",
  "type": "开停控制",
  "word": "open",
  "icon": "door",
  "cn": "开门吧。",
  "en": "Open the door.",
  "answer": "车门开啦！",
  "say": "The door is open!",
  "tip": "点停稳的车门，两扇门分开，小熊跟大人上车。再点门，门合上，车仍停着。"
 },
 "F3": {
  "title": "到站停一停",
  "type": "开停控制",
  "word": "stop",
  "icon": "stop",
  "cn": "点点小巴士，停一停。",
  "en": "Stop the bus.",
  "answer": "到站，停好啦！",
  "say": "The bus stopped!",
  "tip": "点车身让车平稳停到站台。没点也会自动停靠，再点才开下一小段。"
 },
 "F4": {
  "title": "听听谁来了",
  "type": "听声找找",
  "word": "bike",
  "icon": "bike",
  "cn": "叮铃铃，谁来了？",
  "en": "What makes that sound?",
  "answer": "叮铃铃，自行车！",
  "say": "A bike!",
  "tip": "自行车和巴士并排。点车铃听清脆的响声，点巴士听低低的车声，车轮轻动。"
 },
 "G1": {
  "title": "咚咚小鼓",
  "type": "自由创作",
  "word": "drum",
  "icon": "bigdrum",
  "cn": "敲一下吧。",
  "en": "Tap the drum.",
  "answer": "咚咚，小鼓。",
  "say": "Boom, boom!",
  "tip": "点大鼓听低低的咚，点小鼓听轻脆的嗒。每次鼓面压下再弹回，连点也能演奏。"
 },
 "G2": {
  "title": "七仔学我拍",
  "type": "轮流模仿",
  "word": "tap",
  "icon": "smalldrum",
  "cn": "这次你先来。",
  "en": "Your turn!",
  "answer": "轮到我啦！",
  "say": "Tap, tap!",
  "tip": "孩子任意敲一到三下，停一停，七仔把相同的节奏轻拍一遍，再把手放下。"
 },
 "G3": {
  "title": "轮到小手啦",
  "type": "轮流模仿",
  "word": "clap",
  "icon": "hands",
  "cn": "跟我拍拍手。",
  "en": "Clap with me.",
  "answer": "拍拍小手。",
  "say": "Clap, clap, clap!",
  "tip": "七仔先拍一下，摊开双手等待。孩子拍自己的手，或点画面上的一双手，七仔点头。"
 },
 "G4": {
  "title": "音乐停住了",
  "type": "开停控制",
  "word": "go",
  "icon": "music",
  "cn": "点点音乐盒。",
  "en": "Start the music.",
  "answer": "转起来啦！",
  "say": "Ready, go!",
  "tip": "点音乐盒，木偶随乐轻摆。再点就停在原姿势。没人操作时，短曲结束也会停。"
 },
 "H1": {
  "title": "小花印章",
  "type": "自由创作",
  "word": "red",
  "icon": "paint",
  "cn": "想把花印在哪里？",
  "en": "Stamp a flower.",
  "answer": "一朵红花。",
  "say": "A red flower.",
  "tip": "点纸上任意空白处，落下一朵红花。连续印也保留每朵的位置，边缘自动收进纸内。"
 },
 "H2": {
  "title": "蓝色小雨点",
  "type": "自由创作",
  "word": "blue",
  "icon": "rain",
  "cn": "点点云朵，下点雨吧。",
  "en": "Make it rain.",
  "answer": "蓝色的小雨滴。",
  "say": "Blue raindrops.",
  "tip": "在云下点出蓝点，轻轻划过留下短短的雨丝。点一次也能落下一小片雨。"
 },
 "H3": {
  "title": "太阳露出来",
  "type": "擦一擦",
  "word": "yellow",
  "icon": "sun",
  "cn": "给太阳擦擦脸。",
  "en": "Find the sun.",
  "answer": "黄黄的太阳。",
  "say": "A yellow sun.",
  "tip": "手指擦过薄雾，黄色太阳逐渐显露。点一下消去一大片，余下少量薄雾自动散开。"
 },
 "H4": {
  "title": "圆点变瓢虫",
  "type": "自由创作",
  "word": "dot",
  "icon": "bug",
  "cn": "给瓢虫加圆点。",
  "en": "Add some dots.",
  "answer": "一个小圆点。",
  "say": "A little dot.",
  "tip": "点任一侧翅膀，留下一个大圆点。孩子决定点在哪里，点完瓢虫扇一扇翅膀。"
 },
 "I1": {
  "title": "球滚回来啦",
  "type": "送到那里",
  "word": "ball",
  "icon": "ball",
  "cn": "把球滚给小熊吧。",
  "en": "Roll the ball.",
  "answer": "球滚过去啦！",
  "say": "The ball is rolling!",
  "tip": "点球，球缓缓滚向小熊。小熊接住停一停，再滚回来。孩子能决定要不要继续。"
 },
 "I2": {
  "title": "小熊有点难过",
  "type": "照料扮演",
  "word": "sad",
  "icon": "sad",
  "cn": "我们陪陪它吧。",
  "en": "Let’s sit together.",
  "answer": "小熊有点难过。",
  "say": "Bear feels sad.",
  "tip": "积木倒了，小熊垂下耳朵。点坐垫，七仔坐到身边，一起看着积木，安静一会儿。"
 },
 "I3": {
  "title": "要不要抱抱",
  "type": "轮流模仿",
  "word": "wave",
  "icon": "wave",
  "cn": "小熊想挥挥手。",
  "en": "Can you wave?",
  "answer": "我们挥挥手。",
  "say": "Let’s wave.",
  "tip": "小熊摇头后挥手。点小手，七仔挥手回应。点张开的手臂，七仔停下，等它表达。"
 },
 "I4": {
  "title": "谢谢你的小花",
  "type": "照料扮演",
  "word": "thanks",
  "icon": "flower",
  "cn": "接住小花吧。",
  "en": "Take the flower.",
  "answer": "谢谢你！",
  "say": "Thanks!",
  "tip": "点小花，七仔把花递给朋友。朋友说谢谢。再点朋友，换它送花给七仔。"
 },
 "J1": {
  "title": "泡泡洗小手",
  "type": "擦一擦",
  "word": "wash",
  "icon": "wash",
  "cn": "搓搓小手吧。",
  "en": "Wash your hands.",
  "answer": "小手洗干净啦。",
  "say": "All clean!",
  "tip": "七仔先湿手、抹皂。擦一擦或点泡泡，示范搓手、冲净与擦干。画面用翻页表示时间过去。"
 },
 "J2": {
  "title": "小车回家",
  "type": "送到那里",
  "word": "box",
  "icon": "truck",
  "cn": "送小车回盒子。",
  "en": "Put the car away.",
  "answer": "小车回家啦。",
  "say": "In the box.",
  "tip": "点车或拖向打开的盒子，它就滑进去。最后盒盖轻轻合上，房间安静下来。"
 },
 "J3": {
  "title": "盖上小被子",
  "type": "照料扮演",
  "word": "blanket",
  "icon": "quilt",
  "cn": "把被子拉上来。",
  "en": "Tuck Bunny in.",
  "answer": "软软的小被子。",
  "say": "A soft blanket.",
  "tip": "点小被子或向上轻抹，被子盖到玩偶胸前，兔宝宝的耳朵松下来，打个哈欠。"
 },
 "J4": {
  "title": "晚安，小兔",
  "type": "开停控制",
  "word": "good night",
  "icon": "moon",
  "cn": "轻轻关灯吧。",
  "en": "Turn off the light.",
  "answer": "小兔，晚安。",
  "say": "Good night, Bunny.",
  "tip": "点灯罩或拉绳，灯光缓慢变暗，窗外月亮仍亮着。七仔道晚安，留一张静止画。"
 }
};
const LINES = {
 "A1ask": [
  "小鸭躲在哪里呀？",
  "Where is the duck?"
 ],
 "A1ok": [
  "小鸭在这里！",
  "A duck!"
 ],
 "A2ask": [
  "嘎嘎，谁在叫？",
  "Who says quack?"
 ],
 "A2ok": [
  "小鸭，嘎嘎！",
  "Quack, quack!"
 ],
 "A3ask": [
  "点点水，小鸭游过去。",
  "Tap the water."
 ],
 "A3ok": [
  "小鸭游起来啦！",
  "Swim, duck!"
 ],
 "A4ask": [
  "戳戳大泡泡。",
  "Pop the bubble!"
 ],
 "A4ok": [
  "泡泡，啵！",
  "A bubble!"
 ],
 "B1ask": [
  "给小苗浇点水吧。",
  "Water the plant."
 ],
 "B1ok": [
  "小苗喝到水啦！",
  "The plant got a drink!"
 ],
 "B2ask": [
  "碰一碰叶子。",
  "Touch a leaf."
 ],
 "B2ok": [
  "绿绿的叶子。",
  "A green leaf."
 ],
 "B3ask": [
  "点一点，让风车转起来。",
  "Spin the pinwheel."
 ],
 "B3ok": [
  "风车转起来啦！",
  "Here comes the wind!"
 ],
 "B4ask": [
  "看看花苞。",
  "Look at the flower!"
 ],
 "B4ok": [
  "小花开了！",
  "A flower!"
 ],
 "C1ask": [
  "把苹果放进篮子吧。",
  "Find the apple."
 ],
 "C1ok": [
  "苹果，放好啦！",
  "An apple!"
 ],
 "C2ask": [
  "剥开香蕉看看。",
  "Peel the banana."
 ],
 "C2ok": [
  "香蕉剥好啦！",
  "A banana!"
 ],
 "C3ask": [
  "再来一只吧。",
  "One more bowl, please."
 ],
 "C3ok": [
  "一只，两只。",
  "One, two."
 ],
 "C4ask": [
  "送给谁呢？",
  "Who wants some fruit?"
 ],
 "C4ok": [
  "一起分享吧！",
  "Let’s share."
 ],
 "D1ask": [
  "给七仔戴帽子。",
  "Put on the hat."
 ],
 "D1ok": [
  "帽子戴好啦！",
  "Hat on!"
 ],
 "D2ask": [
  "摸摸鼻子。",
  "Touch the nose."
 ],
 "D2ok": [
  "这是鼻子。",
  "There’s the nose!"
 ],
 "D3ask": [
  "小耳朵在哪里？",
  "Can you find the ears?"
 ],
 "D3ok": [
  "两只小耳朵！",
  "Two ears!"
 ],
 "D4ask": [
  "找一样的袜子。",
  "Find the matching sock."
 ],
 "D4ok": [
  "袜子是一对！",
  "Two socks!"
 ],
 "E1ask": [
  "给小屋盖屋顶。",
  "Put the roof on."
 ],
 "E1ok": [
  "盖好屋顶啦！",
  "The roof is on!"
 ],
 "E2ask": [
  "哪个轮子能装上？",
  "Find the wheel."
 ],
 "E2ok": [
  "圆圆的轮子。",
  "A circle!"
 ],
 "E3ask": [
  "给大熊找椅子。",
  "Find the big chair."
 ],
 "E3ok": [
  "大熊坐大椅！",
  "A big chair."
 ],
 "E4ask": [
  "小球藏在哪里呀？",
  "Where is the ball?"
 ],
 "E4ok": [
  "球在里面。",
  "It’s inside!"
 ],
 "F1ask": [
  "跟小巴士打个招呼。",
  "Say hello to the bus."
 ],
 "F1ok": [
  "小巴士，你好！",
  "Here’s the bus!"
 ],
 "F2ask": [
  "开门吧。",
  "Open the door."
 ],
 "F2ok": [
  "车门开啦！",
  "The door is open!"
 ],
 "F3ask": [
  "点点小巴士，停一停。",
  "Stop the bus."
 ],
 "F3ok": [
  "到站，停好啦！",
  "The bus stopped!"
 ],
 "F4ask": [
  "叮铃铃，谁来了？",
  "What makes that sound?"
 ],
 "F4ok": [
  "叮铃铃，自行车！",
  "A bike!"
 ],
 "G1ask": [
  "敲一下吧。",
  "Tap the drum."
 ],
 "G1ok": [
  "咚咚，小鼓。",
  "Boom, boom!"
 ],
 "G2ask": [
  "这次你先来。",
  "Your turn!"
 ],
 "G2ok": [
  "轮到我啦！",
  "Tap, tap!"
 ],
 "G3ask": [
  "跟我拍拍手。",
  "Clap with me."
 ],
 "G3ok": [
  "拍拍小手。",
  "Clap, clap, clap!"
 ],
 "G4ask": [
  "点点音乐盒。",
  "Start the music."
 ],
 "G4ok": [
  "转起来啦！",
  "Ready, go!"
 ],
 "H1ask": [
  "想把花印在哪里？",
  "Stamp a flower."
 ],
 "H1ok": [
  "一朵红花。",
  "A red flower."
 ],
 "H2ask": [
  "点点云朵，下点雨吧。",
  "Make it rain."
 ],
 "H2ok": [
  "蓝色的小雨滴。",
  "Blue raindrops."
 ],
 "H3ask": [
  "给太阳擦擦脸。",
  "Find the sun."
 ],
 "H3ok": [
  "黄黄的太阳。",
  "A yellow sun."
 ],
 "H4ask": [
  "给瓢虫加圆点。",
  "Add some dots."
 ],
 "H4ok": [
  "一个小圆点。",
  "A little dot."
 ],
 "I1ask": [
  "把球滚给小熊吧。",
  "Roll the ball."
 ],
 "I1ok": [
  "球滚过去啦！",
  "The ball is rolling!"
 ],
 "I2ask": [
  "我们陪陪它吧。",
  "Let’s sit together."
 ],
 "I2ok": [
  "小熊有点难过。",
  "Bear feels sad."
 ],
 "I3ask": [
  "小熊想挥挥手。",
  "Can you wave?"
 ],
 "I3ok": [
  "我们挥挥手。",
  "Let’s wave."
 ],
 "I4ask": [
  "接住小花吧。",
  "Take the flower."
 ],
 "I4ok": [
  "谢谢你！",
  "Thanks!"
 ],
 "J1ask": [
  "搓搓小手吧。",
  "Wash your hands."
 ],
 "J1ok": [
  "小手洗干净啦。",
  "All clean!"
 ],
 "J2ask": [
  "送小车回盒子。",
  "Put the car away."
 ],
 "J2ok": [
  "小车回家啦。",
  "In the box."
 ],
 "J3ask": [
  "把被子拉上来。",
  "Tuck Bunny in."
 ],
 "J3ok": [
  "软软的小被子。",
  "A soft blanket."
 ],
 "J4ask": [
  "轻轻关灯吧。",
  "Turn off the light."
 ],
 "J4ok": [
  "小兔，晚安。",
  "Good night, Bunny."
 ],
 "hello": [
  "你好呀，我是七仔！",
  "Hi! I’m Qizai!"
 ],
 "pick": [
  "你想玩哪一个呀？",
  "Which one shall we play?"
 ],
 "bye": [
  "我们挥挥手，休息一下吧。",
  "Bye for now!"
 ],
 "soon": [
  "玩好这一下，就挥挥手吧。",
  "One more, then a little rest."
 ],
 "duckWater": [
  "点点水，小鸭游过去。",
  "Tap the water."
 ],
 "apple": [
  "苹果。",
  "An apple!"
 ],
 "banana": [
  "香蕉。",
  "A banana!"
 ],
 "leaf": [
  "一片绿叶。",
  "A green leaf."
 ],
 "frog": [
  "小青蛙。",
  "A frog!"
 ],
 "bowl": [
  "一只碗。",
  "One bowl."
 ],
 "hat": [
  "一顶帽子。",
  "A hat!"
 ],
 "outside": [
  "小球出来啦！",
  "It’s outside!"
 ],
 "open": [
  "打开啦！",
  "It’s open!"
 ],
 "close": [
  "关好啦。",
  "It’s closed."
 ],
 "clap": [
  "轮到你啦！",
  "Your turn!"
 ],
 "peel": [
  "再剥一下。",
  "Peel it again."
 ],
 "time": [
  "过了好几个日夜。",
  "A few days later."
 ],
 "night": [
  "天黑啦。",
  "It’s night."
 ],
 "leafTwo": [
  "再碰一碰叶子。",
  "Touch another leaf."
 ],
 "small": [
  "这是小椅子。",
  "A little chair."
 ],
 "square": [
  "方方的积木。",
  "A square!"
 ],
 "dots": [
  "点点袜子。",
  "A spotty sock."
 ],
 "friend": [
  "我们陪陪它。",
  "I’m here."
 ],
 "bear": [
  "小熊想挥手。",
  "Let’s wave."
 ],
 "more": [
  "还想再来一次吗？",
  "Again?"
 ],
 "go": [
  "出发啦！",
  "Let’s go!"
 ],
 "stop": [
  "停下来啦。",
  "Stop!"
 ],
 "car": [
  "小汽车。",
  "A car."
 ],
 "hands": [
  "冲掉泡泡。",
  "Rinse your hands."
 ],
 "other": [
  "另一位朋友呢？",
  "Who’s next?"
 ],
 "seed": [
  "再等一等。",
  "Let’s wait."
 ],
 "together": [
  "跟我一起拍手吧。",
  "Clap with me!"
 ],
 "ball": [
  "球滚回来啦。",
  "Here it comes!"
 ],
 "sleep": [
  "晚安，明天见。",
  "Good night."
 ],
 "hear": [
  "听听谁在叫？",
  "Listen!"
 ],
 "there": [
  "小鸭游到岸边啦。",
  "Bye, little duck!"
 ],
 "again": [
  "再来一次！",
  "One more time!"
 ],
 "turn": [
  "轮到你啦！",
  "Your turn!"
 ],
 "handsDry": [
  "擦干小手。",
  "Dry your hands."
 ],
 "bus": [
  "小巴士。",
  "A bus!"
 ],
 "switch": [
  "点一下，停下来。",
  "Tap to stop."
 ],
 "back": [
  "小熊也来送一朵。",
  "A flower for you."
 ],
 "on": [
  "打开音乐盒。",
  "Start the music."
 ],
 "fish": [
  "点点小鱼。",
  "Touch the fish."
 ],
 "tapFlower": [
  "再碰一碰小花。",
  "Touch the flower."
 ],
 "tapBall": [
  "点点小球。",
  "Tap the ball."
 ],
 "shut": [
  "关上车门吧。",
  "Close the door."
 ],
 "palm": [
  "挥挥小手。",
  "Wave hello."
 ],
 "waitHere": [
  "一起坐一会儿吧。",
  "I’m here."
 ],
 "helloAgain": [
  "小鸭回家啦。",
  "Bye, little duck!"
 ],
 "next": [
  "点另一只袜子。",
  "Find the other sock."
 ],
 "aDuck": [
  "小鸭。",
  "A duck!"
 ],
 "rollBack": [
  "再滚一次吧。",
  "Roll it again."
 ],
 "soap": [
  "给小手抹上泡泡。",
  "Some soap."
 ],
 "chooseApple": [
  "苹果在哪里呀？",
  "Where is the apple?"
 ],
 "see_duck": [
  "黄色的小鸭。",
  "A yellow duck!"
 ],
 "do_duck": [
  "小鸭子在游泳。",
  "The duck is swimming."
 ],
 "find_duck": [
  "小鸭在哪里呀？",
  "Where’s the duck?"
 ],
 "see_frog": [
  "一只小青蛙。",
  "A little frog!"
 ],
 "do_frog": [
  "小青蛙，跳一跳！",
  "Jump, little frog!"
 ],
 "find_frog": [
  "你能找到青蛙吗？",
  "Can you find the frog?"
 ],
 "see_fish": [
  "一条小鱼。",
  "A little fish!"
 ],
 "do_fish": [
  "小鱼游得真快！",
  "The fish swims fast!"
 ],
 "find_fish": [
  "小鱼在哪儿？",
  "Where’s the fish?"
 ],
 "see_turtle": [
  "绿绿的小乌龟。",
  "A green turtle!"
 ],
 "do_turtle": [
  "它游得慢慢的。",
  "The turtle swims slowly."
 ],
 "find_turtle": [
  "找找小乌龟。",
  "Find the turtle."
 ],
 "see_boat": [
  "红色的小船。",
  "A red boat!"
 ],
 "do_boat": [
  "小船漂呀漂。",
  "The boat is floating."
 ],
 "find_boat": [
  "小船在哪儿呢？",
  "Where’s the boat?"
 ],
 "see_leaf": [
  "一片绿叶。",
  "A green leaf!"
 ],
 "do_leaf": [
  "叶子在水上漂。",
  "The leaf floats on the water."
 ],
 "find_leaf": [
  "碰一下绿叶。",
  "Touch the green leaf."
 ],
 "see_bubble": [
  "圆圆的泡泡。",
  "A bubble!"
 ],
 "do_bubble": [
  "泡泡破啦！",
  "Pop the bubble!"
 ],
 "find_bubble": [
  "点一颗泡泡吧！",
  "Can you pop a bubble?"
 ],
 "see_crab": [
  "小螃蟹。",
  "A little crab!"
 ],
 "do_crab": [
  "螃蟹横着走。",
  "The crab walks sideways."
 ],
 "find_crab": [
  "螃蟹在哪儿？",
  "Where’s the crab?"
 ],
 "see_can": [
  "小小的浇水壶。",
  "A watering can!"
 ],
 "do_can": [
  "给小花浇水吧。",
  "Water the flowers."
 ],
 "find_can": [
  "找找浇水壶。",
  "Find the watering can."
 ],
 "see_flower": [
  "一朵小花。",
  "A flower!"
 ],
 "do_flower": [
  "花开啦！",
  "The flower is open!"
 ],
 "find_flower": [
  "花在哪里呢？",
  "Where’s the flower?"
 ],
 "see_bee": [
  "一只小蜜蜂。",
  "A little bee!"
 ],
 "do_bee": [
  "蜜蜂嗡嗡叫。",
  "The bee goes buzz!"
 ],
 "find_bee": [
  "找找小蜜蜂吧。",
  "Find the bee."
 ],
 "see_sun": [
  "暖暖的太阳。",
  "The sun!"
 ],
 "do_sun": [
  "太阳出来啦。",
  "The sun is shining."
 ],
 "find_sun": [
  "太阳在哪儿？",
  "Where’s the sun?"
 ],
 "see_cloud": [
  "软软的白云。",
  "A fluffy cloud!"
 ],
 "do_cloud": [
  "下雨啦！",
  "It’s raining!"
 ],
 "find_cloud": [
  "你能找到云朵吗？",
  "Can you find the cloud?"
 ],
 "see_wind": [
  "彩色的小风车。",
  "A pinwheel!"
 ],
 "do_wind": [
  "风车转起来啦！",
  "Round and round!"
 ],
 "find_wind": [
  "让风车转起来。",
  "Spin the pinwheel."
 ],
 "see_butterfly": [
  "漂亮的蝴蝶。",
  "A butterfly!"
 ],
 "do_butterfly": [
  "蝴蝶，飞呀飞。",
  "Fly, butterfly!"
 ],
 "find_butterfly": [
  "找找蝴蝶。",
  "Find the butterfly."
 ],
 "see_apple": [
  "红红的苹果。",
  "An apple!"
 ],
 "do_apple": [
  "一个红苹果。",
  "A red apple!"
 ],
 "find_apple": [
  "找找苹果。",
  "Where’s the apple?"
 ],
 "see_banana": [
  "弯弯的香蕉。",
  "A banana!"
 ],
 "do_banana": [
  "黄色的香蕉。",
  "A yellow banana!"
 ],
 "find_banana": [
  "香蕉在哪儿呀？",
  "Find the banana."
 ],
 "see_pear": [
  "一个梨。",
  "A pear!"
 ],
 "do_pear": [
  "一个黄黄的梨。",
  "A yellow pear!"
 ],
 "find_pear": [
  "梨在哪儿呢？",
  "Where’s the pear?"
 ],
 "see_berry": [
  "小草莓。",
  "A strawberry!"
 ],
 "do_berry": [
  "红红的草莓。",
  "A red strawberry!"
 ],
 "find_berry": [
  "能找到草莓吗？",
  "Find the strawberry."
 ],
 "see_orange": [
  "一个橙子。",
  "An orange!"
 ],
 "do_orange": [
  "橙子圆圆的。",
  "The orange is round."
 ],
 "find_orange": [
  "碰一碰橙子。",
  "Touch the orange."
 ],
 "see_melon": [
  "一块西瓜。",
  "Watermelon!"
 ],
 "do_melon": [
  "来一片西瓜。",
  "A slice of watermelon."
 ],
 "find_melon": [
  "你能找到西瓜吗？",
  "Can you find the watermelon?"
 ],
 "see_carrot": [
  "一根胡萝卜。",
  "A carrot!"
 ],
 "do_carrot": [
  "橘色的胡萝卜。",
  "An orange carrot!"
 ],
 "find_carrot": [
  "找找胡萝卜。",
  "Find the carrot."
 ],
 "see_basket": [
  "小篮子。",
  "A basket!"
 ],
 "do_basket": [
  "篮子空啦。",
  "An empty basket!"
 ],
 "find_basket": [
  "篮子在哪儿？",
  "Where’s the basket?"
 ],
 "see_hat": [
  "一顶蓝帽子。",
  "A blue hat!"
 ],
 "do_hat": [
  "戴上帽子。",
  "Hat on!"
 ],
 "find_hat": [
  "蓝帽子在哪儿？",
  "Find the blue hat."
 ],
 "see_sunhat": [
  "一顶太阳帽。",
  "A sun hat!"
 ],
 "do_sunhat": [
  "黄色的太阳帽。",
  "A yellow sun hat!"
 ],
 "find_sunhat": [
  "找找黄帽子。",
  "Find the yellow hat."
 ],
 "see_bow": [
  "一个红领结。",
  "A red bow tie!"
 ],
 "do_bow": [
  "系好小领结。",
  "Put on your bow tie."
 ],
 "find_bow": [
  "摸摸红领结。",
  "Touch the red bow tie."
 ],
 "see_glasses": [
  "圆圆的眼镜。",
  "Glasses!"
 ],
 "do_glasses": [
  "戴上眼镜，看到你啦！",
  "I can see you!"
 ],
 "find_glasses": [
  "眼镜在哪里呀？",
  "Where are the glasses?"
 ],
 "see_boots": [
  "一双小雨靴。",
  "Rain boots!"
 ],
 "do_boots": [
  "小脚，踩一踩。",
  "Stomp your feet!"
 ],
 "find_boots": [
  "哪儿有雨靴？",
  "Find the boots."
 ],
 "see_sock": [
  "条纹袜子。",
  "Striped socks!"
 ],
 "do_sock": [
  "一只，两只袜子。",
  "One sock, two socks."
 ],
 "find_sock": [
  "找找袜子。",
  "Where are the socks?"
 ],
 "see_nose": [
  "圆圆的小鼻子。",
  "A nose!"
 ],
 "do_nose": [
  "摸摸鼻尖。",
  "Touch your nose."
 ],
 "find_nose": [
  "鼻子在哪儿？",
  "Where’s the nose?"
 ],
 "see_blue": [
  "蓝色的积木。",
  "A blue block!"
 ],
 "do_blue": [
  "方方的，放上去。",
  "Stack the blue block."
 ],
 "find_blue": [
  "找蓝色的方块。",
  "Find the blue block."
 ],
 "see_red": [
  "红色的积木。",
  "A red block!"
 ],
 "do_red": [
  "再放一块红积木。",
  "Stack the red block."
 ],
 "find_red": [
  "找红色的方块。",
  "Find the red block."
 ],
 "see_triangle": [
  "三角形。",
  "A triangle!"
 ],
 "do_triangle": [
  "尖尖的屋顶。",
  "A pointy roof!"
 ],
 "find_triangle": [
  "找一块三角形。",
  "Find the triangle."
 ],
 "see_star": [
  "一颗星星。",
  "A star!"
 ],
 "do_star": [
  "小星星亮晶晶。",
  "Twinkle, little star!"
 ],
 "find_star": [
  "你能找到星星吗？",
  "Can you find a star?"
 ],
 "see_circle": [
  "一个圆圈。",
  "A circle!"
 ],
 "do_circle": [
  "轮子圆圆的。",
  "A round wheel!"
 ],
 "find_circle": [
  "圆形在哪里呀？",
  "Find the circle."
 ],
 "see_bus": [
  "小巴士来啦。",
  "A bus!"
 ],
 "do_bus": [
  "巴士，嘟嘟！",
  "The bus goes beep, beep!"
 ],
 "find_bus": [
  "小巴士在哪儿？",
  "Where’s the bus?"
 ],
 "see_car": [
  "红色小汽车。",
  "A red car!"
 ],
 "do_car": [
  "小汽车开起来。",
  "The car goes vroom!"
 ],
 "find_car": [
  "找找小汽车。",
  "Find the car."
 ],
 "see_bike": [
  "自行车。",
  "A bike!"
 ],
 "do_bike": [
  "自行车铃，叮铃铃。",
  "Ring the bell!"
 ],
 "find_bike": [
  "哪辆是自行车？",
  "Where’s the bike?"
 ],
 "see_plane": [
  "小飞机。",
  "An airplane!"
 ],
 "do_plane": [
  "飞机飞得高高的。",
  "The plane flies high!"
 ],
 "find_plane": [
  "抬头找飞机。",
  "Find the airplane."
 ],
 "see_train": [
  "小火车。",
  "A train!"
 ],
 "do_train": [
  "火车，呜呜！",
  "The train goes choo choo!"
 ],
 "find_train": [
  "找找小火车。",
  "Where’s the train?"
 ],
 "see_light": [
  "红绿灯。",
  "A traffic light!"
 ],
 "do_light": [
  "红灯停，绿灯行。",
  "Red means stop. Green means go."
 ],
 "find_light": [
  "碰一下红绿灯。",
  "Touch the traffic light."
 ],
 "see_drum": [
  "一面大鼓。",
  "A big drum!"
 ],
 "do_drum": [
  "咚咚，敲大鼓！",
  "Bang the big drum!"
 ],
 "find_drum": [
  "敲一敲大鼓。",
  "Tap the big drum."
 ],
 "see_smallDrum": [
  "一面小鼓。",
  "A little drum!"
 ],
 "do_smallDrum": [
  "嗒嗒，敲小鼓。",
  "Tap, tap, tap!"
 ],
 "find_smallDrum": [
  "敲一敲小鼓。",
  "Tap the little drum."
 ],
 "see_shaker": [
  "一只小沙锤。",
  "A shaker!"
 ],
 "do_shaker": [
  "摇一摇，沙沙沙。",
  "Shake, shake, shake!"
 ],
 "find_shaker": [
  "摇一摇沙锤。",
  "Shake the shaker."
 ],
 "see_xylo": [
  "彩色的木琴。",
  "A xylophone!"
 ],
 "do_xylo": [
  "叮咚，弹木琴。",
  "Play the xylophone."
 ],
 "find_xylo": [
  "小木琴在哪里？",
  "Where’s the xylophone?"
 ],
 "see_tamb": [
  "一个铃鼓。",
  "A tambourine!"
 ],
 "do_tamb": [
  "铃鼓响起来。",
  "Shake the tambourine!"
 ],
 "find_tamb": [
  "摸摸铃鼓。",
  "Find the tambourine."
 ],
 "see_stamp": [
  "小花印章。",
  "A stamp!"
 ],
 "do_stamp": [
  "一朵红花。",
  "A red flower!"
 ],
 "find_stamp": [
  "印一朵小花。",
  "Stamp a flower."
 ],
 "see_rain": [
  "蓝蓝的小雨滴。",
  "A blue raindrop!"
 ],
 "do_rain": [
  "滴答，滴答。",
  "Drip, drop!"
 ],
 "find_rain": [
  "选一滴雨。",
  "Find the raindrop."
 ],
 "see_bug": [
  "一只小瓢虫。",
  "A ladybug!"
 ],
 "do_bug": [
  "小瓢虫，爬呀爬。",
  "Crawl, little ladybug!"
 ],
 "find_bug": [
  "找找小瓢虫。",
  "Find the ladybug."
 ],
 "see_bear": [
  "小熊。",
  "A bear!"
 ],
 "do_bear": [
  "你好呀，小熊！",
  "Hello, Bear!"
 ],
 "find_bear": [
  "小熊在哪儿？",
  "Where’s the bear?"
 ],
 "see_panda": [
  "熊猫七仔。",
  "A panda!"
 ],
 "do_panda": [
  "七仔挥挥手。",
  "Wave hello!"
 ],
 "find_panda": [
  "熊猫在哪儿呢？",
  "Where’s the panda?"
 ],
 "see_ball": [
  "一个球。",
  "A ball!"
 ],
 "do_ball": [
  "把球滚过来。",
  "Roll the ball!"
 ],
 "find_ball": [
  "你能找到球吗？",
  "Can you find the ball?"
 ],
 "see_bird": [
  "蓝色的小鸟。",
  "A blue bird!"
 ],
 "do_bird": [
  "小鸟拍翅膀。",
  "Flap your wings!"
 ],
 "find_bird": [
  "找一找小鸟。",
  "Where’s the bird?"
 ],
 "see_rabbit": [
  "一只小兔。",
  "A bunny!"
 ],
 "do_rabbit": [
  "小兔，晚安。",
  "Good night, Bunny."
 ],
 "find_rabbit": [
  "小兔在哪儿？",
  "Find the bunny."
 ],
 "see_kitten": [
  "小猫咪。",
  "A kitten!"
 ],
 "do_kitten": [
  "小猫睡着啦。",
  "The kitten is asleep."
 ],
 "find_kitten": [
  "小猫咪在哪儿？",
  "Where’s the kitten?"
 ],
 "see_blanket": [
  "小被子。",
  "A blanket!"
 ],
 "do_blanket": [
  "盖好被子，暖暖的。",
  "Snug and warm!"
 ],
 "find_blanket": [
  "找找小被子。",
  "Find the blanket."
 ],
 "see_lamp": [
  "小台灯。",
  "A lamp!"
 ],
 "do_lamp": [
  "关上小灯。",
  "Turn off the light."
 ],
 "find_lamp": [
  "碰一碰小台灯。",
  "Touch the lamp."
 ],
 "see_book": [
  "一本绘本。",
  "A book!"
 ],
 "do_book": [
  "我们一起看书吧。",
  "Let’s read a book."
 ],
 "find_book": [
  "小书在哪儿？",
  "Where’s the book?"
 ],
 "see_brush": [
  "蓝色的牙刷。",
  "A toothbrush!"
 ],
 "do_brush": [
  "刷刷小牙。",
  "Brush your teeth."
 ],
 "find_brush": [
  "找找牙刷。",
  "Find the toothbrush."
 ],
 "see_moon": [
  "弯弯的月亮。",
  "The moon!"
 ],
 "do_moon": [
  "月亮出来了。",
  "The moon is out."
 ],
 "find_moon": [
  "月亮在哪儿呢？",
  "Where’s the moon?"
 ],
 "PA": [
  "荷叶底下有谁呀？",
  "Who’s hiding under the leaf?"
 ],
 "PB": [
  "给小花浇点水吧！",
  "Let’s water the flowers!"
 ],
 "PC": [
  "今天想吃什么水果呀？",
  "What would you like to eat?"
 ],
 "PD": [
  "给七仔选一件吧！",
  "Let’s get dressed!"
 ],
 "PE": [
  "我们来搭高高的塔。",
  "Let’s build a tower!"
 ],
 "PF": [
  "小汽车，出发喽！",
  "Ready, set, go!"
 ],
 "PG": [
  "来，敲个节奏给我听。",
  "Play a beat for me!"
 ],
 "PH": [
  "想画点什么呀？",
  "Let’s make a picture!"
 ],
 "PI": [
  "看，小熊来玩啦！",
  "Bear is here to play!"
 ],
 "PJ": [
  "小兔要睡觉啦。",
  "It’s bedtime, Bunny."
 ],
 "under": [
  "藏到荷叶下面了！",
  "Under the leaf!"
 ],
 "littleseed": [
  "一颗小种子。",
  "A tiny seed!"
 ],
 "sprout": [
  "小芽冒出来啦！",
  "A little sprout!"
 ],
 "grow": [
  "长高一点啦！",
  "It’s growing!"
 ],
 "buzz": [
  "小蜜蜂飞到花上啦！",
  "The bee is on the flower!"
 ],
 "rainfall": [
  "下雨喽，滴答滴答。",
  "Here comes the rain!"
 ],
 "rainbow": [
  "看，彩虹！",
  "Look! A rainbow!"
 ],
 "fresh": [
  "再种一颗吧。",
  "Let’s plant another seed."
 ],
 "share": [
  "你也来一口吧。",
  "A bite for you!"
 ],
 "yummy": [
  "真好吃呀。",
  "Yummy!"
 ],
 "full": [
  "装满啦！",
  "It’s full!"
 ],
 "hatOff": [
  "摘下帽子。",
  "Hat off!"
 ],
 "off": [
  "拿下来啦。",
  "Off it comes!"
 ],
 "look": [
  "照照镜子吧！",
  "Look at you!"
 ],
 "eyes": [
  "两只眼睛。",
  "Two eyes!"
 ],
 "high": [
  "好高的塔呀！",
  "What a tall tower!"
 ],
 "down": [
  "哗啦，倒啦！",
  "Down it goes!"
 ],
 "redStop": [
  "红灯，停一停。",
  "Red light. Stop!"
 ],
 "greenGo": [
  "绿灯，可以走啦！",
  "Green light. Go!"
 ],
 "slow": [
  "慢一点哦。",
  "Slow down."
 ],
 "fast": [
  "开得真快呀！",
  "So fast!"
 ],
 "yourBand": [
  "轮到你来敲啦！",
  "Your turn to play!"
 ],
 "draw": [
  "用手指画一画。",
  "Draw with your finger."
 ],
 "wipe": [
  "又是一张干净的纸。",
  "A clean page!"
 ],
 "undo": [
  "拿掉刚才那个。",
  "One step back."
 ],
 "send": [
  "送给你一朵小花。",
  "A flower for you!"
 ],
 "hug": [
  "轻轻抱一下。",
  "A gentle hug."
 ],
 "lampOn": [
  "灯亮啦。",
  "The light is on!"
 ],
 "lampOff": [
  "灯关啦。",
  "The light is off."
 ],
 "story": [
  "从前，有一只小兔子。",
  "Once there was a little bunny."
 ],
 "storyTwo": [
  "小兔子看见一颗星星。",
  "Bunny saw a little star."
 ],
 "storyThree": [
  "晚安啦，小星星。",
  "Good night, little star."
 ],
 "brushNext": [
  "上面，下面，再刷一刷。",
  "Up and down!"
 ],
 "found": [
  "找到啦！",
  "You found it!"
 ],
 "doneThree": [
  "三个都找到了！",
  "You found all three!"
 ],
 "one": [
  "一。",
  "One."
 ],
 "two": [
  "二。",
  "Two."
 ],
 "three": [
  "三。",
  "Three."
 ],
 "four": [
  "四。",
  "Four."
 ],
 "five": [
  "五。",
  "Five."
 ],
 "yellowColor": [
  "黄色。",
  "Yellow!"
 ],
 "blueColor": [
  "蓝色。",
  "Blue!"
 ],
 "redColor": [
  "红色。",
  "Red!"
 ],
 "greenColor": [
  "绿色。",
  "Green!"
 ],
 "hideMore": [
  "小鸭又藏好啦。",
  "The duck is hiding again."
 ],
 "findVoice": [
  "听一听，是谁在叫？",
  "Listen. Who is it?"
 ],
 "duckHere": [
  "找到小鸭啦！",
  "There’s the duck!"
 ],
 "frogHere": [
  "找到小青蛙啦！",
  "There’s the frog!"
 ],
 "againSeed": [
  "摘朵花，放进花篮。",
  "A flower for the basket!"
 ],
 "wake": [
  "早上好，小兔！",
  "Good morning, Bunny!"
 ],
 "toward": [
  "小球滚向小熊啦。",
  "Roll it to Bear!"
 ],
 "ballPanda": [
  "把球滚给七仔吧！",
  "Roll it to Panda!"
 ],
 "playOn": [
  "一起玩吧。",
  "Let’s play!"
 ],
 "chooseColor": [
  "你想用什么颜色？",
  "Pick a color!"
 ],
 "smile": [
  "小熊笑了。",
  "Bear is smiling!"
 ],
 "againTower": [
  "再搭一座吧！",
  "Let’s build another one!"
 ],
 "blueCar": [
  "还能快一点吗？",
  "Can we go faster?"
 ],
 "loud": [
  "再响一点。",
  "A little louder!"
 ],
 "countIn": [
  "一起数一数。",
  "Let’s count together!"
 ],
 "twinkle": [
  "星星一闪一闪。",
  "Twinkle, twinkle!"
 ],
 "oneMorePage": [
  "小兔盖好被子。",
  "Bunny snuggled in."
 ],
 "clapAlong": [
  "拍一拍，拍拍手。",
  "Clap your hands!"
 ],
 "washFlower": [
  "小花喝到水啦。",
  "A drink for the flower!"
 ],
 "liftLeaf": [
  "掀开荷叶，瞧一瞧。",
  "Lift the leaf!"
 ],
 "swimDuck": [
  "带小鸭去游泳吧。",
  "Help the duck swim!"
 ],
 "findFood": [
  "挑一样好吃的吧。",
  "Pick something to eat."
 ],
 "feedPanda": [
  "分给七仔吃吧。",
  "Feed the panda."
 ],
 "moveCloud": [
  "点点白云，下雨喽。",
  "Tap the cloud for rain."
 ],
 "letItBloom": [
  "点一下太阳。",
  "Touch the sun."
 ],
 "tapBook": [
  "打开小书看看吧。",
  "Open the book."
 ],
 "readNext": [
  "小手翻一页。",
  "Turn the page!"
 ],
 "moveBlanket": [
  "帮小兔盖上被子。",
  "Tuck Bunny in!"
 ],
 "stampNow": [
  "在纸上点一点。",
  "Tap the paper."
 ],
 "allDone": [
  "我们一起做到了！",
  "We did it!"
 ],
 "hearBeat": [
  "听一听你敲的歌。",
  "Listen to your song!"
 ],
 "pushDown": [
  "我们把它推倒吧。",
  "Knock it down!"
 ],
 "blowBubbles": [
  "来吹泡泡吧！",
  "Blow some bubbles!"
 ],
 "moreHugs": [
  "我们抱一抱吧。",
  "Let’s have a hug!"
 ],
 "paintStar": [
  "印一颗星星。",
  "Stamp a star."
 ],
 "nightBunny": [
  "小兔，晚安。",
  "Good night, Bunny."
 ],
 "boatDay": [
  "清早，小鸭找到了小船。",
  "Duck found a little boat."
 ],
 "boatHop": [
  "青蛙跳上了小船。",
  "Frog hopped on the boat."
 ],
 "boatRain": [
  "滴答，滴答，下雨啦。",
  "Drip, drop. Here comes the rain!"
 ],
 "boatHome": [
  "小船载着朋友们回家了。",
  "The little boat took them home."
 ],
 "cakeBear": [
  "小熊带来一个红苹果。",
  "Bear brought a red apple."
 ],
 "cakePanda": [
  "七仔带来一根香蕉。",
  "Panda brought a banana."
 ],
 "cakeMeet": [
  "小鸟也饿啦。",
  "Little Bird was hungry, too."
 ],
 "cakeShare": [
  "大家一起吃，真香呀！",
  "They shared a yummy snack!"
 ],
 "seedBook": [
  "小小的种子醒来啦。",
  "A tiny seed woke up."
 ],
 "seedBookRain": [
  "小雨给它喝口水。",
  "The rain gave it a drink."
 ],
 "seedBookSun": [
  "暖暖的太阳抱抱它。",
  "The sun gave it a warm hug."
 ],
 "seedBookBloom": [
  "看，小花开啦！",
  "Look! A flower!"
 ],
 "readQuiet": [
  "小书合上啦。",
  "The book is closed."
 ],
 "blueCrayon": [
  "拿起蓝色画笔。",
  "Pick the blue crayon."
 ],
 "pickCard": [
  "选一张喜欢的图吧！",
  "Pick a picture!"
 ],
 "foodNext": [
  "再换一盘吧。",
  "Let’s try another snack."
 ],
 "turnLight": [
  "再碰一下信号灯。",
  "Tap the light again."
 ],
 "order_apple": [
  "我想吃苹果。",
  "An apple, please!"
 ],
 "order_banana": [
  "我想吃香蕉。",
  "A banana, please!"
 ],
 "order_pear": [
  "我想吃梨。",
  "A pear, please!"
 ],
 "order_berry": [
  "我想吃草莓。",
  "A strawberry, please!"
 ],
 "order_orange": [
  "我想吃橙子。",
  "An orange, please!"
 ],
 "order_carrot": [
  "我想吃胡萝卜。",
  "A carrot, please!"
 ],
 "order_melon": [
  "我想吃西瓜。",
  "Some watermelon, please!"
 ],
 "thankFood": [
  "真好吃，谢谢你！",
  "Yummy! Thank you!"
 ],
 "moreSnack": [
  "换你来选啦！",
  "Your turn to choose!"
 ],
 "makeHouse": [
  "我们来搭小房子吧！",
  "Let’s build a house!"
 ],
 "makeCar": [
  "来拼一辆小汽车吧。",
  "Let’s build a car!"
 ],
 "makeRocket": [
  "拼一艘小火箭吧。",
  "Let’s build a rocket!"
 ],
 "makeCastle": [
  "一起搭一座城堡吧。",
  "Let’s build a castle!"
 ],
 "houseBuilt": [
  "小房子搭好啦！",
  "A little house!"
 ],
 "carBuilt": [
  "小汽车开动啦！",
  "The car is ready!"
 ],
 "rocketBuilt": [
  "火箭升空喽！",
  "Blast off!"
 ],
 "castleBuilt": [
  "好漂亮的城堡！",
  "A beautiful castle!"
 ],
 "getOn": [
  "谁要坐巴士呀？",
  "Who wants a ride?"
 ],
 "driveDuck": [
  "送小鸭去池塘吧。",
  "Take Duck to the pond!"
 ],
 "driveRabbit": [
  "送小兔回家吧。",
  "Take Bunny home!"
 ],
 "driveBear": [
  "送小熊去野餐吧。",
  "Take Bear to the picnic!"
 ],
 "busPond": [
  "这是小池塘。",
  "Here’s the pond!"
 ],
 "busPicnic": [
  "野餐的地方在这儿。",
  "Here’s the picnic!"
 ],
 "busBed": [
  "这是小兔的家。",
  "Here’s Bunny’s home!"
 ],
 "byeDuck": [
  "小鸭到啦，再见！",
  "Bye, Duck!"
 ],
 "byeRabbit": [
  "小兔到家啦，再见！",
  "Bye, Bunny!"
 ],
 "byeBear": [
  "小熊到啦，再见！",
  "Bye, Bear!"
 ],
 "depart": [
  "坐好，出发喽！",
  "Off we go!"
 ],
 "busAgain": [
  "还有谁要坐车呀？",
  "Who’s next?"
 ],
 "colorPick": [
  "选一块积木吧！",
  "Pick a block!"
 ],
 "boardFirst": [
  "请上车！",
  "All aboard!"
 ],
 "qHome": [
  "欢迎来七仔家！",
  "Welcome to my home!"
 ],
 "qHappy": [
  "今天，我们玩什么呢？",
  "What shall we play today?"
 ],
 "qHug": [
  "来，抱一抱！",
  "Give me a hug!"
 ],
 "qInvite": [
  "一起试试吧！",
  "Let’s try it together!"
 ],
 "qNewLeaf": [
  "一片新叶子！",
  "A new leaf!"
 ],
 "qNewToy": [
  "新朋友来啦！",
  "We have a new friend!"
 ],
 "qMore": [
  "我还想再试一次！",
  "I want to try again!"
 ],
 "qMade": [
  "我自己做到了！",
  "I did it myself!"
 ],
 "qChoose": [
  "选一样喜欢的吧。",
  "Pick one you like."
 ],
 "qRight": [
  "看，这里！",
  "Look, right here!"
 ],
 "qMealSit": [
  "先坐好。",
  "Let’s sit down."
 ],
 "qMealWash": [
  "吃饭前，先洗手。",
  "Let’s wash our hands before we eat."
 ],
 "qMealBib": [
  "戴好小围兜。",
  "Put on your bib."
 ],
 "qMealBowl": [
  "一只手，扶好小碗。",
  "Hold your bowl with one hand."
 ],
 "qMealGrip": [
  "另一只手，握住小勺。",
  "Hold the spoon with your other hand."
 ],
 "qMealScoop": [
  "轻轻舀一小勺。",
  "Scoop up a little bit."
 ],
 "qMealLift": [
  "慢慢送到嘴边。",
  "Bring the spoon to your mouth."
 ],
 "qMealChew": [
  "小口吃，慢慢嚼。",
  "Small bites. Chew slowly."
 ],
 "qMealEnough": [
  "再吃一点，还是吃饱了？",
  "More, or all done?"
 ],
 "qMealFull": [
  "我吃饱啦！",
  "I’m full!"
 ],
 "qMealWipe": [
  "拿餐巾，擦擦嘴。",
  "Wipe your mouth with the napkin."
 ],
 "qMealClear": [
  "小碗放回托盘上。",
  "Put your bowl on the tray."
 ],
 "qMealDone": [
  "我会自己吃饭啦！",
  "I can feed myself!"
 ],
 "qMealRice": [
  "软软的米饭。",
  "Soft rice."
 ],
 "qMealSquash": [
  "甜甜的南瓜泥。",
  "Sweet mashed pumpkin."
 ],
 "qShoeChoose": [
  "想穿哪双拖鞋呀？",
  "Which slippers would you like?"
 ],
 "qShoeDuck": [
  "小鸭拖鞋！",
  "Duck slippers!"
 ],
 "qShoeFrog": [
  "小青蛙拖鞋！",
  "Frog slippers!"
 ],
 "qShoeSit": [
  "坐稳了，再穿鞋。",
  "Sit down to put on your slippers."
 ],
 "qShoeTurn": [
  "转一转，两只朝前。",
  "Turn it around. Both face forward."
 ],
 "qShoeToes": [
  "小脚趾，伸进去。",
  "Slide your toes in."
 ],
 "qShoeOther": [
  "换另一只小脚。",
  "Now the other foot."
 ],
 "qShoeMatch": [
  "看看，哪个图案一样？",
  "Find the matching picture."
 ],
 "qShoeCheck": [
  "动动脚，舒服吗？",
  "Wiggle your feet. Are they comfy?"
 ],
 "qShoeDone": [
  "两只拖鞋，穿好啦！",
  "Both slippers are on!"
 ],
 "qShoePair": [
  "把拖鞋放放好。",
  "Put the slippers side by side."
 ],
 "qBathStart": [
  "和大人一起洗澡啦。",
  "Bath time with a grown-up!"
 ],
 "qBathDuck": [
  "小鸭也来洗澡。",
  "Duck wants a bath too!"
 ],
 "qBathSoap": [
  "小海绵，搓出泡泡。",
  "Make bubbles with the sponge."
 ],
 "qBathLeft": [
  "洗洗这只小手。",
  "Wash this paw."
 ],
 "qBathRight": [
  "还有另一只。",
  "And the other one."
 ],
 "qBathRinse": [
  "请大人帮忙冲干净。",
  "Ask a grown-up to help you rinse."
 ],
 "qBathDry": [
  "大毛巾，擦一擦。",
  "Dry off with a big towel."
 ],
 "qBathDone": [
  "洗得香喷喷！",
  "All nice and clean!"
 ],
 "qTidyPick": [
  "找一找，玩具的家在哪里？",
  "Where do the toys go?"
 ],
 "qTidyBear": [
  "让小熊坐在垫子上。",
  "Put the bear on the cushion."
 ],
 "qTidyCar": [
  "把小车送进车库。",
  "Park the car in the garage."
 ],
 "qTidyBlock": [
  "积木放进盒子里。",
  "Put the block in the box."
 ],
 "qTidyBook": [
  "把书放到书架上。",
  "Put the book on the shelf."
 ],
 "qTidyDone": [
  "玩具都回家啦！",
  "The toys are all put away!"
 ],
 "qCookPick": [
  "想做米饭，还是南瓜泥？",
  "Shall we make rice or mashed pumpkin?"
 ],
 "qCookBowl": [
  "倒进小锅里。",
  "Pour it into the pot."
 ],
 "qCookWater": [
  "加一点水。",
  "Add a little water."
 ],
 "qCookLid": [
  "盖上盖子，交给大人。",
  "Put the lid on. A grown-up will cook."
 ],
 "qCookTime": [
  "等一等，放凉一点。",
  "Let’s let it cool."
 ],
 "qCookServe": [
  "盛一小碗。",
  "Fill the little bowl."
 ],
 "qCookMash": [
  "压一压，压成泥。",
  "Mash it up."
 ],
 "qCookDone": [
  "开饭啦！",
  "Time to eat!"
 ],
 "qHandsTap": [
  "打开水龙头。",
  "Turn on the tap."
 ],
 "qHandsWet": [
  "小手打打湿。",
  "Wet your hands."
 ],
 "qHandsSoap": [
  "抹一抹香皂。",
  "Rub on some soap."
 ],
 "qHandsRub": [
  "手心手背，搓一搓。",
  "Rub your palms and the backs of your hands."
 ],
 "qHandsFingers": [
  "手指中间也搓搓。",
  "Rub between your fingers too."
 ],
 "qHandsRinse": [
  "冲掉泡泡。",
  "Rinse off the bubbles."
 ],
 "qHandsStop": [
  "关好水龙头。",
  "Turn off the tap."
 ],
 "qHandsDry": [
  "拿毛巾擦干。",
  "Dry your hands with the towel."
 ],
 "qHandsDone": [
  "我的小手真干净！",
  "My hands are clean!"
 ],
 "qDrinkSit": [
  "坐下来，喝水啦。",
  "Sit down for a drink."
 ],
 "qDrinkGrip": [
  "双手拿好小杯子。",
  "Hold your cup with both hands."
 ],
 "qDrinkSip": [
  "喝一小口。",
  "Take a little sip."
 ],
 "qDrinkDown": [
  "慢慢放下杯子。",
  "Set the cup down gently."
 ],
 "qDrinkDone": [
  "我会自己喝水啦！",
  "I can drink from a cup!"
 ],
 "qPlantSeed": [
  "想种什么花呀？",
  "Which flower should we grow?"
 ],
 "qPlantDaisy": [
  "一朵小雏菊。",
  "A little daisy."
 ],
 "qPlantSunny": [
  "金黄的向日葵！",
  "A yellow sunflower!"
 ],
 "qPlantRed": [
  "红红的郁金香。",
  "A red tulip."
 ],
 "qPlantDig": [
  "挖个小坑。",
  "Let’s dig a little hole."
 ],
 "qPlantDrop": [
  "放进一颗种子。",
  "Drop in a seed."
 ],
 "qPlantCover": [
  "盖上松松的土。",
  "Cover it with soil."
 ],
 "qPlantWater": [
  "给它浇点水。",
  "Give it some water."
 ],
 "qPlantWait": [
  "浇好啦，等它长大吧。",
  "Now let’s watch it grow."
 ],
 "qPlantHi": [
  "看，发芽啦！",
  "Look, a little sprout!"
 ],
 "qPlantBud": [
  "小花苞长出来啦！",
  "I see a little bud!"
 ],
 "qPlantBloom": [
  "看，花开了！",
  "Our flower has bloomed!"
 ],
 "qPlantKeep": [
  "把花放上窗台。",
  "Put the flower by the window."
 ],
 "qPlantButterfly": [
  "小蝴蝶，来闻闻花香。",
  "Butterfly, come smell the flower."
 ],
 "qPlantBee": [
  "蜜蜂来采蜜啦！",
  "A bee is here for nectar."
 ],
 "qRoomPick": [
  "一起布置小屋吧！",
  "Let’s decorate our room."
 ],
 "qRoomPicture": [
  "挂一幅画。",
  "Hang up a picture."
 ],
 "qRoomRug": [
  "铺一块地毯。",
  "Put down a rug."
 ],
 "qRoomChime": [
  "挂上小挂饰。",
  "Hang up a decoration."
 ],
 "qRoomPal": [
  "选个朋友一起玩。",
  "Pick a friend to play with."
 ],
 "qRoomDone": [
  "真喜欢我们的家！",
  "I love our home!"
 ],
 "qPalPig": [
  "粉粉的小猪。",
  "A pink piglet."
 ],
 "qPalFox": [
  "小狐狸，摇尾巴。",
  "The fox wags its tail."
 ],
 "qPalLion": [
  "小狮子，吼一声！",
  "The lion roars!"
 ],
 "qPalElephant": [
  "小象，长鼻子。",
  "An elephant with a long trunk."
 ],
 "qPalPuppy": [
  "小狗汪汪叫。",
  "The puppy barks."
 ],
 "qPalGiraffe": [
  "长颈鹿，个子高。",
  "The giraffe is tall."
 ],
 "qPalPenguin": [
  "小企鹅，摇摇摆摆。",
  "The penguin waddles."
 ],
 "qPalDino": [
  "小恐龙，跺跺脚。",
  "The dinosaur stomps."
 ],
 "qPalLamb": [
  "小羊，咩咩叫。",
  "The lamb says baa!"
 ],
 "qPalBear": [
  "抱抱小熊。",
  "Hug the teddy bear."
 ],
 "qMealToTable": [
  "香喷喷的饭，端上桌。",
  "Here comes your food."
 ],
 "qMealWant": [
  "还想再吃一口。",
  "One more bite, please."
 ],
 "qMealStart": [
  "小手洗好啦，坐好吃饭。",
  "Clean hands. Sit down to eat."
 ],
 "qShoePull": [
  "小脚跟，放放好。",
  "Set your heel down."
 ],
 "qShoeWear": [
  "穿上拖鞋，慢慢走。",
  "Slippers on. Walk slowly."
 ],
 "qPlantSun": [
  "晒晒太阳。",
  "A little sunshine!"
 ],
 "qPlantAgain": [
  "再种一盆吧！",
  "Let’s plant another one."
 ],
 "qPlantSleep": [
  "晚安，小种子。",
  "Good night, little seed."
 ],
 "qPlantVisit": [
  "谁来看小花啦？",
  "Who came to see the flower?"
 ],
 "qHomeDraw": [
  "把你的画挂起来吧！",
  "Let’s hang up your drawing!"
 ],
 "qFree": [
  "这次，自己试试看。",
  "Try it on your own."
 ],
 "qHelp": [
  "跟我一起做。",
  "Do it with me."
 ],
 "qSticker": [
  "收好小叶子。",
  "Keep the little leaf."
 ],
 "qWordSpoon": [
  "这是一把小勺。",
  "A little spoon."
 ],
 "qWordCup": [
  "我的小杯子。",
  "My cup."
 ],
 "qWordBib": [
  "小围兜。",
  "A bib."
 ],
 "qWordSlipper": [
  "一双拖鞋。",
  "A pair of slippers."
 ],
 "qWordFeet": [
  "两只小脚。",
  "Two little feet."
 ],
 "qWordNapkin": [
  "小餐巾。",
  "A napkin."
 ],
 "qWordSponge": [
  "软软的海绵。",
  "A soft sponge."
 ],
 "qWordSeed": [
  "一颗种子。",
  "A seed."
 ],
 "qWish1": [
  "我想自己舀一勺！",
  "I want to use my spoon!"
 ],
 "qWish2": [
  "一起穿拖鞋吧！",
  "Let’s put on our slippers!"
 ],
 "qWish3": [
  "我想和小鸭洗个泡泡澡。",
  "I’d like a bubble bath with Duck."
 ],
 "qWish4": [
  "我们一起收玩具吧。",
  "Let’s put our toys away."
 ],
 "qWish5": [
  "一起做饭吧！",
  "Let’s make lunch together!"
 ],
 "qWish6": [
  "洗洗小手吧。",
  "Let’s wash our hands."
 ],
 "qWish7": [
  "我想喝点水。",
  "I’d like some water."
 ],
 "qWish8": [
  "一起去看看花吧。",
  "Let’s check on our plant!"
 ],
 "qWishAll": [
  "今天想玩什么，自己选吧。",
  "You can choose what to play."
 ],
 "qHappyAgain": [
  "又见到你啦！",
  "It’s good to see you again!"
 ],
 "qStoryLeaf": [
  "这是我们一起收集的叶子。",
  "We collected these leaves together."
 ],
 "qStoryFlower": [
  "我们一起长大啦。",
  "We’re growing together."
 ],
 "qDoneRice": [
  "我会用小勺了！",
  "I can use my spoon!"
 ],
 "qStoryPractice": [
  "看，我们一起学了这么多！",
  "Look what we’ve learned together!"
 ],
 "qStorySprout": [
  "这是我们的第一片叶子。",
  "Our first leaf!"
 ],
 "qWordFeetFind": [
  "你的小脚在哪里？",
  "Where are your feet?"
 ],
 "qFinger": [
  "你也来试试吧。",
  "Now it’s your turn!"
 ],
 "qDayNew": [
  "小花长大了一点！",
  "Our plant has grown!"
 ],
 "qPlantCheer": [
  "种子住进了花盆。",
  "The seed is in the pot."
 ],
 "qShoeReady": [
  "两只脚，摆摆好。",
  "Put your feet side by side."
 ],
 "qWordChair": [
  "小椅子。",
  "A little chair."
 ],
 "qWordPot": [
  "小红锅。",
  "A little red pot."
 ],
 "qWordRice": [
  "白米饭。",
  "White rice."
 ],
 "qWordPumpkin": [
  "这是南瓜。",
  "It’s a pumpkin."
 ],
 "qWordTowel": [
  "小毛巾。",
  "A towel."
 ],
 "qWordSlosh": [
  "用水冲一冲。",
  "Rinse with water."
 ],
 "qWordBox": [
  "玩具箱。",
  "A toy box."
 ],
 "qWordBook": [
  "一本小书。",
  "A little book."
 ],
 "qWordSink": [
  "水龙头。",
  "A faucet."
 ],
 "sayReady": [
  "小汽车，出发喽！",
  "Ready, set…"
 ],
 "sayGo": [
  "出发啦！",
  "Go!"
 ],
 "sayPop": [
  "泡泡破啦！",
  "Pop!"
 ],
 "sayMore": [
  "还想再吃一口。",
  "More!"
 ],
 "sayDone": [
  "我吃饱啦！",
  "All done!"
 ],
 "sayApple": [
  "苹果。",
  "Apple!"
 ],
 "sayBanana": [
  "香蕉。",
  "Banana!"
 ],
 "sayPear": [
  "一个梨。",
  "Pear!"
 ],
 "sayOrange": [
  "一个橙子。",
  "Orange!"
 ],
 "sayBerry": [
  "小草莓。",
  "Strawberry!"
 ],
 "sayDuck": [
  "小鸭。",
  "Duck!"
 ],
 "sayFrog": [
  "小青蛙。",
  "Frog!"
 ]
};
const VOICES = {
 "A1ask": [
  "zh2-27909c0950d5",
  "en2-b30fdacc0a27"
 ],
 "A1ok": [
  "zh2-1cf928e949fb",
  "en2-81d17afd987e"
 ],
 "A2ask": [
  "zh2-3fe064daa15f",
  "en2-a4fafd349aa4"
 ],
 "A2ok": [
  "zh2-b7a9d3232593",
  "en2-590c373718eb"
 ],
 "A3ask": [
  "zh2-a45d0af9c2e1",
  "en2-09c58f74bdf6"
 ],
 "A3ok": [
  "zh2-bd2b1acac516",
  "en2-62326a492f24"
 ],
 "A4ask": [
  "zh2-95bdebfef883",
  "en2-1536d54e9421"
 ],
 "A4ok": [
  "zh2-3ebd33f6d450",
  "en2-1897fe64a060"
 ],
 "B1ask": [
  "zh2-bb7dd1b56e6d",
  "en2-64857d49de88"
 ],
 "B1ok": [
  "zh2-cba190ccaac2",
  "en2-5868445a007a"
 ],
 "B2ask": [
  "zh2-780dee5c37ce",
  "en2-4d7282e8e3b0"
 ],
 "B2ok": [
  "zh2-4ae9fad9adb7",
  "en2-13b18a010aa6"
 ],
 "B3ask": [
  "zh2-82da6c30e3b6",
  "en2-2e64aa1b642f"
 ],
 "B3ok": [
  "zh2-d2e0f124d1c0",
  "en2-2dbffa1587e0"
 ],
 "B4ask": [
  "zh2-45599e9aa5b4",
  "en2-c93a0fb74db4"
 ],
 "B4ok": [
  "zh2-50b54b410ea2",
  "en2-0be0a548ffb5"
 ],
 "C1ask": [
  "zh2-0c91ec29c59b",
  "en2-b7d026382d8b"
 ],
 "C1ok": [
  "zh2-8218ab2ec6f3",
  "en2-b21a83e49830"
 ],
 "C2ask": [
  "zh2-c5fa17420a49",
  "en2-2445e1265621"
 ],
 "C2ok": [
  "zh2-49c644e24755",
  "en2-39195527b90f"
 ],
 "C3ask": [
  "zh2-68dd366def09",
  "en2-d780bf8435ea"
 ],
 "C3ok": [
  "zh2-2918ff553794",
  "en2-91d4431296e2"
 ],
 "C4ask": [
  "zh2-3227043787af",
  "en2-5a7b2d8c81ce"
 ],
 "C4ok": [
  "zh2-77a31eeb3bb0",
  "en2-63e386f54c1d"
 ],
 "D1ask": [
  "zh2-91fda5746bc4",
  "en2-b836a2e5de1a"
 ],
 "D1ok": [
  "zh2-a26f14a0c360",
  "en2-cb44ec3f88c5"
 ],
 "D2ask": [
  "zh2-fe76a1e7d8f5",
  "en2-11705df5786f"
 ],
 "D2ok": [
  "zh2-f235e548e14b",
  "en2-1239264b02db"
 ],
 "D3ask": [
  "zh2-cc3e18cef609",
  "en2-645a8aac7b9a"
 ],
 "D3ok": [
  "zh2-de0e5265cd7e",
  "en2-abee6d0b609e"
 ],
 "D4ask": [
  "zh2-503e7eb61bbe",
  "en2-e0536f43afa3"
 ],
 "D4ok": [
  "zh2-a4b658fbb396",
  "en2-2f3b9c36d250"
 ],
 "E1ask": [
  "zh2-06b289ae5488",
  "en2-577bb1b65929"
 ],
 "E1ok": [
  "zh2-def2f8d1d8bd",
  "en2-6428e085e004"
 ],
 "E2ask": [
  "zh2-9f78d2375f63",
  "en2-67542e9b47f5"
 ],
 "E2ok": [
  "zh2-ebbae6ce7624",
  "en2-24a7c6ef9620"
 ],
 "E3ask": [
  "zh2-e9ea5e193ebe",
  "en2-577afc539568"
 ],
 "E3ok": [
  "zh2-30237c875375",
  "en2-c809cfe854e9"
 ],
 "E4ask": [
  "zh2-03307fee8f00",
  "en2-064cb3049e65"
 ],
 "E4ok": [
  "zh2-861b8c8be318",
  "en2-03b938e91b5c"
 ],
 "F1ask": [
  "zh2-20a705743651",
  "en2-e2a098346d3b"
 ],
 "F1ok": [
  "zh2-c3865fc2d7a1",
  "en2-a5152fcc8679"
 ],
 "F2ask": [
  "zh2-541a264a92e8",
  "en2-a1e83c80f5c3"
 ],
 "F2ok": [
  "zh2-1d04e7d1d3f2",
  "en2-abeea2ab16ed"
 ],
 "F3ask": [
  "zh2-d1b6a44ca7ca",
  "en2-6fe5a7449fb1"
 ],
 "F3ok": [
  "zh2-a1d4b77ef4c1",
  "en2-4f1039508a39"
 ],
 "F4ask": [
  "zh2-af23e727f9f0",
  "en2-c19f42cfefcd"
 ],
 "F4ok": [
  "zh2-3767a5b0d0e8",
  "en2-2598aab9936c"
 ],
 "G1ask": [
  "zh2-6bd92ea23928",
  "en2-fe70904db1f0"
 ],
 "G1ok": [
  "zh2-7332a62f5d14",
  "en2-b70c4c96c21e"
 ],
 "G2ask": [
  "zh2-ba928c9ba6fd",
  "en2-535a165cf2cf"
 ],
 "G2ok": [
  "zh2-99e4f3d0d25e",
  "en2-6bb4a43d5283"
 ],
 "G3ask": [
  "zh2-029ef9779b3a",
  "en2-b2edbfdc5cb6"
 ],
 "G3ok": [
  "zh2-61b2afa0d476",
  "en2-41c3de0ddeba"
 ],
 "G4ask": [
  "zh2-051579297612",
  "en2-df1eacc4ca6a"
 ],
 "G4ok": [
  "zh2-7fd8f71de4d8",
  "en2-9791b3ae33c3"
 ],
 "H1ask": [
  "zh2-4a7220b5adca",
  "en2-38f72704e040"
 ],
 "H1ok": [
  "zh2-4938f6a41b60",
  "en2-c3591d7672b7"
 ],
 "H2ask": [
  "zh2-052bdb364dfc",
  "en2-97f2ac3ed2aa"
 ],
 "H2ok": [
  "zh2-c9dbca32a68e",
  "en2-6362cf091321"
 ],
 "H3ask": [
  "zh2-d1220cac78c3",
  "en2-9103ad293bfb"
 ],
 "H3ok": [
  "zh2-80c1334e5360",
  "en2-a5b2935c295a"
 ],
 "H4ask": [
  "zh2-487c9615f3b0",
  "en2-27e507546461"
 ],
 "H4ok": [
  "zh2-98a564faeca1",
  "en2-a6f3d78dea60"
 ],
 "I1ask": [
  "zh2-0d060f8a7198",
  "en2-42604828d003"
 ],
 "I1ok": [
  "zh2-d70f8294a29d",
  "en2-f4503981051d"
 ],
 "I2ask": [
  "zh2-b1f8bb21c09a",
  "en2-20019a4da385"
 ],
 "I2ok": [
  "zh2-2940d18928d9",
  "en2-5e36f18859f9"
 ],
 "I3ask": [
  "zh2-9cb690852e4b",
  "en2-ad015c48d3f0"
 ],
 "I3ok": [
  "zh2-dc3ec6be412c",
  "en2-64149108581c"
 ],
 "I4ask": [
  "zh2-9332a67beb9f",
  "en2-1d0805332f9c"
 ],
 "I4ok": [
  "zh2-8305d9410edc",
  "en2-1aa7b1c1d5fb"
 ],
 "J1ask": [
  "zh2-adec14af8a29",
  "en2-0b936e659780"
 ],
 "J1ok": [
  "zh2-94fec1ea6acd",
  "en2-7653ec5f2960"
 ],
 "J2ask": [
  "zh2-425074b387c4",
  "en2-01e4ddf59b00"
 ],
 "J2ok": [
  "zh2-0e821aa501b1",
  "en2-a25cd0899392"
 ],
 "J3ask": [
  "zh2-b8d223eebb97",
  "en2-7efccad58b5f"
 ],
 "J3ok": [
  "zh2-b1ab4219672a",
  "en2-464f761a0581"
 ],
 "J4ask": [
  "zh2-0848f0660889",
  "en2-f27717f08a91"
 ],
 "J4ok": [
  "zh2-3b66df57781d",
  "en2-57a4b96d308a"
 ],
 "hello": [
  "zh2-52037e459e84",
  "en2-a27f15b5e38e"
 ],
 "pick": [
  "zh2-ddd25368b6fd",
  "en2-f827e5437e0f"
 ],
 "bye": [
  "zh2-404dc0f5f664",
  "en2-57ab71dcb799"
 ],
 "soon": [
  "zh2-aa1f01b2ff33",
  "en2-d0135be04f4d"
 ],
 "duckWater": [
  "zh2-a45d0af9c2e1",
  "en2-09c58f74bdf6"
 ],
 "apple": [
  "zh2-4edbdbac0f7d",
  "en2-b21a83e49830"
 ],
 "banana": [
  "zh2-dd08ca1d26f5",
  "en2-39195527b90f"
 ],
 "leaf": [
  "zh2-7a83f273468e",
  "en2-13b18a010aa6"
 ],
 "frog": [
  "zh2-e9d99fafce6a",
  "en2-1e604e1cde72"
 ],
 "bowl": [
  "zh2-77b61179b2d3",
  "en2-d3bc64bf5d6b"
 ],
 "hat": [
  "zh2-d6b5b945fcde",
  "en2-129ea1ff1272"
 ],
 "outside": [
  "zh2-3ae370cc5b33",
  "en2-764d9118d81b"
 ],
 "open": [
  "zh2-7f55718b4358",
  "en2-62c1e8f8256d"
 ],
 "close": [
  "zh2-a7904c04ddc4",
  "en2-5533f1ec0a01"
 ],
 "clap": [
  "zh2-91f4ebe3cad4",
  "en2-535a165cf2cf"
 ],
 "peel": [
  "zh2-95fc214b009e",
  "en2-9c05092ad0a2"
 ],
 "time": [
  "zh2-db74bc4c3778",
  "en2-3e3c13a84eeb"
 ],
 "night": [
  "zh2-f478952212c8",
  "en2-8d57d78c416c"
 ],
 "leafTwo": [
  "zh2-49731676aa36",
  "en2-4f1b086fb38b"
 ],
 "small": [
  "zh2-fe3339218d2e",
  "en2-589a2d98cdb9"
 ],
 "square": [
  "zh2-47a25d5ddac6",
  "en2-9091eb21182b"
 ],
 "dots": [
  "zh2-84bfe7f31c53",
  "en2-e8032f6c2aea"
 ],
 "friend": [
  "zh2-80796c820046",
  "en2-14fd159e1964"
 ],
 "bear": [
  "zh2-cc41ab1f60f3",
  "en2-64149108581c"
 ],
 "more": [
  "zh2-1a57c5c9a541",
  "en2-94eab8e666c7"
 ],
 "go": [
  "zh2-e614f61077ba",
  "en2-239f9e002b92"
 ],
 "stop": [
  "zh2-a61d6ad4082d",
  "en2-6f446c681121"
 ],
 "car": [
  "zh2-619dd3e49082",
  "en2-6449db2f0522"
 ],
 "hands": [
  "zh2-81cb053a9e29",
  "en2-900a0d0539e0"
 ],
 "other": [
  "zh2-a9292329600b",
  "en2-8e28a0291018"
 ],
 "seed": [
  "zh2-d9e353dfe2d8",
  "en2-45bf2c28890b"
 ],
 "together": [
  "zh2-f4e6a1e73a12",
  "en2-f2afeb7518e7"
 ],
 "ball": [
  "zh2-a6b463e3c681",
  "en2-8816c24734d9"
 ],
 "sleep": [
  "zh2-018b9b6bef54",
  "en2-bbc899f2b8d7"
 ],
 "hear": [
  "zh2-eb1d6c0b830a",
  "en2-2291c6d738b7"
 ],
 "there": [
  "zh2-8301a8c205ec",
  "en2-80b1b5d7db56"
 ],
 "again": [
  "zh2-a780a107a43a",
  "en2-ed4da0425419"
 ],
 "turn": [
  "zh2-91f4ebe3cad4",
  "en2-535a165cf2cf"
 ],
 "handsDry": [
  "zh2-dd1635188870",
  "en2-616d447ca6bf"
 ],
 "bus": [
  "zh2-f23126e5c5ed",
  "en2-c79290c34a67"
 ],
 "switch": [
  "zh2-50c7080a3b7c",
  "en2-d009db18c66f"
 ],
 "back": [
  "zh2-a430baf97054",
  "en2-22128bf4e7cb"
 ],
 "on": [
  "zh2-7a0069c2d7c5",
  "en2-df1eacc4ca6a"
 ],
 "fish": [
  "zh2-094a149149ea",
  "en2-b41122819399"
 ],
 "tapFlower": [
  "zh2-00805c00b087",
  "en2-ebea0529a276"
 ],
 "tapBall": [
  "zh2-0af7a1a724bc",
  "en2-8c19487316ed"
 ],
 "shut": [
  "zh2-22efe6e0bff2",
  "en2-412f6eee8cd3"
 ],
 "palm": [
  "zh2-9dac1c595db9",
  "en2-3fe95b0b5058"
 ],
 "waitHere": [
  "zh2-c45312eb5c6f",
  "en2-14fd159e1964"
 ],
 "helloAgain": [
  "zh2-43af1f2fb943",
  "en2-80b1b5d7db56"
 ],
 "next": [
  "zh2-4f29fd43d1e3",
  "en2-fadb5a9d78a3"
 ],
 "aDuck": [
  "zh2-4126bfeb03a7",
  "en2-81d17afd987e"
 ],
 "rollBack": [
  "zh2-3ed8f6e0de56",
  "en2-68a8107f5283"
 ],
 "soap": [
  "zh2-fea91f2a0c73",
  "en2-18ece97b654e"
 ],
 "chooseApple": [
  "zh2-721ffa18ce94",
  "en2-2254dd28fba9"
 ],
 "see_duck": [
  "zh2-562981979eb8",
  "en2-9025e89bb3d3"
 ],
 "do_duck": [
  "zh2-d90010116f24",
  "en2-48c189ff7ddb"
 ],
 "find_duck": [
  "zh2-bcae3b115824",
  "en2-564c1b2607ed"
 ],
 "see_frog": [
  "zh2-42a1ac3b8cb9",
  "en2-0ea14c9918b8"
 ],
 "do_frog": [
  "zh2-fdebdb25b8db",
  "en2-a3c4c4cec88a"
 ],
 "find_frog": [
  "zh2-0241b330ddd5",
  "en2-cf499e3088c4"
 ],
 "see_fish": [
  "zh2-074ba8ff5aa2",
  "en2-7232a3d1b709"
 ],
 "do_fish": [
  "zh2-c99c0ec0f530",
  "en2-fb0595f85767"
 ],
 "find_fish": [
  "zh2-10299cd604a2",
  "en2-a216de44835c"
 ],
 "see_turtle": [
  "zh2-9f53b48953df",
  "en2-cadc641816dd"
 ],
 "do_turtle": [
  "zh2-d1ea6d712de9",
  "en2-ba5a4820fb45"
 ],
 "find_turtle": [
  "zh2-25032460fc82",
  "en2-55f9a06f706b"
 ],
 "see_boat": [
  "zh2-899e7a69ce2e",
  "en2-b6a9210a3310"
 ],
 "do_boat": [
  "zh2-93dab71cf7dc",
  "en2-bb4d33c9dd5e"
 ],
 "find_boat": [
  "zh2-74604d69a54e",
  "en2-a4308773c3ae"
 ],
 "see_leaf": [
  "zh2-7a83f273468e",
  "en2-f33f83636bfb"
 ],
 "do_leaf": [
  "zh2-8ca71de9d89e",
  "en2-7014dca3709a"
 ],
 "find_leaf": [
  "zh2-66cbd94b8778",
  "en2-1feb552c7f8f"
 ],
 "see_bubble": [
  "zh2-58800505775d",
  "en2-1897fe64a060"
 ],
 "do_bubble": [
  "zh2-efbc27892d2b",
  "en2-1536d54e9421"
 ],
 "find_bubble": [
  "zh2-2f298fef372c",
  "en2-8de380240c41"
 ],
 "see_crab": [
  "zh2-1b86e10f528d",
  "en2-a20ebbc3be36"
 ],
 "do_crab": [
  "zh2-5a3f4da8294d",
  "en2-ecd3a9c726dc"
 ],
 "find_crab": [
  "zh2-5fb0a6b79b69",
  "en2-b4be1ecf541e"
 ],
 "see_can": [
  "zh2-9ec0c4abfe81",
  "en2-2ade52c39756"
 ],
 "do_can": [
  "zh2-4b87bccb5af3",
  "en2-01d28c2b7313"
 ],
 "find_can": [
  "zh2-8290af2f5646",
  "en2-c2ff4dc2753c"
 ],
 "see_flower": [
  "zh2-3420d882114c",
  "en2-0be0a548ffb5"
 ],
 "do_flower": [
  "zh2-19d2733faca2",
  "en2-c9d1a58b4b9f"
 ],
 "find_flower": [
  "zh2-94bd4b166531",
  "en2-069045ad8dbe"
 ],
 "see_bee": [
  "zh2-98f03390f8c2",
  "en2-a0ddfcc8d5f2"
 ],
 "do_bee": [
  "zh2-c43153940c9c",
  "en2-667b4bfa539f"
 ],
 "find_bee": [
  "zh2-82442355a66b",
  "en2-3df9e6bffbc3"
 ],
 "see_sun": [
  "zh2-ae4dd2b82b89",
  "en2-e5584c6c2118"
 ],
 "do_sun": [
  "zh2-f2cad89ae464",
  "en2-6205bf7bf9a4"
 ],
 "find_sun": [
  "zh2-5ba5a44784c4",
  "en2-3c802fad1417"
 ],
 "see_cloud": [
  "zh2-1f7bcdc3d15d",
  "en2-ddbde430e0f3"
 ],
 "do_cloud": [
  "zh2-e932cc536878",
  "en2-cbb247e9d256"
 ],
 "find_cloud": [
  "zh2-871e1fd0f7ef",
  "en2-35ff690b9a8f"
 ],
 "see_wind": [
  "zh2-e5843539fbda",
  "en2-7f8ff9e5ec21"
 ],
 "do_wind": [
  "zh2-d2e0f124d1c0",
  "en2-666a7ec124d9"
 ],
 "find_wind": [
  "zh2-d3910cc6aea9",
  "en2-2e64aa1b642f"
 ],
 "see_butterfly": [
  "zh2-ff91ea7f3c42",
  "en2-f79c5e1d5363"
 ],
 "do_butterfly": [
  "zh2-20d02e167554",
  "en2-d152c68feb2e"
 ],
 "find_butterfly": [
  "zh2-d1c0307824f1",
  "en2-5add320e9389"
 ],
 "see_apple": [
  "zh2-407d5b62968f",
  "en2-b21a83e49830"
 ],
 "do_apple": [
  "zh2-46b4d6e73667",
  "en2-e2de1e118e26"
 ],
 "find_apple": [
  "zh2-ff165608a88c",
  "en2-705fc64c76fa"
 ],
 "see_banana": [
  "zh2-58f5effec0d6",
  "en2-39195527b90f"
 ],
 "do_banana": [
  "zh2-8028da643ec2",
  "en2-15d009671617"
 ],
 "find_banana": [
  "zh2-3c7e3b11914c",
  "en2-2821180996a3"
 ],
 "see_pear": [
  "zh2-711ea472be51",
  "en2-2576aa1e310b"
 ],
 "do_pear": [
  "zh2-11f89bfae42b",
  "en2-97179baf3cb3"
 ],
 "find_pear": [
  "zh2-d12a19de99a3",
  "en2-df0f6019dc1d"
 ],
 "see_berry": [
  "zh2-e7c289f5195c",
  "en2-01c7504373ab"
 ],
 "do_berry": [
  "zh2-a680431f3756",
  "en2-3bccd4bb064f"
 ],
 "find_berry": [
  "zh2-2640f562210a",
  "en2-20d7075b7cf4"
 ],
 "see_orange": [
  "zh2-d179c4e7a0fa",
  "en2-ec1956401384"
 ],
 "do_orange": [
  "zh2-be8b0c93be05",
  "en2-360acd54744f"
 ],
 "find_orange": [
  "zh2-2de499cf9d3e",
  "en2-84f77f24b3a5"
 ],
 "see_melon": [
  "zh2-85912a702d59",
  "en2-06471cd57987"
 ],
 "do_melon": [
  "zh2-5c75701af80c",
  "en2-ff159249f6b4"
 ],
 "find_melon": [
  "zh2-b7f95cda8d5e",
  "en2-117bfed4277d"
 ],
 "see_carrot": [
  "zh2-34073adde401",
  "en2-6043963e01bc"
 ],
 "do_carrot": [
  "zh2-81ae8314f142",
  "en2-4f8cc52872ab"
 ],
 "find_carrot": [
  "zh2-091860770b9b",
  "en2-496cd23cf934"
 ],
 "see_basket": [
  "zh2-61a38151f529",
  "en2-3e828fd2c678"
 ],
 "do_basket": [
  "zh2-2a64ae8ceb5a",
  "en2-db81ac6f63b7"
 ],
 "find_basket": [
  "zh2-11a2fae8ee0f",
  "en2-086502581f1d"
 ],
 "see_hat": [
  "zh2-46856710c7d7",
  "en2-17aeda269abe"
 ],
 "do_hat": [
  "zh2-773a2384a701",
  "en2-cb44ec3f88c5"
 ],
 "find_hat": [
  "zh2-a3df1aa3856b",
  "en2-32bd4d6e86b2"
 ],
 "see_sunhat": [
  "zh2-9667d3121ebe",
  "en2-eb51583279c8"
 ],
 "do_sunhat": [
  "zh2-4a00d844e144",
  "en2-2b6ba57779ed"
 ],
 "find_sunhat": [
  "zh2-358138777245",
  "en2-e7d77f4ff373"
 ],
 "see_bow": [
  "zh2-db46291489c4",
  "en2-ac48eb36564d"
 ],
 "do_bow": [
  "zh2-fd748dc7c037",
  "en2-bf36df760d22"
 ],
 "find_bow": [
  "zh2-675a25dfcf7a",
  "en2-d1c4c20d800c"
 ],
 "see_glasses": [
  "zh2-311c97393b2f",
  "en2-c1c01975b6fe"
 ],
 "do_glasses": [
  "zh2-28e9821149e5",
  "en2-5cacc58542d5"
 ],
 "find_glasses": [
  "zh2-28c6e35ea1aa",
  "en2-469cb1efbf85"
 ],
 "see_boots": [
  "zh2-a2918491ae03",
  "en2-1c2cf1340f39"
 ],
 "do_boots": [
  "zh2-fa0f436effc6",
  "en2-4a07020c1e86"
 ],
 "find_boots": [
  "zh2-4a24281f2b06",
  "en2-e0e2857a9299"
 ],
 "see_sock": [
  "zh2-212d6ec5fa55",
  "en2-664d42ebb809"
 ],
 "do_sock": [
  "zh2-5c2715cd0ed9",
  "en2-00c364d669ab"
 ],
 "find_sock": [
  "zh2-98e3c63a6c48",
  "en2-4599d846c7f8"
 ],
 "see_nose": [
  "zh2-8ad64fe68a4a",
  "en2-a5c1236cd83b"
 ],
 "do_nose": [
  "zh2-20e448e8d612",
  "en2-6acd8dcc1f03"
 ],
 "find_nose": [
  "zh2-fd26eaef46ba",
  "en2-a748af7509e1"
 ],
 "see_blue": [
  "zh2-7b3f4a6c62c5",
  "en2-3e23c3bf9df0"
 ],
 "do_blue": [
  "zh2-0104253ee137",
  "en2-17321a1c501c"
 ],
 "find_blue": [
  "zh2-1fab1af2570d",
  "en2-28a54fb1ceb3"
 ],
 "see_red": [
  "zh2-542ff497834b",
  "en2-1a33a6401748"
 ],
 "do_red": [
  "zh2-bef73a6482a7",
  "en2-5f81cdea4c02"
 ],
 "find_red": [
  "zh2-20cf1decb256",
  "en2-51db7516e5e8"
 ],
 "see_triangle": [
  "zh2-c01b65fe90e3",
  "en2-299bdf75e34f"
 ],
 "do_triangle": [
  "zh2-8165a0374d13",
  "en2-1c75eafd5e03"
 ],
 "find_triangle": [
  "zh2-f15cce3238a5",
  "en2-42b178ee7df5"
 ],
 "see_star": [
  "zh2-1bf47684ae5d",
  "en2-3a012acb5c0a"
 ],
 "do_star": [
  "zh2-3168ffde5115",
  "en2-ba39249b6ff9"
 ],
 "find_star": [
  "zh2-e4e7856b20a0",
  "en2-50ca29601884"
 ],
 "see_circle": [
  "zh2-0e54d9813f0b",
  "en2-24a7c6ef9620"
 ],
 "do_circle": [
  "zh2-9ecb081bac52",
  "en2-ff7bd99c2367"
 ],
 "find_circle": [
  "zh2-341b1aa9fbb4",
  "en2-9f3997859ddc"
 ],
 "see_bus": [
  "zh2-040940d0c598",
  "en2-c79290c34a67"
 ],
 "do_bus": [
  "zh2-323e8e6d2f20",
  "en2-9590e2a4eb42"
 ],
 "find_bus": [
  "zh2-a2e00ac75924",
  "en2-73712cd10ad7"
 ],
 "see_car": [
  "zh2-09500e7468ee",
  "en2-7a8ea33e43b6"
 ],
 "do_car": [
  "zh2-2b565d6f8661",
  "en2-7f920c292939"
 ],
 "find_car": [
  "zh2-7e1edd8ddea9",
  "en2-228ebcc69c5b"
 ],
 "see_bike": [
  "zh2-621eff2e6827",
  "en2-2598aab9936c"
 ],
 "do_bike": [
  "zh2-988215290b15",
  "en2-19a0743bcc8f"
 ],
 "find_bike": [
  "zh2-4b6056bc3947",
  "en2-fa6746f0167f"
 ],
 "see_plane": [
  "zh2-55c9d31de2c9",
  "en2-ad319bc55a7e"
 ],
 "do_plane": [
  "zh2-361d33968891",
  "en2-4a30d76fa498"
 ],
 "find_plane": [
  "zh2-1331d80a68e4",
  "en2-c50927f3e646"
 ],
 "see_train": [
  "zh2-c18d6825832a",
  "en2-85b23c575cf3"
 ],
 "do_train": [
  "zh2-1e3559a2d093",
  "en2-dd201b575353"
 ],
 "find_train": [
  "zh2-0dddc7e5d795",
  "en2-10ee8a7bc296"
 ],
 "see_light": [
  "zh2-41c86a0f6221",
  "en2-b1105aa4f830"
 ],
 "do_light": [
  "zh2-d50cc539033e",
  "en2-f0d6b535418e"
 ],
 "find_light": [
  "zh2-258a1b87b41a",
  "en2-3a4f93a2a730"
 ],
 "see_drum": [
  "zh2-303e38a16229",
  "en2-5b9c61ca66ec"
 ],
 "do_drum": [
  "zh2-5dc17b3a0ff9",
  "en2-21ac6b8071e7"
 ],
 "find_drum": [
  "zh2-7949f9bc6d1c",
  "en2-8643c55e2586"
 ],
 "see_smallDrum": [
  "zh2-170d4466733a",
  "en2-5afd50c9e5d2"
 ],
 "do_smallDrum": [
  "zh2-c0296685a7e8",
  "en2-e8dbdf41fd54"
 ],
 "find_smallDrum": [
  "zh2-e66bfdca8b4b",
  "en2-1608cafe5830"
 ],
 "see_shaker": [
  "zh2-0e1b4c7a5b5a",
  "en2-d9febcec23f2"
 ],
 "do_shaker": [
  "zh2-8997f322e5eb",
  "en2-bb33432b181e"
 ],
 "find_shaker": [
  "zh2-1da68c0a53a1",
  "en2-edf1fa2d850c"
 ],
 "see_xylo": [
  "zh2-c6b49083eb71",
  "en2-ffc6466cb6b0"
 ],
 "do_xylo": [
  "zh2-018989cc71d4",
  "en2-f77bf16ed6a6"
 ],
 "find_xylo": [
  "zh2-02e6260ebd96",
  "en2-1cd37a2ae8e5"
 ],
 "see_tamb": [
  "zh2-e0c6e5bb59af",
  "en2-d34e0c0f2a07"
 ],
 "do_tamb": [
  "zh2-71e155a79fa5",
  "en2-18a3a672fe4d"
 ],
 "find_tamb": [
  "zh2-232b81eb5a04",
  "en2-7fc8fc84d2dc"
 ],
 "see_stamp": [
  "zh2-95694187a192",
  "en2-07e16bab56e8"
 ],
 "do_stamp": [
  "zh2-4938f6a41b60",
  "en2-3cc719e040c1"
 ],
 "find_stamp": [
  "zh2-39dde22ba638",
  "en2-38f72704e040"
 ],
 "see_rain": [
  "zh2-f1cb98281424",
  "en2-e6ffce7ecb4c"
 ],
 "do_rain": [
  "zh2-6748a2863a2f",
  "en2-5538ad94e3e4"
 ],
 "find_rain": [
  "zh2-f7f176bdb0de",
  "en2-e90340983878"
 ],
 "see_bug": [
  "zh2-33c32a6d512e",
  "en2-2c909cd26ae6"
 ],
 "do_bug": [
  "zh2-bd44e228cff3",
  "en2-36d02b118335"
 ],
 "find_bug": [
  "zh2-6a20e6bb7e7f",
  "en2-a67296b210f3"
 ],
 "see_bear": [
  "zh2-0350494e1986",
  "en2-90b0bdfc20a3"
 ],
 "do_bear": [
  "zh2-594a879630b9",
  "en2-c44e12ac413d"
 ],
 "find_bear": [
  "zh2-651841fa00ef",
  "en2-32eb502a90d6"
 ],
 "see_panda": [
  "zh2-b9b49d40adba",
  "en2-3fc4344257d4"
 ],
 "do_panda": [
  "zh2-08431884f1ff",
  "en2-1112a39cab7a"
 ],
 "find_panda": [
  "zh2-f442c427a50a",
  "en2-9bc5674fe380"
 ],
 "see_ball": [
  "zh2-9c13930812b6",
  "en2-024e1a1553c1"
 ],
 "do_ball": [
  "zh2-747206147803",
  "en2-dd57ff4dad5e"
 ],
 "find_ball": [
  "zh2-7f6a116c3ac5",
  "en2-485d4aed1097"
 ],
 "see_bird": [
  "zh2-ac7b84bf2681",
  "en2-a08b6933d46c"
 ],
 "do_bird": [
  "zh2-fdb3b182d9b9",
  "en2-b04259c42383"
 ],
 "find_bird": [
  "zh2-b91cd319cda2",
  "en2-6bf2f7654bfb"
 ],
 "see_rabbit": [
  "zh2-80bbbe523f2b",
  "en2-a20a9a09a954"
 ],
 "do_rabbit": [
  "zh2-3b66df57781d",
  "en2-57a4b96d308a"
 ],
 "find_rabbit": [
  "zh2-84c0b810e56a",
  "en2-6617687b96ad"
 ],
 "see_kitten": [
  "zh2-652e0022280b",
  "en2-c3edb9c4f81c"
 ],
 "do_kitten": [
  "zh2-0d60111c2d11",
  "en2-a8098274f03c"
 ],
 "find_kitten": [
  "zh2-51746265aa81",
  "en2-a8b4b59f9d71"
 ],
 "see_blanket": [
  "zh2-dd819d374f40",
  "en2-9ffcb8a6496f"
 ],
 "do_blanket": [
  "zh2-21095e0192a2",
  "en2-8709992b77ac"
 ],
 "find_blanket": [
  "zh2-7e98c3fdf775",
  "en2-58147c4c58b5"
 ],
 "see_lamp": [
  "zh2-2b89295724e8",
  "en2-054295160054"
 ],
 "do_lamp": [
  "zh2-ed78f1af0bd7",
  "en2-f27717f08a91"
 ],
 "find_lamp": [
  "zh2-913e2e9f1608",
  "en2-dc419e82ef0f"
 ],
 "see_book": [
  "zh2-d7b58376c540",
  "en2-a8743245e3af"
 ],
 "do_book": [
  "zh2-5cca13695453",
  "en2-5fb0209d5a8b"
 ],
 "find_book": [
  "zh2-c093d0bb1388",
  "en2-6c1e250d2d94"
 ],
 "see_brush": [
  "zh2-513205a6065c",
  "en2-11c9d5fd6f25"
 ],
 "do_brush": [
  "zh2-eed27bfd8db3",
  "en2-96636a48b1cf"
 ],
 "find_brush": [
  "zh2-225b20ac9fe3",
  "en2-c0cd46934610"
 ],
 "see_moon": [
  "zh2-41411936abf0",
  "en2-edd9235e5ca4"
 ],
 "do_moon": [
  "zh2-2a8300d83b24",
  "en2-3905882e0f9b"
 ],
 "find_moon": [
  "zh2-ddec793bd6e0",
  "en2-507f7c9ae9fd"
 ],
 "PA": [
  "zh2-8dc845b60f74",
  "en2-37664048b98c"
 ],
 "PB": [
  "zh2-912ff3fc9de1",
  "en2-9739d22aa9ee"
 ],
 "PC": [
  "zh2-7b6bb23bd8d4",
  "en2-00511e46f4f8"
 ],
 "PD": [
  "zh2-9b4ef23c4e02",
  "en2-b65a660375a5"
 ],
 "PE": [
  "zh2-dfef0ca0ed5f",
  "en2-ad0296d27a91"
 ],
 "PF": [
  "zh2-c5189034a7f7",
  "en2-3c96a6319981"
 ],
 "PG": [
  "zh2-7f2f1dac1e1a",
  "en2-3b29e4398885"
 ],
 "PH": [
  "zh2-699d7e95e724",
  "en2-aae7d558637d"
 ],
 "PI": [
  "zh2-58be5ec7284c",
  "en2-e5cafebfa713"
 ],
 "PJ": [
  "zh2-b2613e4d80ba",
  "en2-306085d2c8bb"
 ],
 "under": [
  "zh2-db970c807d39",
  "en2-e4dd0f3d1b60"
 ],
 "littleseed": [
  "zh2-288a70edfb4f",
  "en2-361541330d34"
 ],
 "sprout": [
  "zh2-3ca1d53d18f8",
  "en2-f2a7adadf266"
 ],
 "grow": [
  "zh2-83b5ed23b42f",
  "en2-17331c83edc8"
 ],
 "buzz": [
  "zh2-07f5324687e6",
  "en2-631f817ae972"
 ],
 "rainfall": [
  "zh2-05929cacec26",
  "en2-d10572f9efa6"
 ],
 "rainbow": [
  "zh2-a73380ab472b",
  "en2-13574305829f"
 ],
 "fresh": [
  "zh2-ff053866e98d",
  "en2-d96e6f2608ba"
 ],
 "share": [
  "zh2-23af58d8cba6",
  "en2-e57b72e292a4"
 ],
 "yummy": [
  "zh2-53a2ac4b6f35",
  "en2-6ed807d73547"
 ],
 "full": [
  "zh2-529293196437",
  "en2-2a96158d9b1e"
 ],
 "hatOff": [
  "zh2-b0dbba5b2064",
  "en2-1c6169a337fe"
 ],
 "off": [
  "zh2-540c60feede2",
  "en2-fc9f6eeb9f6f"
 ],
 "look": [
  "zh2-95ec752e1ad2",
  "en2-90b634f8c07f"
 ],
 "eyes": [
  "zh2-d90d35ba25a3",
  "en2-1516759b3ea5"
 ],
 "high": [
  "zh2-82eeaf23e330",
  "en2-0f10f581d9a5"
 ],
 "down": [
  "zh2-8209266840ff",
  "en2-4396594773a6"
 ],
 "redStop": [
  "zh2-7c8f686880c2",
  "en2-7adb2238714a"
 ],
 "greenGo": [
  "zh2-65e0a5f82e25",
  "en2-68220d949828"
 ],
 "slow": [
  "zh2-cb351d15fa16",
  "en2-948ae064c30e"
 ],
 "fast": [
  "zh2-dd61d4bc2b05",
  "en2-fa99f30df294"
 ],
 "yourBand": [
  "zh2-ef5f6a572984",
  "en2-8b65519b6cf8"
 ],
 "draw": [
  "zh2-6191f3fb612c",
  "en2-eb545c5b84ee"
 ],
 "wipe": [
  "zh2-97196f2248d7",
  "en2-a947c34ed7d0"
 ],
 "undo": [
  "zh2-c2c9b48ba256",
  "en2-6210965ef795"
 ],
 "send": [
  "zh2-3af5bbebe36d",
  "en2-25756f11e4da"
 ],
 "hug": [
  "zh2-eaa62131f92d",
  "en2-55097c6bbac5"
 ],
 "lampOn": [
  "zh2-44e34a251d1c",
  "en2-40cb841c9539"
 ],
 "lampOff": [
  "zh2-cf55bda3298f",
  "en2-6139f29fb313"
 ],
 "story": [
  "zh2-820c677f5bf8",
  "en2-e3fe1c3889fb"
 ],
 "storyTwo": [
  "zh2-06be13923a2c",
  "en2-b6004f929667"
 ],
 "storyThree": [
  "zh2-129d986a7cdf",
  "en2-5969637c9778"
 ],
 "brushNext": [
  "zh2-cb6636479af6",
  "en2-48ef90c8600f"
 ],
 "found": [
  "zh2-c77ea6874244",
  "en2-42aa22bdbd5b"
 ],
 "doneThree": [
  "zh2-59f49ced7b97",
  "en2-8050f9f4fda7"
 ],
 "one": [
  "zh2-e44d3895332c",
  "en2-70277bfc409b"
 ],
 "two": [
  "zh2-beb8ed204fc0",
  "en2-1eb32d1ee445"
 ],
 "three": [
  "zh2-937ecd99a370",
  "en2-43c4d94ea2cd"
 ],
 "four": [
  "zh2-9666ad496b13",
  "en2-2f7820a5325d"
 ],
 "five": [
  "zh2-4de45ebe082e",
  "en2-a62a3699a6ab"
 ],
 "yellowColor": [
  "zh2-5b3964365ba0",
  "en2-d38cb7587db3"
 ],
 "blueColor": [
  "zh2-7184e5bafbdd",
  "en2-7fa1550c7fa0"
 ],
 "redColor": [
  "zh2-1984e37084ab",
  "en2-dc89d85ecd45"
 ],
 "greenColor": [
  "zh2-201c769dc8ca",
  "en2-8db61674f3d6"
 ],
 "hideMore": [
  "zh2-e5c5b1566dff",
  "en2-a570fc2a5119"
 ],
 "findVoice": [
  "zh2-c6192f07ff72",
  "en2-ec961bd68f6d"
 ],
 "duckHere": [
  "zh2-fa21d5128e83",
  "en2-a99077d1ce92"
 ],
 "frogHere": [
  "zh2-07f738100014",
  "en2-8a1e98cd115e"
 ],
 "againSeed": [
  "zh2-665f207d8cd7",
  "en2-c29d11a6dfa2"
 ],
 "wake": [
  "zh2-0b168ced57b4",
  "en2-eb1052bf4f94"
 ],
 "toward": [
  "zh2-74c5391c69ed",
  "en2-22ace343b782"
 ],
 "ballPanda": [
  "zh2-d18d98fba774",
  "en2-6a3875f82ec6"
 ],
 "playOn": [
  "zh2-84535931ca9a",
  "en2-9628acf86ed0"
 ],
 "chooseColor": [
  "zh2-fc4a13d81917",
  "en2-98efed1756dd"
 ],
 "smile": [
  "zh2-63233cf158f5",
  "en2-1dc021a2e6d6"
 ],
 "againTower": [
  "zh2-d463430f70b1",
  "en2-b936c877b281"
 ],
 "blueCar": [
  "zh2-c3c9576d49cb",
  "en2-0dda5a325f0e"
 ],
 "loud": [
  "zh2-266c7a3595c3",
  "en2-8e7db5458e2a"
 ],
 "countIn": [
  "zh2-95f2dec17075",
  "en2-120ac66523d7"
 ],
 "twinkle": [
  "zh2-3991251dedb1",
  "en2-5d4bc79c519b"
 ],
 "oneMorePage": [
  "zh2-6832c0619088",
  "en2-d39e28f98007"
 ],
 "clapAlong": [
  "zh2-a6bb19167fdd",
  "en2-ae2f8d2ad165"
 ],
 "washFlower": [
  "zh2-3f86b124f665",
  "en2-d9adb1054772"
 ],
 "liftLeaf": [
  "zh2-f60297fe7866",
  "en2-97d44b5362fe"
 ],
 "swimDuck": [
  "zh2-369c89fa33a1",
  "en2-072c99189d95"
 ],
 "findFood": [
  "zh2-3335f08bb1a1",
  "en2-8b60206df4c4"
 ],
 "feedPanda": [
  "zh2-65445cd77366",
  "en2-8340d12ed1c9"
 ],
 "moveCloud": [
  "zh2-5709e559f186",
  "en2-b5242989e651"
 ],
 "letItBloom": [
  "zh2-f1c44804cc7d",
  "en2-00029c79b438"
 ],
 "tapBook": [
  "zh2-2870507167de",
  "en2-b9e0d8ef785a"
 ],
 "readNext": [
  "zh2-b1bac6eb5bca",
  "en2-9def513b01df"
 ],
 "moveBlanket": [
  "zh2-0547e937020e",
  "en2-08c2ffa6e515"
 ],
 "stampNow": [
  "zh2-098fd4a2f186",
  "en2-99d9528ae94e"
 ],
 "allDone": [
  "zh2-3e6d60ab7f59",
  "en2-b50c62f1ff59"
 ],
 "hearBeat": [
  "zh2-d836ff658f33",
  "en2-a157c29e5a0b"
 ],
 "pushDown": [
  "zh2-f04c73021a6f",
  "en2-6a735e3ef19c"
 ],
 "blowBubbles": [
  "zh2-fe5154ad10b0",
  "en2-8287e77eba3d"
 ],
 "moreHugs": [
  "zh2-8d40c9fbe740",
  "en2-3073064182f9"
 ],
 "paintStar": [
  "zh2-8946395c0245",
  "en2-4c7a37334929"
 ],
 "nightBunny": [
  "zh2-3b66df57781d",
  "en2-57a4b96d308a"
 ],
 "boatDay": [
  "zh2-9c57c12b4df2",
  "en2-fbf2d05ff5d7"
 ],
 "boatHop": [
  "zh2-af16cc7d4931",
  "en2-428e80981ba1"
 ],
 "boatRain": [
  "zh2-ee694b177713",
  "en2-310c69cf060f"
 ],
 "boatHome": [
  "zh2-4e2386e2036d",
  "en2-3e0745db7a19"
 ],
 "cakeBear": [
  "zh2-b1967da21f1a",
  "en2-4ad8426ed1ba"
 ],
 "cakePanda": [
  "zh2-10bcf4220bb1",
  "en2-8b668cabb83c"
 ],
 "cakeMeet": [
  "zh2-a15ce2c22e2c",
  "en2-e1e0d3a52ed0"
 ],
 "cakeShare": [
  "zh2-eff71b265127",
  "en2-ef760a17e113"
 ],
 "seedBook": [
  "zh2-d6ba038a8e1e",
  "en2-1c84c0ea5394"
 ],
 "seedBookRain": [
  "zh2-f4395c18febf",
  "en2-a1a70e6c511a"
 ],
 "seedBookSun": [
  "zh2-0d45098edf6a",
  "en2-a3372fbd5575"
 ],
 "seedBookBloom": [
  "zh2-1f95f92d9be7",
  "en2-4b8d33f3f30b"
 ],
 "readQuiet": [
  "zh2-83df4d7837e4",
  "en2-23267e478f15"
 ],
 "blueCrayon": [
  "zh2-d7a7ac22599e",
  "en2-b86e01483012"
 ],
 "pickCard": [
  "zh2-61abc338071b",
  "en2-0a93b79c2409"
 ],
 "foodNext": [
  "zh2-35e5af57b78b",
  "en2-4ea3b81ed3f6"
 ],
 "turnLight": [
  "zh2-34678cb9ac82",
  "en2-7f3da39fabaa"
 ],
 "order_apple": [
  "zh2-e1d9ba99905b",
  "en2-5280ff65916f"
 ],
 "order_banana": [
  "zh2-c6fe893fbe03",
  "en2-d9002b4e6db3"
 ],
 "order_pear": [
  "zh2-2375c06e06e0",
  "en2-a12c53a022f8"
 ],
 "order_berry": [
  "zh2-bb4f8ffde0c7",
  "en2-5c7d74d2457c"
 ],
 "order_orange": [
  "zh2-4c72543792d7",
  "en2-e5262105a3da"
 ],
 "order_carrot": [
  "zh2-e19efaa2d101",
  "en2-9271a8895517"
 ],
 "order_melon": [
  "zh2-33a955cc33d3",
  "en2-7526b5846048"
 ],
 "thankFood": [
  "zh2-65723ef05ba2",
  "en2-81fe02ce42e3"
 ],
 "moreSnack": [
  "zh2-9cb677d172d0",
  "en2-50f584b441f9"
 ],
 "makeHouse": [
  "zh2-24f44caf7888",
  "en2-a53ce489b9d9"
 ],
 "makeCar": [
  "zh2-3230face4d35",
  "en2-583b71d5255e"
 ],
 "makeRocket": [
  "zh2-521d76072e49",
  "en2-87492dbaf6a0"
 ],
 "makeCastle": [
  "zh2-5790b43dfb3f",
  "en2-1983d11db7c2"
 ],
 "houseBuilt": [
  "zh2-5c06c89d4809",
  "en2-474e89fed6b6"
 ],
 "carBuilt": [
  "zh2-6415f157c969",
  "en2-3f8ff3f52e8d"
 ],
 "rocketBuilt": [
  "zh2-89126c0cb12d",
  "en2-8af09d539a6f"
 ],
 "castleBuilt": [
  "zh2-77ca835b2095",
  "en2-66a22322a245"
 ],
 "getOn": [
  "zh2-6774de16bf01",
  "en2-8a9b3491dac3"
 ],
 "driveDuck": [
  "zh2-ced49fb6f551",
  "en2-62b373382e96"
 ],
 "driveRabbit": [
  "zh2-2b4d2ed21503",
  "en2-d85d4c6deb00"
 ],
 "driveBear": [
  "zh2-3466a0e86bf6",
  "en2-56d003163089"
 ],
 "busPond": [
  "zh2-2e83def019af",
  "en2-3a2679394d8e"
 ],
 "busPicnic": [
  "zh2-2403c2d5c24e",
  "en2-b958d3f1df5d"
 ],
 "busBed": [
  "zh2-c5a0aade0eec",
  "en2-b90597a97138"
 ],
 "byeDuck": [
  "zh2-801fe9e6783d",
  "en2-f9d8b150ef36"
 ],
 "byeRabbit": [
  "zh2-f0ed755c4a0b",
  "en2-c6fc58e0f30e"
 ],
 "byeBear": [
  "zh2-a59c97204618",
  "en2-bbe620b49168"
 ],
 "depart": [
  "zh2-e9a3402d85c1",
  "en2-45d3fca82dd9"
 ],
 "busAgain": [
  "zh2-0b14052bbed1",
  "en2-8e28a0291018"
 ],
 "colorPick": [
  "zh2-f2d8ba422ad1",
  "en2-8c77fa8a8c79"
 ],
 "boardFirst": [
  "zh2-93fcd9803ea8",
  "en2-2af0ae494df7"
 ],
 "qHome": [
  "zh2-dd2518d42214",
  "en2-751a746632c0"
 ],
 "qHappy": [
  "zh2-dfb1d7dd7a57",
  "en2-045e84d1b093"
 ],
 "qHug": [
  "zh2-80a7327a743e",
  "en2-214a32ec1efe"
 ],
 "qInvite": [
  "zh2-8200b66d9544",
  "en2-20874f2ab2ed"
 ],
 "qNewLeaf": [
  "zh2-8ba9fd7dd594",
  "en2-31c7aaae13bd"
 ],
 "qNewToy": [
  "zh2-eddf5969c40f",
  "en2-6135de6903b7"
 ],
 "qMore": [
  "zh2-f9c470311b76",
  "en2-0666517565a6"
 ],
 "qMade": [
  "zh2-cd1fa34de136",
  "en2-e0ae59407bef"
 ],
 "qChoose": [
  "zh2-6c7475c338bc",
  "en2-b62d9f3fd1a6"
 ],
 "qRight": [
  "zh2-2a7f53a8e109",
  "en2-0496bb17870b"
 ],
 "qMealSit": [
  "zh2-f7ab643baae4",
  "en2-aa26efc6e6fc"
 ],
 "qMealWash": [
  "zh2-e94712f975da",
  "en2-a4821323b777"
 ],
 "qMealBib": [
  "zh2-dbcdf72521ba",
  "en2-9d7098ee6b2c"
 ],
 "qMealBowl": [
  "zh2-3b35cc1a39b6",
  "en2-bab4754b3b3c"
 ],
 "qMealGrip": [
  "zh2-f00e79ccc7de",
  "en2-60b948d716ff"
 ],
 "qMealScoop": [
  "zh2-e6ee7f7d5311",
  "en2-ae85ebbdb725"
 ],
 "qMealLift": [
  "zh2-9ebd11d22471",
  "en2-dd4847e356c9"
 ],
 "qMealChew": [
  "zh2-0700a659cabe",
  "en2-b5bcd8cb7dea"
 ],
 "qMealEnough": [
  "zh2-9038c55c23bb",
  "en2-c30188ada391"
 ],
 "qMealFull": [
  "zh2-a7710148e9ad",
  "en2-6ee76613886a"
 ],
 "qMealWipe": [
  "zh2-c1e2f0b18b67",
  "en2-668e1e6d9bdf"
 ],
 "qMealClear": [
  "zh2-88fd71bf5bcd",
  "en2-30156df0fd85"
 ],
 "qMealDone": [
  "zh2-6d49732c90fd",
  "en2-528364f14d9d"
 ],
 "qMealRice": [
  "zh2-474907e69c43",
  "en2-f584547c1e13"
 ],
 "qMealSquash": [
  "zh2-6d5914166ed2",
  "en2-31ee8916f746"
 ],
 "qShoeChoose": [
  "zh2-44475e344f39",
  "en2-5be5e075e0c4"
 ],
 "qShoeDuck": [
  "zh2-7bebd8f0fe03",
  "en2-32a96999d0ad"
 ],
 "qShoeFrog": [
  "zh2-9fd285ac1346",
  "en2-590fb8118782"
 ],
 "qShoeSit": [
  "zh2-b754a0b518a2",
  "en2-e799da2635d4"
 ],
 "qShoeTurn": [
  "zh2-24562a3010ac",
  "en2-c6524e84dd06"
 ],
 "qShoeToes": [
  "zh2-bd4eaa39844d",
  "en2-8d2a2f71d931"
 ],
 "qShoeOther": [
  "zh2-fed6be55863e",
  "en2-5730e043297c"
 ],
 "qShoeMatch": [
  "zh2-7cf30da61368",
  "en2-ec9ca27c5187"
 ],
 "qShoeCheck": [
  "zh2-e78a750660b3",
  "en2-1154b6fcc20a"
 ],
 "qShoeDone": [
  "zh2-8da13cd7d16d",
  "en2-e9b18c44d179"
 ],
 "qShoePair": [
  "zh2-526d446dcf1c",
  "en2-fdeb220a9303"
 ],
 "qBathStart": [
  "zh2-e696a856fee8",
  "en2-60023aa75dc0"
 ],
 "qBathDuck": [
  "zh2-f8d017028f26",
  "en2-06297068b308"
 ],
 "qBathSoap": [
  "zh2-9ea0d095adbc",
  "en2-64e4725e1110"
 ],
 "qBathLeft": [
  "zh2-5350b607d624",
  "en2-689059f43747"
 ],
 "qBathRight": [
  "zh2-f64375fed446",
  "en2-16ff65ead416"
 ],
 "qBathRinse": [
  "zh2-3d46f4cb8dae",
  "en2-55495b65232f"
 ],
 "qBathDry": [
  "zh2-3d19594e1958",
  "en2-82321aba1d6e"
 ],
 "qBathDone": [
  "zh2-32f95f91c91c",
  "en2-e98dc66d5ab1"
 ],
 "qTidyPick": [
  "zh2-8ed4b57d1e81",
  "en2-eac7a1a2b249"
 ],
 "qTidyBear": [
  "zh2-294fbfd1efe5",
  "en2-0646340d63ff"
 ],
 "qTidyCar": [
  "zh2-b53ce1e18929",
  "en2-01af2f3b6305"
 ],
 "qTidyBlock": [
  "zh2-14408f82c4d0",
  "en2-e2dfbf8ada7e"
 ],
 "qTidyBook": [
  "zh2-217477feaecc",
  "en2-16b3f30e27f9"
 ],
 "qTidyDone": [
  "zh2-b1377b5d26e3",
  "en2-59006ee35af9"
 ],
 "qCookPick": [
  "zh2-e2e8c044ec76",
  "en2-6b07406536cd"
 ],
 "qCookBowl": [
  "zh2-d6bc220d613a",
  "en2-c4fabb012faa"
 ],
 "qCookWater": [
  "zh2-ff4a1cf55dfe",
  "en2-bcfeeddbcc27"
 ],
 "qCookLid": [
  "zh2-5436efdf2f00",
  "en2-25df76786817"
 ],
 "qCookTime": [
  "zh2-7dedbc0b68de",
  "en2-60b7d15cf206"
 ],
 "qCookServe": [
  "zh2-15665254c9aa",
  "en2-70e6cd7d68fa"
 ],
 "qCookMash": [
  "zh2-29927420514e",
  "en2-26a4e35654d2"
 ],
 "qCookDone": [
  "zh2-1c43d879da12",
  "en2-eacd0e6209f1"
 ],
 "qHandsTap": [
  "zh2-88051e502ee1",
  "en2-cf40e97991f1"
 ],
 "qHandsWet": [
  "zh2-436168fbb764",
  "en2-263754858a03"
 ],
 "qHandsSoap": [
  "zh2-558d15e1d07b",
  "en2-e43e43dc5729"
 ],
 "qHandsRub": [
  "zh2-a0d0861c2792",
  "en2-93e61c3fdfa8"
 ],
 "qHandsFingers": [
  "zh2-67eaf346d7a7",
  "en2-c606db03eeb8"
 ],
 "qHandsRinse": [
  "zh2-81cb053a9e29",
  "en2-d0acd993c397"
 ],
 "qHandsStop": [
  "zh2-064995c05251",
  "en2-1c48ab1fb9c6"
 ],
 "qHandsDry": [
  "zh2-a70e82a95469",
  "en2-c5b05bf5dc75"
 ],
 "qHandsDone": [
  "zh2-1a571062551e",
  "en2-63bbd0c79e07"
 ],
 "qDrinkSit": [
  "zh2-4e446f4b4ff2",
  "en2-3c66a7599ea4"
 ],
 "qDrinkGrip": [
  "zh2-ce09db152e9a",
  "en2-41c323c0e40f"
 ],
 "qDrinkSip": [
  "zh2-eb4c1c6dd453",
  "en2-e8de36883376"
 ],
 "qDrinkDown": [
  "zh2-c8cc9e4cf8ef",
  "en2-b7fffc89683f"
 ],
 "qDrinkDone": [
  "zh2-3a1a4cb8998f",
  "en2-07a65bae456c"
 ],
 "qPlantSeed": [
  "zh2-96e9bc90732d",
  "en2-56ac2f23af7f"
 ],
 "qPlantDaisy": [
  "zh2-57f38e76774f",
  "en2-ddf8efbbda29"
 ],
 "qPlantSunny": [
  "zh2-2fdab70cc0c2",
  "en2-bf25c1fc27db"
 ],
 "qPlantRed": [
  "zh2-c6a8e1e0d6ad",
  "en2-1b70e896f1dc"
 ],
 "qPlantDig": [
  "zh2-1eff0d810010",
  "en2-a0593ff6c74c"
 ],
 "qPlantDrop": [
  "zh2-d136a09df1c2",
  "en2-416e5721fa66"
 ],
 "qPlantCover": [
  "zh2-4b32783036ed",
  "en2-a64dbcc3ee7c"
 ],
 "qPlantWater": [
  "zh2-10266f92c9d1",
  "en2-e94e2d5e720c"
 ],
 "qPlantWait": [
  "zh2-c4d47bef94e6",
  "en2-a6372b70685a"
 ],
 "qPlantHi": [
  "zh2-3222f9ea41b9",
  "en2-e36120f25a25"
 ],
 "qPlantBud": [
  "zh2-9a855f320e9e",
  "en2-30995e3f96f8"
 ],
 "qPlantBloom": [
  "zh2-e4b78d11afd5",
  "en2-649ef54e1f63"
 ],
 "qPlantKeep": [
  "zh2-96595738d03c",
  "en2-80cad2801b98"
 ],
 "qPlantButterfly": [
  "zh2-d57cac8f7710",
  "en2-03850f001bbd"
 ],
 "qPlantBee": [
  "zh2-524532a206c7",
  "en2-6303c5e6eb2e"
 ],
 "qRoomPick": [
  "zh2-cc0ef96ada48",
  "en2-01952bfccd92"
 ],
 "qRoomPicture": [
  "zh2-33c836c6a0cb",
  "en2-68b3947dfc5c"
 ],
 "qRoomRug": [
  "zh2-1d254dadafda",
  "en2-390605063c66"
 ],
 "qRoomChime": [
  "zh2-93353bf180ac",
  "en2-cca8a12270d6"
 ],
 "qRoomPal": [
  "zh2-67450a389a26",
  "en2-4aa957a9400d"
 ],
 "qRoomDone": [
  "zh2-826387ea220d",
  "en2-9e38830b274a"
 ],
 "qPalPig": [
  "zh2-a41a2e1bd7b3",
  "en2-07411d98b90e"
 ],
 "qPalFox": [
  "zh2-51ac291c46c6",
  "en2-01cc92e498df"
 ],
 "qPalLion": [
  "zh2-a34225b49c93",
  "en2-89d8d8acce18"
 ],
 "qPalElephant": [
  "zh2-b557e795dde6",
  "en2-3cd897b00ec4"
 ],
 "qPalPuppy": [
  "zh2-895ac0f61d17",
  "en2-1a3d7022e50b"
 ],
 "qPalGiraffe": [
  "zh2-b289fda7e12a",
  "en2-cfa6baecc1e3"
 ],
 "qPalPenguin": [
  "zh2-0a8b426e7098",
  "en2-be523f767943"
 ],
 "qPalDino": [
  "zh2-c5ffb025f256",
  "en2-e159f8164b4c"
 ],
 "qPalLamb": [
  "zh2-73c482835b4e",
  "en2-8b7bb4700fcd"
 ],
 "qPalBear": [
  "zh2-047717c0011c",
  "en2-d490ea4c758f"
 ],
 "qMealToTable": [
  "zh2-c52f0c34e8ba",
  "en2-91b9c0f7864d"
 ],
 "qMealWant": [
  "zh2-3a9fc2fba601",
  "en2-a205d591d196"
 ],
 "qMealStart": [
  "zh2-993a90c1abde",
  "en2-1c089651d4b7"
 ],
 "qShoePull": [
  "zh2-7bcadd1219fb",
  "en2-5c3868b253cb"
 ],
 "qShoeWear": [
  "zh2-f70ed3ab5187",
  "en2-9484da63d871"
 ],
 "qPlantSun": [
  "zh2-4fffbb72f04e",
  "en2-187236c69c3a"
 ],
 "qPlantAgain": [
  "zh2-0476ac6eef5d",
  "en2-ce754c58b989"
 ],
 "qPlantSleep": [
  "zh2-cba1f7552138",
  "en2-e62cbe400122"
 ],
 "qPlantVisit": [
  "zh2-82d9ae64139f",
  "en2-fbbaa0bd5bd9"
 ],
 "qHomeDraw": [
  "zh2-075f8565010a",
  "en2-34a0aaaf4a4c"
 ],
 "qFree": [
  "zh2-71ec1bc540d7",
  "en2-d3876063fabf"
 ],
 "qHelp": [
  "zh2-d6224d90217a",
  "en2-1541b1cc78ee"
 ],
 "qSticker": [
  "zh2-623cdaaa05d5",
  "en2-9bb0f3d75689"
 ],
 "qWordSpoon": [
  "zh2-4c2b327ab259",
  "en2-caf539a46fb7"
 ],
 "qWordCup": [
  "zh2-b3e01cf8303a",
  "en2-16ddfc742190"
 ],
 "qWordBib": [
  "zh2-a61bac69a9e3",
  "en2-8df83bb73cfa"
 ],
 "qWordSlipper": [
  "zh2-a6fae7460ee8",
  "en2-37b62baec4b7"
 ],
 "qWordFeet": [
  "zh2-259b370e15bc",
  "en2-6e48e618e3bf"
 ],
 "qWordNapkin": [
  "zh2-55d4a3afbb21",
  "en2-03b495fa8d60"
 ],
 "qWordSponge": [
  "zh2-59a4e2a47b4c",
  "en2-827d440370f5"
 ],
 "qWordSeed": [
  "zh2-384d4a4ec99e",
  "en2-9d835873d141"
 ],
 "qWish1": [
  "zh2-b4a1a20bde10",
  "en2-e50aab3f9f90"
 ],
 "qWish2": [
  "zh2-f71e9c6c1bb3",
  "en2-492181e7cf0c"
 ],
 "qWish3": [
  "zh2-927aa16f3eeb",
  "en2-deb2a0495253"
 ],
 "qWish4": [
  "zh2-82ae338b440f",
  "en2-c7e50c6f632f"
 ],
 "qWish5": [
  "zh2-cdc70d29287c",
  "en2-fe49d6475fc6"
 ],
 "qWish6": [
  "zh2-631f841d5310",
  "en2-440576f3b0eb"
 ],
 "qWish7": [
  "zh2-9e100f8bf484",
  "en2-d8235a7d7ecf"
 ],
 "qWish8": [
  "zh2-d1ff1da9f0c9",
  "en2-2ef0f0e6b4e9"
 ],
 "qWishAll": [
  "zh2-2ecbaffbef30",
  "en2-3edbadd94681"
 ],
 "qHappyAgain": [
  "zh2-69f7f86e8774",
  "en2-9e616012b3eb"
 ],
 "qStoryLeaf": [
  "zh2-62e4b0d8050d",
  "en2-f2ce521661b3"
 ],
 "qStoryFlower": [
  "zh2-e14fca7eae1f",
  "en2-cdf5f89b205f"
 ],
 "qDoneRice": [
  "zh2-c59ccaf3ddc4",
  "en2-722a7c207ac3"
 ],
 "qStoryPractice": [
  "zh2-52d7f649834b",
  "en2-7efd4b53327b"
 ],
 "qStorySprout": [
  "zh2-b01106658ab6",
  "en2-946824af47b9"
 ],
 "qWordFeetFind": [
  "zh2-961c1c4b6604",
  "en2-b46fca7f3fc4"
 ],
 "qFinger": [
  "zh2-6465fec1fe0b",
  "en2-fa65e4021bf4"
 ],
 "qDayNew": [
  "zh2-f44ae46a881f",
  "en2-f71ebcd55c55"
 ],
 "qPlantCheer": [
  "zh2-6ac623aaea96",
  "en2-0aa0e6f1d3b0"
 ],
 "qShoeReady": [
  "zh2-0fc18e86ee90",
  "en2-128016da48c8"
 ],
 "qWordChair": [
  "zh2-add2824dc2f9",
  "en2-589a2d98cdb9"
 ],
 "qWordPot": [
  "zh2-03c6dd037e34",
  "en2-84c52f6d7084"
 ],
 "qWordRice": [
  "zh2-d41f1e41457f",
  "en2-f1c998d31d57"
 ],
 "qWordPumpkin": [
  "zh2-b0191ebdb3e9",
  "en2-01012b2506cc"
 ],
 "qWordTowel": [
  "zh2-8c2ec0fed7d0",
  "en2-d53ead2cf385"
 ],
 "qWordSlosh": [
  "zh2-272c1e5a8f56",
  "en2-d538dc21b4a4"
 ],
 "qWordBox": [
  "zh2-bf06413a8566",
  "en2-eba02f402d36"
 ],
 "qWordBook": [
  "zh2-4489e05d9e0f",
  "en2-162f7687128a"
 ],
 "qWordSink": [
  "zh2-bed65d1da665",
  "en2-9aabc5a8d30f"
 ],
 "sayReady": [
  "zh2-c5189034a7f7",
  "en2-c2ca9707860a"
 ],
 "sayGo": [
  "zh2-e614f61077ba",
  "en2-e95c396138aa"
 ],
 "sayPop": [
  "zh2-efbc27892d2b",
  "en2-fdcd55f4fe18"
 ],
 "sayMore": [
  "zh2-3a9fc2fba601",
  "en2-a751f416a153"
 ],
 "sayDone": [
  "zh2-a7710148e9ad",
  "en2-311729708567"
 ],
 "sayApple": [
  "zh2-4edbdbac0f7d",
  "en2-6c02ad744061"
 ],
 "sayBanana": [
  "zh2-dd08ca1d26f5",
  "en2-91b96b5d6c40"
 ],
 "sayPear": [
  "zh2-711ea472be51",
  "en2-9c857304ff01"
 ],
 "sayOrange": [
  "zh2-d179c4e7a0fa",
  "en2-248f2150eae0"
 ],
 "sayBerry": [
  "zh2-e7c289f5195c",
  "en2-4fd2a2d2a2b0"
 ],
 "sayDuck": [
  "zh2-4126bfeb03a7",
  "en2-7f0b8dc9c175"
 ],
 "sayFrog": [
  "zh2-e9d99fafce6a",
  "en2-75878c958677"
 ]
};
const WORDS = {
 "duck": [
  "小鸭",
  "duck"
 ],
 "frog": [
  "青蛙",
  "frog"
 ],
 "fish": [
  "小鱼",
  "fish"
 ],
 "turtle": [
  "乌龟",
  "turtle"
 ],
 "boat": [
  "小船",
  "boat"
 ],
 "leaf": [
  "叶子",
  "leaf"
 ],
 "bubble": [
  "泡泡",
  "bubble"
 ],
 "crab": [
  "螃蟹",
  "crab"
 ],
 "can": [
  "水壶",
  "watering can"
 ],
 "flower": [
  "花",
  "flower"
 ],
 "bee": [
  "蜜蜂",
  "bee"
 ],
 "sun": [
  "太阳",
  "sun"
 ],
 "cloud": [
  "云朵",
  "cloud"
 ],
 "wind": [
  "风车",
  "pinwheel"
 ],
 "butterfly": [
  "蝴蝶",
  "butterfly"
 ],
 "apple": [
  "苹果",
  "apple"
 ],
 "banana": [
  "香蕉",
  "banana"
 ],
 "pear": [
  "梨",
  "pear"
 ],
 "berry": [
  "草莓",
  "strawberry"
 ],
 "orange": [
  "橙子",
  "orange"
 ],
 "melon": [
  "西瓜",
  "watermelon"
 ],
 "carrot": [
  "胡萝卜",
  "carrot"
 ],
 "basket": [
  "篮子",
  "basket"
 ],
 "hat": [
  "帽子",
  "hat"
 ],
 "sunhat": [
  "太阳帽",
  "sun hat"
 ],
 "bow": [
  "领结",
  "bow tie"
 ],
 "glasses": [
  "眼镜",
  "glasses"
 ],
 "boots": [
  "靴子",
  "boots"
 ],
 "sock": [
  "袜子",
  "socks"
 ],
 "nose": [
  "鼻子",
  "nose"
 ],
 "blue": [
  "蓝方块",
  "blue block"
 ],
 "red": [
  "红方块",
  "red block"
 ],
 "triangle": [
  "三角形",
  "triangle"
 ],
 "star": [
  "星星",
  "star"
 ],
 "circle": [
  "圆形",
  "circle"
 ],
 "bus": [
  "巴士",
  "bus"
 ],
 "car": [
  "小汽车",
  "car"
 ],
 "bike": [
  "自行车",
  "bike"
 ],
 "plane": [
  "飞机",
  "airplane"
 ],
 "train": [
  "火车",
  "train"
 ],
 "light": [
  "信号灯",
  "traffic light"
 ],
 "drum": [
  "大鼓",
  "big drum"
 ],
 "smallDrum": [
  "小鼓",
  "little drum"
 ],
 "shaker": [
  "沙锤",
  "shaker"
 ],
 "xylo": [
  "木琴",
  "xylophone"
 ],
 "tamb": [
  "铃鼓",
  "tambourine"
 ],
 "stamp": [
  "印章",
  "stamp"
 ],
 "rain": [
  "雨滴",
  "raindrop"
 ],
 "bug": [
  "瓢虫",
  "ladybug"
 ],
 "bear": [
  "小熊",
  "bear"
 ],
 "panda": [
  "七仔",
  "panda"
 ],
 "ball": [
  "球",
  "ball"
 ],
 "bird": [
  "小鸟",
  "bird"
 ],
 "rabbit": [
  "小兔",
  "bunny"
 ],
 "kitten": [
  "小猫",
  "kitten"
 ],
 "blanket": [
  "被子",
  "blanket"
 ],
 "lamp": [
  "台灯",
  "lamp"
 ],
 "book": [
  "书",
  "book"
 ],
 "brush": [
  "牙刷",
  "toothbrush"
 ],
 "moon": [
  "月亮",
  "moon"
 ]
};
