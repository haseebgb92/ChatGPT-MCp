import assert from 'node:assert/strict';
import {puppeteer} from '../node_modules/chrome-devtools-mcp/build/src/third_party/index.js';
import {renderCursor} from '../bundled/browser-companion/cursor.mjs';
let browser;
try{
 browser=await puppeteer.launch({headless:true,executablePath:(process.env.CHROME_PATH||process.env.HOME+'/.local/bin/google-chrome'),args:['--no-first-run','--disable-background-networking']});
 const page=(await browser.pages())[0];
 await page.setViewport({width:1280,height:800});
 await page.goto('data:text/html,<title>Cursor workload</title><button>Fixture</button>');
 const result=await page.evaluate(async source=>{
  const render=(0,eval)('('+source+')');
  let maxAnimations=0;
  const started=performance.now();
  for(let i=0;i<180;i++){
   render({x:50+(i*37)%1100,y:30+(i*19)%710});
   if(i%4===0)render({ripple:true});
   const c=document.getElementById('advertpreneur-agent-cursor-v1').shadowRoot.firstElementChild;
   maxAnimations=Math.max(maxAnimations,c.getAnimations({subtree:true}).length);
   await new Promise(requestAnimationFrame);
  }
  const host=document.getElementById('advertpreneur-agent-cursor-v1');
  return {count:document.querySelectorAll('#advertpreneur-agent-cursor-v1').length,maxAnimations,pointer:getComputedStyle(host).pointerEvents,elapsed:performance.now()-started,transform:host.shadowRoot.firstElementChild.style.transform};
 },renderCursor.toString());
 assert.equal(result.count,1);assert.equal(result.pointer,'none');assert.ok(result.maxAnimations<=18,result);
 assert.ok(result.transform.includes('translate3d'));
 console.log('PASS sustained cursor workload: 180 movements, one overlay, bounded animations',JSON.stringify(result));
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 const reduced=await page.evaluate(renderCursor,{x:100,y:100});assert.equal(reduced,0);
 await page.evaluate(renderCursor,{hide:true});
 assert.equal(await page.evaluate(()=>document.getElementById('advertpreneur-agent-cursor-v1').shadowRoot.firstElementChild.style.opacity),'0');
 console.log('PASS reduced-motion and human-takeover cursor visibility');
}finally{await browser?.close();}
