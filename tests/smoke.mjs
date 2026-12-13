import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9500+width%100;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  check(`${width} title`,await ev(`document.title.includes("Eagle BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} overview bars 11`,await ev(`document.querySelectorAll(".bar-row").length===11`));
  check(`${width} fact 53 present`,await ev(`document.body.textContent.includes("53")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} species 11`,await ev(`document.querySelectorAll("#spGrid .card").length===11`));
  await ev(`document.getElementById("q").value="pallas";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search filters to 1`,await ev(`document.querySelectorAll("#spGrid .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("iHab").value="water";document.getElementById("iClue").value="tail";document.getElementById("iCm").value="78";document.getElementById("iGo").click()`);
  check(`${width} identify pallas first`,await ev(`document.querySelector("#iOut li").textContent.includes("Pallas")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();document.getElementById("hGo").click()`);
  check(`${width} density 1.28`,await ev(`document.getElementById("hOut").textContent.includes("1.28")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("sPlace").value="Tanguar Haor";document.getElementById("sAdd").click()`);
  check(`${width} sighting persisted`,await ev(`JSON.parse(localStorage.getItem("eagle-sightings")).length>=1`));
  await ev(`document.querySelectorAll("#tabs button")[5].click();document.getElementById("qStart").click()`);
  check(`${width} quiz 8 questions`,await ev(`document.querySelectorAll("#qBody .card").length===8`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} bangla toggle`,await ev(`document.body.textContent.includes("ঈগল")&&document.documentElement.lang==="bn"`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 http network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} smoke checks passed`);process.exit(fail?1:0);
