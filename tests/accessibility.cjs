// WCAG-focused browser regression. Requires Playwright, Chromium, and axe-core.
// CHROMIUM_PATH=/path/to/chromium AXE_PATH=/path/to/axe.min.js node tests/accessibility.cjs
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const axePath=process.env.AXE_PATH||require.resolve('axe-core/axe.min.js');
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
const base='file://'+path.resolve(__dirname,'../course.html');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 const violations=[],manual=[],errors=[];let scans=0,reflows=0;
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base);await p.addScriptTag({path:axePath});
 const mods=await p.evaluate(()=>COURSE.map(m=>({n:m.number,title:m.title,sections:m.sections.length})));
 async function go(r){
  await p.evaluate(r=>{location.hash=r},r);
  const mm=/^m(\d+)-(\d+)$/.exec(r);
  if(mm){const m=mods[+mm[1]-1];await p.waitForFunction(([t,i])=>document.querySelector('.chapter-title')?.textContent===t&&document.querySelectorAll('.section-nav a')[i]?.classList.contains('current'),[m.title,+mm[2]]);}
  else await p.waitForFunction(r=>r==='home'?!!document.querySelector('.hero'):!!document.querySelector('h1')?.textContent.includes('Course completion'),r);
 }
 async function scan(name){const a=await p.evaluate(async tags=>{const x=await axe.run({runOnly:{type:'tag',values:tags}});return{violations:x.violations.map(v=>({id:v.id,n:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:x.incomplete.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))}},tags);scans++;if(a.violations.length)violations.push({name,...a});if(a.incomplete.length)manual.push({name,incomplete:a.incomplete})}
 async function reflow(name){reflows++;const d=await p.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth}));if(d.scroll>d.w+1)throw Error(name+' has horizontal page overflow '+JSON.stringify(d));}
 const routes=['home',...mods.flatMap(m=>Array.from({length:m.sections+1},(_,i)=>'m'+m.n+'-'+i)),'certificate'];
 // All 206 routes scanned at desktop using AA rules; all at 320 CSS px for reflow.
 for(const r of process.env.QUICK?['home','m1-0','m1-5','certificate']:routes){await go(r);await scan('desktop '+r);}
 await p.setViewportSize({width:320,height:568});
 for(const r of process.env.QUICK?['home','m1-0','m1-5','certificate']:routes){await go(r);await reflow('320 '+r);}
 // Text-spacing override (WCAG 1.4.12) at narrow viewport.
 await p.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});
 for(const r of ['home','m1-0','m1-5','m25-0','m49-0','certificate']){await go(r);await reflow('320 with text spacing '+r);await scan('320 spaced '+r);}
 await p.reload();await p.addScriptTag({path:axePath});await p.setViewportSize({width:1440,height:900});await go('m1-0');
 await p.reload();await p.addScriptTag({path:axePath});await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.className),'skip');
 // Keyboard-only route from skip link to main, section navigation, course search, actual lab input and quiz submission.
 await p.locator('.skip').focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.id),'main');assert.equal(await p.evaluate(()=>location.hash),'#m1-0');
 await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.textContent.trim()),'← Course overview');
 await p.locator('.section-nav a').nth(1).focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>location.hash==='#m1-1'&&document.activeElement.id==='main');await go('m1-0');
 const firstRadio=p.locator('#quiz input[type=radio]').first(); await firstRadio.focus(); await p.keyboard.press('Space');assert(await firstRadio.isChecked());
 await p.locator('#search').focus();await p.keyboard.type('zzzznonexistent');assert.match(await p.locator('#search-status').textContent(),/No matching/);await p.keyboard.press('Control+a');await p.keyboard.press('Backspace');
 await p.locator('.insert').first().focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.id),'command');assert((await p.locator('#command').inputValue()).length>0);
 await p.locator('#run').focus();await p.keyboard.press('Enter');assert.match(await p.locator('#task0').textContent(),/Complete/);assert.equal(await p.evaluate(()=>document.activeElement.id),'run');await scan('lab complete');
 await p.locator('#clear').focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.id),'command');assert.equal(await p.locator('#command').inputValue(),'');
 await p.locator('#command').fill('invalid-command');await p.locator('#run').focus();await p.keyboard.press('Enter');assert.match(await p.locator('#lab-feedback').textContent(),/Check the syntax/);await scan('lab invalid');
 async function submit(q,correct){for(let i=0;i<q.length;i++){const a=correct?q[i].answer:(q[i].answer+1)%q[i].options.length;const l=p.locator('input[name="q'+i+'"][value="'+a+'"]');await l.focus();await p.keyboard.press('Space');assert(await l.isChecked())}await p.locator('#quiz button').focus();await p.keyboard.press('Enter');assert.match(await p.locator('#quiz-result').textContent(),correct?/100%/:/0%/);assert.equal(await p.locator('.question[aria-describedby]').count(),q.length)}
 const questions=await p.evaluate(()=>COURSE[0].sections[0].questions);await submit(questions,false);await scan('wrong knowledge check');await submit(questions,true);await scan('correct knowledge check');
 await go('m1-5');const q=await p.evaluate(()=>COURSE[0].assessment);await submit(q,false);await scan('wrong assessment');await submit(q,true);await scan('passed assessment without all labs (not mastered)');
 // Isolated training state for unlocked certificate only; real full student test runs separately.
 await p.evaluate(()=>{const st={};for(const m of COURSE){st[m.number]={sections:{},assessment:{score:m.assessment.length,answers:m.assessment.map(q=>q.answer)}};m.sections.forEach((s,i)=>{st[m.number].sections[i]={labs:Array.from({length:s.lab.steps.length+1},(_,j)=>j),quiz:{score:s.questions.length,answers:s.questions.map(q=>q.answer)}}})}localStorage.setItem('ps-architecture-academy-v1',JSON.stringify(st));location.hash='certificate'});
 await p.reload();await p.waitForSelector('.certificate');await p.addScriptTag({path:axePath});await scan('unlocked certificate');await p.locator('#learner').focus();await p.keyboard.type('Accessibility Test');assert.equal(await p.locator('#learner').inputValue(),'Accessibility Test');
 await p.setViewportSize({width:320,height:568});await reflow('unlocked certificate 320');await scan('unlocked certificate 320');
 await go('m1-0');await p.emulateMedia({forcedColors:'active'});await p.locator('#run').focus();assert.equal(await p.locator('#run').evaluate(e=>getComputedStyle(e).outlineStyle),'solid');await p.emulateMedia({forcedColors:'none'});
 // geometric check: representative keyboard focus is at least partly unobscured (2.4.11)
 for(const width of [1440,768,320]){await p.setViewportSize({width,height:568});for(const selector of ['#search','.phase-nav summary','.section-nav a.current','.insert','#command','#run','#quiz input','#quiz button','.chapter-controls a:last-of-type']){const l=p.locator(selector).first();await l.focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');const visible=await p.evaluate(()=>{const e=document.activeElement,r=e.getBoundingClientRect();for(const fx of [.1,.5,.9])for(const fy of [.1,.5,.9]){const x=r.x+r.width*fx,y=r.y+r.height*fy;if(x<0||y<0||x>=innerWidth||y>=innerHeight)continue;const hit=document.elementFromPoint(x,y);if(hit===e||e.contains(hit))return true}return false});assert(visible,'obscured focus '+width+' '+selector)}}
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({routes:routes.length,scans,reflows,keyboard:true,dynamicAssessment:true,certificate:true,forcedColors:true,representativeFocus:true,violations,manualReview:manual},null,2));
 assert.equal(violations.length,0,'axe WCAG violations');
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)})
