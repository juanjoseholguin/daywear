// node herramientas/fotos.mjs puerto [ids]  -> public/muestra/*.webp
import{spawn}from'node:child_process';import fs from'node:fs';import path from'node:path';
const[,,port,sel]=process.argv,dir=path.resolve('.').replace(/\\/g,'/'),w=t=>new Promise(r=>setTimeout(r,t)),t0=Date.now();
const ch=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${process.env.TEMP}/dt${port}`,'--allow-file-access-from-files','--no-first-run',`file:///${dir}/herramientas/fotos.html`],{stdio:'ignore'});const fin=c=>{ch.kill();process.exit(c)};setTimeout(()=>{console.log('LIMITE');fin(1)},100000);
let p;while(!p){await w(200);try{p=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(p.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const wt=new Map();ws.onmessage=m=>{const d=JSON.parse(m.data);wt.get(d.id)?.(d.result??d)};
const ev=e=>new Promise(r=>{wt.set(++id,r);ws.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression:e,awaitPromise:true,returnByValue:true}}))}).then(r=>{if(r.exceptionDetails)console.log(r.exceptionDetails.exception?.description?.slice(0,300));return r.result?.value});
for(let k=0;k<100&&!(await ev('!!window.R'));k++)await w(200);
const ids=sel?sel.split(','):await ev('IDS');for(const i of ids){const u=await ev(`foto('${i}')`);if(u)fs.writeFileSync(`public/muestra/${i}.webp`,Buffer.from(u.split(',')[1],'base64'))}console.log(ids.length,'fotos',((Date.now()-t0)/1000).toFixed(1)+'s');fin(0);
