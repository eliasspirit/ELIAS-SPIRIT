import puppeteer from '/home/user/workspace/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const b=await puppeteer.launch({executablePath:'/home/user/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox'],defaultViewport:{width:430,height:920,deviceScaleFactor:2}});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/es/index.html',{waitUntil:'networkidle2'});
for (const lang of ['de','en','lb']){
  await p.evaluate(l=>{if(!document.getElementById('languageScreen').classList.contains('hidden'))enterSite(l);else setLanguage(l);},lang);
  await new Promise(r=>setTimeout(r,500));
  await p.evaluate(()=>{letterSeed=Math.floor(Math.random()*900000)+7;showLetter();});
  await new Promise(r=>setTimeout(r,2600));
  await p.screenshot({path:'W_'+lang+'.png'});
  const st=await p.evaluate(()=>({w:document.querySelectorAll('#letterBody .w').length,on:document.querySelectorAll('#letterBody .w.on').length,qx:document.getElementById('quill').style.left,qy:document.getElementById('quill').style.top}));
  console.log(lang,JSON.stringify(st));
  await p.evaluate(()=>finishWriting());
  await new Promise(r=>setTimeout(r,400));
  await p.screenshot({path:'WF_'+lang+'.png'});
  await p.evaluate(()=>closeLetter());
  await new Promise(r=>setTimeout(r,600));
}
console.log('errs',errs);
await b.close();
