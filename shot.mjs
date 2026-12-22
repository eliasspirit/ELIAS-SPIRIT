import puppeteer from '/home/user/workspace/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const b=await puppeteer.launch({executablePath:'/home/user/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox'],defaultViewport:{width:430,height:920,deviceScaleFactor:2}});
const p=await b.newPage();
await p.goto('https://eliasspirit.github.io/ELIAS-SPIRIT/',{waitUntil:'networkidle2',timeout:60000});
await new Promise(r=>setTimeout(r,1200));
const btns=await p.$$eval('button,[data-lang]',els=>els.slice(0,8).map(e=>e.textContent.trim().slice(0,20)));
console.log(JSON.stringify(btns));
// click first language option if gate present
const clicked=await p.evaluate(()=>{const c=[...document.querySelectorAll('button,a,div')].find(e=>/Deutsch|العربية|English/i.test(e.textContent.trim())&&e.textContent.trim().length<20);if(c){c.click();return c.textContent.trim()}return 'none'});
console.log('clicked',clicked);
await new Promise(r=>setTimeout(r,1500));
await p.screenshot({path:'/tmp/es/live1.png'});
await p.evaluate(()=>window.scrollTo(0,document.querySelector('.portrait')?document.querySelector('.portrait').getBoundingClientRect().top+window.scrollY-200:800));
await new Promise(r=>setTimeout(r,900));
await p.screenshot({path:'/tmp/es/live2.png'});
await b.close();
