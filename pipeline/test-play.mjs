// Run against a production export served locally. Uses the desktop's bundled
// Playwright via NODE_PATH, or a locally installed Playwright package.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root=path.dirname(path.dirname(new URL(import.meta.url).pathname));
const base=process.env.PLAY_TEST_URL || 'http://127.0.0.1:4174';
const banks=fs.readdirSync(path.join(root,'data/quizzes')).filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(path.join(root,'data/quizzes',f),'utf8')));
const allIds=new Set();
for(const b of banks) for(const q of b.questions) {
  assert(!allIds.has(q.id)); allIds.add(q.id);
  assert.equal(q.options.length,4); assert.equal(new Set(q.options).size,4);
  assert(Number.isInteger(q.answer) && q.answer>=0 && q.answer<4);
  assert(q.prompt && q.explanation && q.source.url.startsWith('/11/'));
  assert(!q.options.join('').includes('சரிபார்க்க'));
}
console.log(`PASS: ${allIds.size} unique questions have four distinct choices, an answer and a published source`);

const exported=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})) {
  const file=path.join(dir,e.name);
  if(e.isDirectory())walk(file);else if(e.name==='index.html')exported.push(file);
}}
walk(path.join(root,'out'));
const routes=exported.map(f=>'/'+path.relative(path.join(root,'out'),f).replace(/index\.html$/,'').replaceAll(path.sep,'/'));
const failures=[];let cursor=0;
await Promise.all(Array.from({length:6},async()=>{while(cursor<routes.length){const route=routes[cursor++];const response=await fetch(base+route);if(response.status!==200)failures.push([route,response.status]);}}));
assert.deepEqual(failures,[]);console.log(`PASS: ${routes.length} exported routes return HTTP 200`);
const missing=[];
for(const file of exported) {
  const html=fs.readFileSync(file,'utf8');
  for(const match of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    const href=match[1].replaceAll('&amp;','&');if(!href.startsWith('/')||href.startsWith('//'))continue;
    const url=new URL(href,base);let target=decodeURIComponent(url.pathname);
    if(target.endsWith('/'))target+='index.html';
    if(!fs.existsSync(path.join(root,'out',target)))missing.push([path.relative(root,file),href]);
  }
}
assert.deepEqual(missing,[]);console.log('PASS: internal links across the exported site resolve to files');

