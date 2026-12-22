import puppeteer from '/home/user/workspace/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const b=await puppeteer.launch({executablePath:'/home/user/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox'],defaultViewport:{width:430,height:920,deviceScaleFactor:2}});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/es/index.html',{waitUntil:'networkidle2'});
await p.evaluate(()=>enterSite('en'));
await new Promise(r=>setTimeout(r,400));
// full flow via deck click
await p.evaluate(()=>{document.querySelector('#tips').scrollIntoView();});
await new Promise(r=>setTimeout(r,300));
await p.evaluate(()=>openDeck());
await new Promise(r=>setTimeout(r,3000));
const s1=await p.evaluate(()=>({hid:document.getElementById('letterView').hidden,w:document.querySelectorAll('#letterBody .w').length}));
console.log('afterDeck',JSON.stringify(s1));
await p.evaluate(()=>document.querySelector('.letter-paper').click());
await new Promise(r=>setTimeout(r,500));
const s2=await p.evaluate(()=>({on:document.querySelectorAll('#letterBody .w.on').length,sign:getComputedStyle(document.querySelector('.letter-sign')).opacity,qop:getComputedStyle(document.getElementById('quill')).opacity}));
console.log('afterClick',JSON.stringify(s2));
await p.screenshot({path:'LX.png'});
await p.evaluate(()=>closeLetter());
await new Promise(r=>setTimeout(r,700));
// language switch while open
await p.evaluate(()=>{letterSeed=777;showLetter();});
await new Promise(r=>setTimeout(r,1200));
await p.evaluate(()=>setLanguage('de'));
await new Promise(r=>setTimeout(r,1200));
console.log('langSwitch',await p.evaluate(()=>({n:document.querySelectorAll('#letterBody .w').length,first:(document.querySelector('#letterBody p')||{}).textContent?.slice(0,40)})));
console.log('errs',errs);
await b.close();
