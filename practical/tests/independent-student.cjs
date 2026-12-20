// Small reviewer utility: inspect exercises without answer keys/hints or feedback.
// To complete an actual blind review, read the prompt output, derive answers,
// record them separately, then invoke compare. Does not execute PowerShell.
const fs=require('node:fs'),path=require('node:path');
const [,,action,file,answerPath]=process.argv;
if (!['prompt','compare'].includes(action)||!file) { console.error('Usage: node independent-student.cjs prompt FILE | compare FILE ANSWERS.json'); process.exit(2); }
const items=JSON.parse(fs.readFileSync(file,'utf8'));
if(action==='prompt'){
 for(const lab of items){
  console.log('\n=== '+lab.id+' '+lab.title+' ===\n'+lab.scenario);
  for(const t of lab.teaching)console.log(t.heading+': '+t.paragraphs.join('\n'));
  for(const e of lab.evidence)console.log(e.label+':\n'+e.text);
  console.log('Tasks:');
  lab.tasks.forEach((t,i)=>console.log(i+1, t.prompt, t.type==='choice'?t.options.map((x,j)=>j+': '+x).join('\n'):t.starter||''));
  console.log('Assessment:');
  lab.assessment.forEach((q,i)=>console.log(i+1,q.prompt,q.options.map((x,j)=>j+': '+x).join('\n')));
 }
}else{
 const submitted=JSON.parse(fs.readFileSync(answerPath,'utf8')); let tasks=0,checks=0,failed=[];
 const norm=x=>String(x).replace(/\r\n/g,'\n').trim();
 for(const lab of items){
  const s=submitted[lab.id]; if(!s){failed.push(lab.id+' missing');continue;}
  lab.tasks.forEach((t,i)=>{let a=s.tasks?.[i];let ok=t.type==='choice'?a===t.answer:t.answers.some(x=>norm(x)===norm(a));tasks++;if(!ok)failed.push(lab.id+' task '+(i+1)+': '+JSON.stringify(a));});
  lab.assessment.forEach((q,i)=>{checks++;if(s.assessment?.[i]!==q.answer)failed.push(lab.id+' assessment '+(i+1)+': '+JSON.stringify(s.assessment?.[i]));});
 }
 console.log(JSON.stringify({labs:items.length,tasks,checks,failed},null,2));process.exitCode=failed.length?1:0;
}
