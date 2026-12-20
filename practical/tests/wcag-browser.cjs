'use strict';
// Browser evidence: npm install playwright axe-core in a test environment;
// CHROMIUM=/path/to/chromium AXE_PATH=/path/to/axe.min.js node practical/tests/wcag-browser.cjs
const path=require('path'),assert=require('assert/strict'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
const axe=process.env.AXE_PATH||require.resolve('axe-core/axe.min.js'), url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
(async()=>{
 const b=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'}), errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('dialog',d=>d.accept());
 let scans=0, violations=0, incomplete=0, reflows=0;
 const navigate=async route=>{await p.goto(url+'#'+route);await p.waitForFunction(r=>location.hash==='#'+r && document.querySelector('#view h1')&&(r.startsWith('lab-')?active?.id===r.slice(4):active===null),route);await p.waitForTimeout(70);if(!await p.evaluate(()=>!!globalThis.axe))await p.addScriptTag({path:axe})};
 const scan=async label=>{if(!await p.evaluate(()=>!!globalThis.axe))await p.addScriptTag({path:axe});const r=await p.evaluate(async tags=>{const x=await axe.run({runOnly:{type:'tag',values:tags}});return {violations:x.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:x.incomplete.map(v=>({id:v.id,nodes:v.nodes.length,targets:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),scrollWidth:document.documentElement.scrollWidth,width:innerWidth}},tags);
 scans++;violations+=r.violations.length;incomplete+=r.incomplete.length;if(r.scrollWidth===r.width)reflows++;console.log(JSON.stringify({label,...r}));assert.equal(r.violations.length,0,label+' axe violations');assert.equal(r.scrollWidth,r.width,label+' horizontal page overflow');};
 const labs=async()=>p.evaluate(()=>PRACTICAL.map(l=>({id:l.id,tasks:l.tasks,assessment:l.assessment})));
 const task=async(t,i,correct)=>{if(t.type==='code')await p.locator('#input-'+i).fill(correct?t.answers[0]:'wrong example');else await p.locator('input[name="task-'+i+'"][value="'+(correct?t.answer:(t.answer+1)%t.options.length)+'"]').check()};
 const quiz=async(l,correct)=>{for(const [i,q] of l.assessment.entries())await p.locator('input[name="quiz-'+i+'"][value="'+(correct?q.answer:(q.answer+1)%q.options.length)+'"]').check()};
 try{
   await navigate('home');const catalog=await labs(), routes=['home','track-toolkit','track-coding','track-packaging','track-troubleshooting','track-exam','library','completion',...catalog.map(l=>'lab-'+l.id)];
   for(const w of [1280,320]){await p.setViewportSize({width:w,height:800});for(const r of routes){await navigate(r);await scan(w+' '+r)}}
   // WCAG 1.4.12: text spacing must not clip content at narrow width.
   await p.setViewportSize({width:320,height:800});
   for(const r of ['home','lab-C01','lab-E03','library','completion']){
     await navigate(r);const style=await p.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});
     await scan('320 text spacing '+r);await style.evaluate(e=>e.remove());
   }
   await p.setViewportSize({width:1280,height:800});
   await p.goto(url);await p.reload();await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.className),'skip','initial keyboard focus');
   await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.id),'main');assert.equal(await p.evaluate(()=>location.hash),'');
   // Keyboard activates route, receives heading focus and visible heading.
   await p.locator('a.workbench-card[href="#track-coding"]').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>location.hash==='#track-coding'&&document.activeElement.tagName==='H1');assert.match(await p.title(),/PowerShell coding lab/);
   await p.locator('.track-list a').first().focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>location.hash==='#lab-C01'&&document.activeElement.tagName==='H1');
   assert.equal(await p.evaluate(()=>{let e=document.activeElement;return e.getBoundingClientRect().top>=0&&e.getBoundingClientRect().top<innerHeight}),true);
   await p.locator('#search').fill('no exercise matches this phrase');assert.match(await p.locator('#search-status').innerText(),/No matching/);await p.locator('#search').fill('');assert.match(await p.locator('#search-status').innerText(),/All 45/);
   const practice=catalog.find(l=>l.id==='C01');let ti=practice.tasks.findIndex(t=>t.type==='code');assert(ti>=0);
   await p.locator('#input-'+ti).fill('');await p.locator('[data-i="'+ti+'"]').focus();await p.keyboard.press('Enter');
   assert.equal(await p.evaluate(()=>document.activeElement.id),'input-'+ti);
   assert.match(await p.locator('#task-live-'+ti).textContent(),/enter a response/i);await scan('missing task feedback');
   await task(practice.tasks[ti],ti,false);await p.locator('[data-i="'+ti+'"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('#task-live-'+ti).textContent(),/Not yet correct/);await scan('incorrect task feedback');
   await p.locator('#feedback-'+ti+' summary').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('#feedback-'+ti+' details').getAttribute('open'),'');await scan('expanded worked solution');
   await task(practice.tasks[ti],ti,true);await p.locator('[data-i="'+ti+'"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('#task-live-'+ti).textContent(),/Correct/);await scan('correct task feedback');
   await p.locator('#submit-quiz').focus();await p.keyboard.press('Enter');assert.match(await p.locator('#quiz-result').innerText(),/Question 1/);assert.equal(await p.evaluate(()=>document.activeElement.name),'quiz-0');
   await quiz(practice,false);await p.locator('#submit-quiz').click();await scan('wrong quiz feedback');
   await quiz(practice,true);await p.locator('#submit-quiz').click();await scan('correct quiz feedback');
   for(const e of catalog.filter(l=>l.id.startsWith('E'))){await navigate('lab-'+e.id);assert.equal(await p.locator('.solution').count(),0);
     await quiz(e,true);for(const [i,t] of e.tasks.entries())await task(t,i,false);await p.locator('#submit-quiz').click();await scan(e.id+' failed exam review');
     await p.locator('#retry').click();assert.equal(await p.locator('.solution').count(),0);for(const [i,t] of e.tasks.entries())await task(t,i,true);await quiz(e,true);await p.locator('#submit-quiz').click();assert.match(await p.locator('#quiz-result').innerText(),/Passed/);await scan(e.id+' passed exam review');
   }
   // Fixture is synthetic, used only to expose unlocked document/print state for accessibility checks.
   await p.evaluate(()=>{const v={};for(const l of PRACTICAL){const tasks=l.tasks.map(t=>({value:t.type==='code'?t.answers[0]:t.answer,correct:true})),quiz={answers:l.assessment.map(q=>q.answer),score:l.assessment.length};v[l.id]={tasks,quiz,...(l.id.startsWith('E')?{exam:{tasks,quiz,score:tasks.length+quiz.score,total:tasks.length+quiz.score,passed:true,criticalMisses:[]}}:{})}}localStorage.setItem('ps-academy-practical-v1',JSON.stringify(v))});
   await p.reload();await navigate('completion');assert.equal(await p.locator('#print').count(),1);await scan('unlocked completion');await p.setViewportSize({width:320,height:800});await scan('320 unlocked completion');await p.locator('#learner').fill('Test Student');await p.emulateMedia({media:'print'});assert.equal(await p.locator('#learner').isVisible(),true);await p.emulateMedia({media:'screen'});
   assert.deepEqual(errors,[]);console.log(JSON.stringify({summary:{routes:routes.length,scans,violations,incompleteRuleInstances:incomplete,reflows,keyboard:'initial skip, route heading, missing task/quiz, hint, full review, search',examReviewStates:8,completionPrint:'unlocked screen and print visibility',pageErrors:errors.length}}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
