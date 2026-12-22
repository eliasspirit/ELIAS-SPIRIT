import puppeteer from '/home/user/workspace/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const b=await puppeteer.launch({executablePath:'/home/user/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox'],defaultViewport:{width:430,height:920}});
const p=await b.newPage();
await p.goto('file:///tmp/es/index.html',{waitUntil:'networkidle2'});
await p.evaluate(()=>{enterSite('de');letterSeed=12345;showLetter();});
await new Promise(r=>setTimeout(r,900));
const info=await p.evaluate(()=>{
  let out=[];let n=document.getElementById('letterView');
  while(n&&n!==document.documentElement){const cs=getComputedStyle(n);
    out.push({tag:n.tagName+'.'+n.className,z:cs.zIndex,pos:cs.position,tr:cs.transform,iso:cs.isolation,filt:cs.filter,will:cs.willChange,op:cs.opacity});
    n=n.parentElement;}
  const h=getComputedStyle(document.querySelector('header'));
  return {chain:out, header:{z:h.zIndex,pos:h.position}, vr:document.getElementById('letterView').getBoundingClientRect().toJSON()};
});
console.log(JSON.stringify(info,null,1));
await b.close();
