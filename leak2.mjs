import puppeteer from '/home/user/workspace/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const b=await puppeteer.launch({executablePath:'/home/user/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox'],defaultViewport:{width:430,height:920}});
const p=await b.newPage();
await p.goto('file:///tmp/es/index.html',{waitUntil:'networkidle2'});
await p.evaluate(()=>enterSite('en'));
await new Promise(r=>setTimeout(r,400));
const hits=await p.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){if(/[\u0600-\u06FF]{3,}/.test(n.nodeValue)){const el=n.parentElement;if(el.offsetParent!==null)out.push(el.tagName+'.'+el.className+' :: '+n.nodeValue.trim().slice(0,100));}}
return out;});
console.log(JSON.stringify(hits,null,1));
await b.close();