const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/play/');await page.getByRole('checkbox').check();
 assert.equal(await page.locator('.play-subject-card').count(),5);
 await page.getByRole('button',{name:'10',exact:true}).click();
 assert.equal(await page.locator('.play-subject-card').count(),0);
 await page.getByRole('checkbox').uncheck();
 assert((await page.locator('.play-subject-card').count())>=5);
 await page.reload();assert.equal(await page.locator('.play-grades button[aria-pressed=true]').innerText(),'10');
 await page.goto(base+'/play/?class=1');assert.equal(await page.locator('.play-grades button[aria-pressed=true]').innerText(),'1');
 console.log('PASS: class selection survives reloads and class-specific return links');
 await page.goto(base+'/play/11/physics/');
 const bank=banks.find(b=>b.id==='11/physics');
 await page.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();
 for(let i=0;i<5;i++) {
   const id=await page.locator('[data-question-id]').getAttribute('data-question-id');
   const q=bank.questions.find(q=>q.id===id);assert(q);
   await page.getByRole('radio').filter({hasText:q.options[q.answer]}).click();
   await page.getByRole('button',{name:'விடையைச் சரிபார் ✓'}).click();
   assert.equal(await page.locator('.quiz-option.correct').count(),1);
   await page.getByRole('button',{name:i===4?'என் முடிவைப் பார் ★':'அடுத்த வினா →'}).click();
 }
 assert((await page.locator('.quiz-result h2').innerText()).includes('5'));
 await page.reload();assert((await page.locator('.quiz-progress-ticket strong').innerText()).includes('100'));
 await page.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();
 const id=await page.locator('[data-question-id]').getAttribute('data-question-id');const q=bank.questions.find(q=>q.id===id);
 const wrong=q.options.find((_,i)=>i!==q.answer);
 await page.getByRole('radio').filter({hasText:wrong}).click();await page.getByRole('button',{name:'விடையைச் சரிபார் ✓'}).click();
 assert.equal(await page.locator('.quiz-option.incorrect').count(),1);
 await page.reload();assert(!(await page.getByRole('button',{name:/மீண்டும் பார்க்க/}).isDisabled()));
 console.log('PASS: shuffled-answer scoring, wrong-answer feedback, personal best and missed-question persistence');

 await page.getByRole('button',{name:'▦ பொருத்துக'}).click();await page.getByRole('button',{name:'4 பொருத்தங்களைக் கண்டுபிடி →'}).click();
 const terms=bank.questions.filter(q=>q.term&&q.options[q.answer].length<180);
 const left=await page.locator('.match-columns>div:first-child button').allTextContents();
 for(const term of left) {const q=terms.find(q=>q.term===term);assert(q);await page.locator('.match-columns>div:first-child').getByRole('button',{name:term,exact:true}).click();await page.locator('.match-columns>div:last-child').getByRole('button',{name:q.options[q.answer],exact:true}).click();}
 assert((await page.locator('.match-feedback').innerText()).includes('அனைத்தையும்'));
 await page.getByRole('button',{name:'✎ படிப்படியான தீர்வு'}).click();
 assert.equal(await page.locator('.step-list li').count(),0);
 await page.getByRole('button',{name:'முதல் படியைப் பார் →'}).click();assert.equal(await page.locator('.step-list li').count(),1);
 console.log('PASS: four-pair matching and progressive worked-example reveal');
 await page.goto(base+'/play/11/physics/');await page.getByRole('button',{name:'◷ நேரச் சவால்',exact:false}).click();
 await page.clock.install();await page.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();
 await page.clock.fastForward(301000);assert(await page.locator('.quiz-result').isVisible());
 assert.equal(await page.locator('.quiz-review-list details').count(),5);
 assert(await page.getByRole('button',{name:'தவறிய 5 வினாக்களை மீண்டும் முயல்'}).isVisible());
 const timedSaved=await page.evaluate(()=>JSON.parse(localStorage.getItem('tnsg:quiz:11/physics')));
 assert(timedSaved.missed.length>=5,'Expired unanswered questions must be saved for retry');
 console.log('PASS: timed challenge expires and shows unanswered questions for review');
 await page.goto(base+'/play/11/physics/');await page.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();
 await page.getByRole('radio').first().focus();await page.keyboard.press('ArrowRight');
 assert.equal(await page.getByRole('radio',{checked:true}).count(),1);
 console.log('PASS: keyboard answer selection');
 await page.goto(base+'/play/11/physics/?chapter='+encodeURIComponent(bank.questions[0].chapter));
 assert.equal(await page.locator('.quiz-settings select').first().inputValue(),bank.questions[0].chapter);
 console.log('PASS: chapter practice links preselect the matching chapter');
 await page.clock.uninstall?.();
 for(const width of [360,390,768,1280]) {
  await page.setViewportSize({width,height:900});await page.goto(base+'/play/');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`Horizontal overflow at ${width}`);
  const brand=await page.locator('.brand').boundingBox();const nav=await page.locator('.main-nav').boundingBox();
  assert(brand.y+brand.height<=nav.y+1 || brand.x+brand.width<=nav.x+1,`Header overlaps at ${width}`);
  await page.screenshot({path:`/tmp/tnschoolguide-play-${width}.png`,fullPage:width===390});
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/play/11/physics/');
 await page.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();await page.screenshot({path:'/tmp/tnschoolguide-quiz-mobile.png',fullPage:true});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
 assert.deepEqual(errors,[]);console.log('PASS: mobile/tablet/desktop layouts and no browser runtime errors');
 await page.setViewportSize({width:360,height:900});
 await page.evaluate(()=>{localStorage.setItem('theme','dark');localStorage.setItem('tnsg:fs','1.4');});
 for(const route of ['/play/','/play/11/physics/']) {
  await page.goto(base+route);
  if(route.includes('/physics/'))await page.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();
  assert(await page.evaluate(()=>document.documentElement.dataset.theme==='dark'));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Overflow with enlarged text');
 }
 await page.screenshot({path:'/tmp/tnschoolguide-quiz-dark-large.png',fullPage:true});
 console.log('PASS: dark mode and enlarged text fit a 360px phone');
 const blocked=await browser.newContext();await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('storage disabled')}}));
 const privatePage=await blocked.newPage();await privatePage.goto(base+'/play/11/physics/');await privatePage.getByRole('button',{name:'விளையாடத் தொடங்கு →'}).click();
 assert(await privatePage.locator('[data-question-id]').isVisible());await blocked.close();
 console.log('PASS: play works with local storage blocked');
} finally {await browser.close();}
