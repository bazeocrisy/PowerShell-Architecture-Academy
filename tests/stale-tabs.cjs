// Regression: independently loaded VM contexts share a simulated localStorage origin.
// No user data or browser storage is touched. The handlers are production handlers.
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=path.resolve(__dirname,'..');
const modules=fs.readdirSync(path.join(root,'content')).sort().filter(f=>f.endsWith('.json')).map(f=>JSON.parse(fs.readFileSync(path.join(root,'content',f))));
const practicalBundle=['toolkit','coding','packaging','troubleshooting','exam'].map(x=>fs.readFileSync(path.join(root,'practical','data-'+x+'.js'),'utf8')).join('\n')+'\n'+fs.readFileSync(path.join(root,'practical','data.js'),'utf8');
const academyCode=fs.readFileSync(path.join(root,'app.js'),'utf8'),practicalCode=fs.readFileSync(path.join(root,'practical','practical.js'),'utf8');
const store={};
class Node {
 constructor(){this.value='';this.textContent='';this.innerHTML='';this.hidden=false;this.dataset={};this.style={};this.handlers={};this.answers={};this.classList={add(){}}}
 addEventListener(e,f){this.handlers[e]=f}
 insertAdjacentHTML(_,html){this.innerHTML+=html}
 focus(){}scrollIntoView(){}
 querySelector(s){const n=/name="([^"]+)"/.exec(s)?.[1],v=this.answers[n];return Number.isInteger(v)?{value:String(v)}:null}
}
function tab(kind,hash){
 const nodes=new Map,events={};let ctx;
 const $=s=>{if(!nodes.has(s))nodes.set(s,new Node);return nodes.get(s)};
 const doc={querySelector:$,querySelectorAll(s){if(kind==='practical'&&s==='.check-task'){const a=vm.runInContext('active',ctx);return a?a.tasks.map((_,i)=>{const b=$('#check-'+i);b.dataset.i=String(i);return b}):[]}return[]}};
 const location={hash},reg={COURSE:modules,document:doc,location,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},window:{addEventListener:(e,f)=>events[e]=f,scrollTo(){},print(){}},confirm:()=>true,FormData:class{constructor(f){this.f=f}get(k){return this.f.answers[k]}},console};
 ctx=vm.createContext(reg);
 if(kind==='practical')vm.runInContext(practicalBundle,ctx);
 vm.runInContext(kind==='practical'?practicalCode:academyCode,ctx);
 return {$,ctx,go(h){nodes.clear();location.hash=h;events.hashchange()}};
}
const key='ps-architecture-academy-v1';
const A=tab('academy','#m1-0'),B=tab('academy','#m11-0');
function runCommand(tab,m){tab.$('#command').value=modules[m-1].sections[0].lab.steps[0].command;tab.$('#run').onclick()}
runCommand(A,1);
const aSaved=store[key];assert.deepEqual(JSON.parse(aSaved)['1'].sections['0'].labs,[0]);
runCommand(B,11);assert.equal(store[key],aSaved);assert.match(B.$('#toast').textContent,/changed in another tab.*reload/i);
assert.equal(B.$('#command').value,modules[10].sections[0].lab.steps[0].command);
assert.notEqual(B.$('#task0').textContent,'✓ Complete');
const bQuiz=B.$('#quiz');modules[10].sections[0].questions.forEach((q,i)=>bQuiz.answers['q'+i]=q.answer);bQuiz.handlers.submit({preventDefault(){},target:bQuiz});
assert.equal(store[key],aSaved);assert.match(B.$('#toast').textContent,/changed in another tab/);
B.$('#reset').onclick();assert.equal(store[key],aSaved);
const C=tab('academy','#m11-0');runCommand(C,11);assert.deepEqual(JSON.parse(store[key])['1'].sections['0'].labs,[0]);assert.deepEqual(JSON.parse(store[key])['11'].sections['0'].labs,[0]);
const storage='ps-academy-practical-v1';
const P=tab('practical','#lab-C01'),Q=tab('practical','#lab-C02');
function setTask(tab,i){const t=vm.runInContext('active.tasks['+i+']',tab.ctx);if(t.type==='code')tab.$('#input-'+i).value=t.answers[0];else tab.$('#task-'+i).answers['task-'+i]=t.answer}
function checkTask(tab,i){setTask(tab,i);tab.$('#check-'+i).onclick()}
checkTask(P,0);const pSaved=store[storage];assert.equal(JSON.parse(pSaved).C01.tasks[0].correct,true);
checkTask(Q,0);assert.equal(store[storage],pSaved);assert.match(Q.$('#toast').textContent,/changed in another tab.*reload/i);assert.notEqual(Q.$('#task-0 .task-status').textContent,'✓ Complete');
const qQuiz=vm.runInContext('active.assessment',Q.ctx);qQuiz.forEach((q,i)=>Q.$('#quiz').answers['quiz-'+i]=q.answer);Q.$('#submit-quiz').onclick();assert.equal(store[storage],pSaved);assert.match(Q.$('#toast').textContent,/changed in another tab/);
Q.$('#reset').onclick();assert.equal(store[storage],pSaved);
const R=tab('practical','#lab-C02');checkTask(R,0);assert.equal(JSON.parse(store[storage]).C01.tasks[0].correct,true);assert.equal(JSON.parse(store[storage]).C02.tasks[0].correct,true);
const E=tab('practical','#lab-E01');
const e=vm.runInContext('active',E.ctx);e.tasks.forEach((_,i)=>setTask(E,i));e.assessment.forEach((q,i)=>E.$('#quiz').answers['quiz-'+i]=q.answer);checkTask(R,1);const rSaved=store[storage];
E.$('#submit-quiz').onclick();assert.equal(store[storage],rSaved);assert.match(E.$('#toast').textContent,/changed in another tab/);
E.$('#retry').onclick();assert.equal(store[storage],rSaved);
console.log('PASS academy and practical: stale task, quiz, reset and exam writes blocked; input and newer saved progress preserved; reload then both records retained.');
