'use strict';
// 只看这一回合的音量变化。没有扬声器输出，也不录制、保存或传送声音。
const createTalkMeter=(context,onLost)=>{
 let track,source,meter,opening,cancel,closed=false,timer,resumeTimer;
 const active=()=>!closed&&track?.readyState==='live'&&!!meter;
 function disarm(){
  clearTimeout(timer);timer=undefined;
  if(track)track.enabled=false;
  try{source?.disconnect()}catch{}
 }
 function close(){
  if(closed)return;
  closed=true;clearTimeout(resumeTimer);cancel?.(false);disarm();
  track?.removeEventListener('ended',lost);
  track?.stop();track=source=meter=null;
 }
 function lost(){
  if(closed)return;
  close();onLost?.();
 }
 async function acquire(){
  if(!context||!navigator.mediaDevices?.getUserMedia)throw Error('此浏览器暂不支持麦克风');
  const stream=await navigator.mediaDevices.getUserMedia({
   audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false,channelCount:1},video:false
  });
  // 权限框由浏览器控制。离开后才授权也要立即释放，不能重新开始。
  if(closed){stream.getTracks().forEach(t=>t.stop());return false}
  track=stream.getAudioTracks()[0];
  for(const t of stream.getTracks())if(t!==track)t.stop();
  if(track?.readyState!=='live')throw Error('麦克风不可用');
  track.enabled=false;
  track.addEventListener('ended',lost);
  // 授权后音频可能被系统中断。只限制音频恢复时间，不限制家长考虑授权的时间。
  if(context.state!=='running'){
   try{
    await Promise.race([context.resume(),new Promise((_,reject)=>{
     resumeTimer=setTimeout(()=>reject(Error('音频恢复超时')),3000);
    })]);
   }finally{clearTimeout(resumeTimer)}
  }
  if(closed)return false;
  if(context.state!=='running')throw Error('音频暂不可用');
  source=context.createMediaStreamSource(stream);
  meter=context.createAnalyser();meter.fftSize=2048;
  return true;
 }
 async function open(){
  if(closed)return false;
  if(!opening){
   const cancelled=new Promise(resolve=>{cancel=resolve});
   opening=Promise.race([acquire(),cancelled]).catch(error=>{
    if(closed)return false;
    close();throw error;
   });
  }
  return opening;
 }
 function arm(respond){
  disarm();if(!active())return false;
  const precise=!!meter.getFloatTimeDomainData;
  const data=precise?new Float32Array(meter.fftSize):new Uint8Array(meter.fftSize);
  let frames=0,floor=0,hits=0,peak=0,low=1;
  try{source.connect(meter);track.enabled=true}catch{lost();return false}
  function sample(){
   if(!active()||!track.enabled)return;
   if(context.state!=='running'){lost();return}
   let energy=0;
   try{
    if(precise)meter.getFloatTimeDomainData(data);else meter.getByteTimeDomainData(data);
    for(let i=0;i<data.length;i++){
     const v=precise?data[i]:(data[i]-128)/128;
     energy+=v*v;
    }
    data.fill(0);
   }catch{lost();return}
   const rms=Math.sqrt(energy/data.length);
   // 先留约 0.3 秒给喇叭余音和环境底噪。忽略瞬时拍击和持续不变的噪声。
   if(++frames<=9)floor=Math.max(floor*.84,rms);
   else if(rms>Math.max(.008,2.3*floor)){
    hits++;peak=Math.max(peak,rms);low=Math.min(low,rms);
    if(hits>=3&&peak>low*1.28){disarm();respond();return}
    if(hits>=18){floor=rms;hits=peak=0;low=1}
   }else{
    if(hits>=3){disarm();respond();return}
    hits=peak=0;low=1;floor+=.12*(rms-floor);
   }
   timer=setTimeout(sample,32);
  }
  timer=setTimeout(sample,32);
  return true;
 }
 return {open,arm,disarm,close,get active(){return active()}};
};
