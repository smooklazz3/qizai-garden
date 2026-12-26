'use strict';
// Cache only this game's named static files. No login response or unrelated route is stored.
importScripts('./files.js?v=7');
const PREFIX='tuantuan-yard@'+self.registration.scope+'#';
const CURRENT=PREFIX+RELEASE,ALLOWED=new Map(FILES.map(f=>[new URL(f,self.registration.scope).href,f]));
const ROOT=new URL('./',self.registration.scope).href;
const matchKey=url=>url===ROOT?'index.html':ALLOWED.get(url.replace(/\?v=7$/,''));
function valid(response,key){
 if(!response?.ok||response.redirected||response.status!==200)return false;
 if(new URL(response.url).origin!==self.location.origin)return false;
 const type=response.headers.get('content-type')||'';
 if(key==='index.html')return type.includes('text/html');
 if(key.endsWith('.js'))return /javascript/.test(type);
 if(key.endsWith('.css'))return type.includes('text/css');
 return !type.includes('text/html');
}
async function keep(store,key,res){
 if(!valid(res,key))return false;
 if(key==='index.html'&&!(await res.clone().text()).includes('id="world" aria-label="小院"'))return false;
 try{await store.put(new URL(key,ROOT).href,res.clone());return true}catch{return false}
}
async function save(store,key){
 const url=new URL(key,ROOT).href;
 if(await store.match(url))return true;
 try{
   const target=key==='index.html'?ROOT:(/\.(js|css)$/.test(key)||key==='art/title.webp'||key==='manifest.webmanifest')?url+'?v=7':url;
   // 让图片与带版本号的资源复用浏览器刚刚下载的文件，减少与当前动作争用网络。
   const request=new Request(target,{cache:key==='index.html'?'no-cache':'default',credentials:'same-origin',redirect:'error',priority:'low'});
   const res=await fetch(request);return await keep(store,key,res)
 }catch{return false}
}
let warming=null;
async function fill(){
 const store=await caches.open(CURRENT),keys=FILES.slice(),retry=[];let ok=true;
 async function take(){
  while(keys.length){const key=keys.shift();if(!await save(store,key))retry.push(key)}
 }
 await Promise.all(Array.from({length:2},take));
 if(retry.length>10)ok=false;
 else for(const key of retry){if(!await save(store,key))ok=false}
 if(ok){
  const releaseKeys=(await caches.keys()).filter(n=>n.startsWith(PREFIX)&&n!==CURRENT);
  await Promise.all(releaseKeys.map(n=>caches.delete(n)))
 }
 return ok
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
 if(event.data?.type!=='warm')return;
 if(!warming)warming=fill().catch(()=>false).finally(()=>{warming=null});
 event.waitUntil(warming.then(ok=>event.source?.postMessage({kind:'cached',ok})))
});
self.addEventListener('fetch',event=>{
 const r=event.request,url=new URL(r.url);if(r.method!=='GET'||url.origin!==self.location.origin||r.headers.has('range'))return;
 const key=matchKey(url.href);if(!key)return;
 event.respondWith((async()=>{
  const store=await caches.open(CURRENT),canonical=new URL(key,ROOT).href;
  const cached=await store.match(canonical);
  if(cached&&key!=='index.html')return cached;
  try{
    const res=await fetch(r);
    if(!cached&&key!=='index.html')await keep(store,key,res);
    return res
  }catch{
    if(cached)return cached;
    for(const name of (await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CURRENT).reverse()){
      const older=await (await caches.open(name)).match(canonical);if(older)return older
    }
    return Response.error()
  }
 })())
});
