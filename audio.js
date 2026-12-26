'use strict';
// Speech is pre-rendered in short, local bilingual clips. Effects are made from oscillators and noise on the device.
const Sound = (() => {
  let context, master, effects, speech, active = null, sequence = 0, enabled = true;
  let language = 'mix', caption = ()=>{}, warning = ()=>{}, spoken = ()=>{}, last = null;
  const cache = new Map(), jobs = new Map();
  function settings(opt) {
    enabled=opt.sound;language=opt.language;
    if(!enabled) quiet();
    if(master && context) master.gain.setTargetAtTime(enabled?0.85:0,context.currentTime,.012);
  }
  function connect(callbacks){({caption,warning,spoken}=callbacks)}
  function unlock(){
    if(!enabled)return;
    try {
      if(!context){
        const C=window.AudioContext||window.webkitAudioContext;
        context=new C({latencyHint:'interactive'});
        master=context.createGain();master.gain.value=.85;master.connect(context.destination);
        effects=context.createGain();effects.gain.value=.72;effects.connect(master);
        speech=context.createGain();speech.gain.value=1;speech.connect(master);
        let src=context.createBufferSource();src.buffer=context.createBuffer(1,1,context.sampleRate);src.connect(master);src.start();
      }
      if(context.state!=='running')context.resume().catch(()=>{});
    }catch{ /* The visual cues also work on devices without Web Audio. */ }
  }
  const packs=new Map(),requests=new Map(),expected=new Map();
  if(typeof AUDIO_PARTS!=='undefined')for(const [pack,offset,length] of Object.values(AUDIO_PARTS))
    expected.set(pack,Math.max(expected.get(pack)||0,offset+length));
  // 首句随配音目录一起回来。其他声音按场景预取。每一组只允许一个正在进行的下载。
  function readPack(name,priority){
    if(FIRST_AUDIO[name]){
      const data=atob(FIRST_AUDIO[name]),bytes=new Uint8Array(data.length);
      for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i);
      return Promise.resolve(bytes.buffer);
    }
    const url='sound/'+name+'.bin';
    const controller=new AbortController(),limit=setTimeout(()=>controller.abort(),20000);
    return fetch(url,{signal:controller.signal,priority}).then(res=>{
      if(!res.ok||res.redirected||(res.headers.get('content-type')||'').includes('text/html'))throw Error('Speech unavailable');
      return res.arrayBuffer();
    }).finally(()=>clearTimeout(limit));
  }
  function loadPack(name,priority='high'){
    if(packs.has(name)){
      const data=packs.get(name);packs.delete(name);packs.set(name,data);
      return Promise.resolve(data);
    }
    if(requests.has(name))return requests.get(name);
    const task=readPack(name,priority).then(data=>{
      if(data.byteLength!==expected.get(name))throw Error('Incomplete speech pack');
      packs.set(name,data);
      if(packs.size>24)packs.delete(packs.keys().next().value);
      return data;
    }).finally(()=>requests.delete(name));
    requests.set(name,task);return task;
  }
  let hintVersion=0;
  // 页面切换后，旧场景未开始的预取让位给新场景。静音不发起预取。
  function prepare(...ids){return queuePacks(ids,language==='mix'?[1,0]:[language==='zh'?0:1])}
  function prepareEnglish(...ids){return queuePacks(ids,[1])}
  async function queuePacks(ids,indexes){
    const version=++hintVersion;
    if(!enabled||location.protocol==='file:')return;
    const names=new Set();
    for(const id of ids){
      const pair=VOICES[id];if(!pair)continue;
      for(const index of indexes){
        const file=AUDIO_PARTS[pair[index]][0];
        if(!FIRST_AUDIO[file]&&!packs.has(file))names.add(file)
      }
    }
    const pending=Array.from(names);
    async function take(){
      while(enabled&&hintVersion===version&&pending.length){
        try{await loadPack(pending.shift(),'low')}catch{/* 点击时仍能重试 */}
      }
    }
    await take();
  }
  async function load(name){
    if(!context||!AUDIO_PARTS[name])return null;
    if(cache.has(name))return cache.get(name);
    if(!jobs.has(name)){
      const [file,offset,length]=AUDIO_PARTS[name];
      const job=(async()=>{
        let pack;
        try{
          pack=await loadPack(file);
          const data=await context.decodeAudioData(pack.slice(offset,offset+length));
          cache.set(name,data);
          if(cache.size>46)cache.delete(cache.keys().next().value);
          return data;
        }catch{
          if(pack&&packs.get(file)===pack)packs.delete(file);
          return null;
        }
      })().finally(()=>jobs.delete(name));
      jobs.set(name,job);
    }
    return jobs.get(name);
  }
  function preload(...ids){if(enabled&&context)for(const id of ids)if(VOICES[id])for(const name of VOICES[id])load(name)}
  function pendingVoice(on){
    document.querySelectorAll('.tool.sound,.room-phrase').forEach(b=>b.classList.toggle('awaiting-voice',on));
  }
  function stop(){
    ++sequence;pendingVoice(false);
    if(active){const track=active;active=null;try{track.stop()}catch{}}
    caption('');
  }
  function quiet(){
    ++hintVersion;stop();
    if(effects){effects.disconnect();effects=context.createGain();effects.gain.value=.72;effects.connect(master)}
  }
  const delay=ms=>new Promise(r=>setTimeout(r,ms));
  // 解码和预取可以共用一个下载。只有孩子当前要听的那句可以重试一次。
  async function forPlayback(name,token){
    const initial=await load(name);
    if(initial||!context||!enabled||token!==sequence||navigator.onLine===false)return initial;
    await delay(240);
    if(!enabled||token!==sequence)return null;
    return load(name);
  }
  async function speak(id,mode='natural',remember=true){
    if(!LINES[id])return;
    stop();const token=sequence;
    if(remember)last=[id,mode];
    const which=mode==='zh'?[0]:mode==='en'||mode==='talk'?[1]:language==='zh'?[0]:language==='en'?[1]:
      mode==='both'||id.endsWith('ok')?[1,0]:[1];
    if(!enabled){caption(LINES[id][which[0]],which[0]===1);return}
    unlock();
    const ready=which.map(l=>forPlayback(VOICES[id][l],token));
    for(const [i,lang] of which.entries()){
      if(sequence!==token)return;
      const pending=setTimeout(()=>{if(sequence===token)pendingVoice(true)},460);
      // 以下载的超时为准，慢网下首句仍要按顺序读完。切场景、静音和新操作会撤销旧台词。
      const buf=await ready[i];
      if(buf&&context.state!=='running'&&sequence===token){
        try{await Promise.race([context.resume(),delay(700)])}catch{}
      }
      clearTimeout(pending);
      if(sequence!==token||!enabled)return;
      pendingVoice(false);
      const text=LINES[id][lang];caption(text,lang===1);
      if(buf&&context?.state==='running'){
        await new Promise(done=>{
          const s=context.createBufferSource();s.buffer=buf;s.connect(speech);
          let complete=false;
          const finish=()=>{if(complete)return;complete=true;clearTimeout(maxPlay);if(active===control)active=null;try{s.disconnect()}catch{}done()};
          const control={stop(){try{s.stop()}finally{finish()}}};
          active=control;
          const maxPlay=setTimeout(()=>{control.stop()},Math.ceil(1000*buf.duration)+850);
          s.onended=finish;
          try{s.start();if(lang===1)spoken(text)}catch{finish();warning()}
        });
      }else{
        warning();
        await delay(1000);
      }
      if(sequence!==token)return;
      if(i<which.length-1)await delay(360);
    }
    // 接话的气泡会自己保留字幕。Ready, set… 说完就交棒，免得漏掉孩子很快接的 Go。
    if(mode!=='talk')await delay(670);
    else if(id!=='sayReady')await delay(220);
    if(sequence===token)caption('');
  }
  function replay(){if(last)speak(...last)}
  function tone(f,end,len,volume=.16,shape='sine',offset=0) {
    if(!context||!enabled||context.state!=='running')return;
    const at=context.currentTime+offset;
    const osc=context.createOscillator(),g=context.createGain();
    osc.type=shape;osc.frequency.setValueAtTime(f,at);osc.frequency.exponentialRampToValueAtTime(end,at+len);
    g.gain.setValueAtTime(.00001,at);g.gain.exponentialRampToValueAtTime(volume,at+.008);g.gain.exponentialRampToValueAtTime(.00001,at+len);
    osc.connect(g);g.connect(effects);osc.start(at);osc.stop(at+len+.015);
    osc.onended=()=>{osc.disconnect();g.disconnect()};
  }
  function rustle(len=.2,f=1450,vol=.16,offset=0,filter='bandpass'){
    if(!context||!enabled||context.state!=='running')return;
    const at=context.currentTime+offset;
    const s=context.createBufferSource(),b=context.createBuffer(1,Math.floor(context.sampleRate*len),context.sampleRate),arr=b.getChannelData(0);
    for(let i=0;i<arr.length;i++)arr[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/arr.length);
    s.buffer=b;const low=context.createBiquadFilter(),g=context.createGain();
    low.type=filter;low.frequency.value=f;low.Q.value=.8;g.gain.value=vol;
    s.connect(low);low.connect(g);g.connect(effects);s.start(at);s.onended=()=>{s.disconnect();low.disconnect();g.disconnect()};
  }
  function fx(id,variant=0){
    if(!enabled)return;unlock();
    switch(id){
      case 'big':case 'small':{
        const k=id==='big'?1:1.65;
        tone(215*k,78*k,.45,.52);tone(316*k,150*k,.27,.17,'triangle');rustle(.072,1250*k,.23);break
      }
      case 'clap':rustle(.11,1200,.43);rustle(.08,2700,.24,.02);break;
      case 'quack':for(const t of [0,.24]){tone(595,360,.21,.185,'triangle',t);tone(1030,630,.19,.085,'sawtooth',t+.007);rustle(.16,1250,.09,t+.02)}break;
      case 'croak':for(let i=0;i<7;i++) tone(205+i*2,118,.112,.23,'triangle',i*.048);break;
      case 'plop':tone(440,940,.18,.28);tone(680,1210,.13,.08,'sine',.06);break;
      case 'rain':rustle(1.3,2350,.12);for(let i=0;i<8;i++)tone(610+i*16,1160+i*28,.155,.1,'sine',i*.107);break;
      case 'wind':rustle(1.2,725,.24);break;
      case 'flip':rustle(.28,1500,.13);tone(355,570,.15,.07);break;
      case 'chime':for(const [j,n] of [523,659,784].entries())tone(n,n,.48,.125,'sine',j*.125);break;
      case 'bell':for(const i of [0,.22]){tone(1150,1150,.69,.125,'sine',i);tone(1750,1740,.42,.065,'sine',i)}break;
      case 'motor':tone(100,188,.75,.16,'triangle');rustle(.45,330,.16);break;
      case 'horn':for(const t of [0,.16]){tone(392,385,.19,.14,'triangle',t);tone(493,484,.19,.12,'triangle',t)}break;
      case 'swish':rustle(.38,1750,.14);break;
      case 'shaker':for(let j=0;j<3;j++)rustle(.136,3600,.22,.122*j);break;
      case 'tamb':rustle(.18,5660,.16);for(const f of [1530,2163,2772])tone(f,f*.99,.32,.052,'sine',.02);break;
      case 'xylo':{const f=[392,440,493.88,523.25,587.33,659.25][variant%6];tone(f,f,.84,.25);tone(f*3,f*3,.18,.041);break}
      case 'chirp':for(let i=0;i<3;i++)tone(1290+i*60,2150,.14,.068,'sine',i*.13);break;
      case 'train':for(let i=0;i<4;i++)rustle(.195,640,.23,i*.18);tone(530,570,.64,.1);break;
      case 'music':{const f=[392,440,523,659,587,523,440,392][variant%8];tone(f,f,.68,.21);tone(f*2,f*2,.25,.07);break}
      case 'night':for(const [i,n] of [659,523,392].entries())tone(n,n,.76,.12,'sine',i*.2);break;
      default:tone(430,630,.145,.14);tone(730,775,.16,.06,'sine',.048);
    }
  }
  return {connect,unlock,settings,prepare,prepareEnglish,preload,speak,replay,stop,quiet,fx,clear(){++hintVersion;stop();last=null},get talking(){return !!active},
    // 麦克风仅由家长在当前游戏确认后开启，复用已由触摸解锁的音频上下文。
    talkMeter(onLost){unlock();return createTalkMeter(context,onLost)}
  };
})();
