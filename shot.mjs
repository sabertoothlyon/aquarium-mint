// Headless screenshot via CDP. Usage: node shot.mjs <url> <out.png> <w> <h> <waitMs> [evalJs]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [url, out, w='1280', h='720', waitMs='6000', evalJs=''] = process.argv.slice(2);
const chrome = spawn(process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
  ['--no-sandbox','--enable-unsafe-swiftshader','--remote-debugging-port=9223',
   `--window-size=${w},${h}`,'about:blank'], {stdio:'ignore'});
const sleep = ms => new Promise(r=>setTimeout(r,ms));
let wsUrl;
for (let i=0;i<50;i++){
  try { const r = await fetch('http://localhost:9223/json/list'); const j = await r.json();
    if (j[0]?.webSocketDebuggerUrl){ wsUrl=j[0].webSocketDebuggerUrl; break; } } catch {}
  await sleep(200);
}
const ws = new WebSocket(wsUrl);
await new Promise(r=>ws.onopen=r);
let id=0; const pending=new Map(); const logs=[];
ws.onmessage = e => { const m=JSON.parse(e.data);
  if (m.id && pending.has(m.id)){ pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method==='Runtime.consoleAPICalled') logs.push(m.params.args.map(a=>a.value??a.description??'').join(' '));
  if (m.method==='Runtime.exceptionThrown') logs.push('EXCEPTION: '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text));
};
const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:1,mobile:+w<+h});
await send('Page.navigate',{url});
await sleep(+waitMs);
if (evalJs){ const r=await send('Runtime.evaluate',{expression:evalJs,returnByValue:true});
  console.log('EVAL:', JSON.stringify(r.result?.result?.value ?? r.result?.exceptionDetails?.exception?.description)); await sleep(800); }
const shot = await send('Page.captureScreenshot',{format:'png'});
writeFileSync(out, Buffer.from(shot.result.data,'base64'));
console.log('saved', out, 'logs:', logs.slice(0,10).join(' | ')||'(none)');
ws.close(); chrome.kill();
