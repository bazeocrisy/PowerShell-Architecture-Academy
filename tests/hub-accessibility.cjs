const {chromium}=require('playwright');
const fs=require('fs'), path=require('path');
process.chdir(path.join(__dirname,'..'));
const axe=fs.readFileSync(process.env.AXE_PATH || require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,headless:true,args:['--no-sandbox','--single-process','--disable-dev-shm-usage','--allow-file-access-from-files']});
let failed=false;
const p=await b.newPage();
for(const file of ['index.html','study-plan.html','accessibility.html']){
  for(const width of [1280,320]){
    await p.setViewportSize({width,height:850});
    await p.goto('file://'+path.resolve(file));
    await p.evaluate(axe);
    const out=await p.evaluate(async()=>{const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),passes:r.passes.length,scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth}})
    console.log(JSON.stringify({file,width,...out}));
    if(out.violations.length||out.scrollWidth>width+1)failed=true;
    await p.keyboard.press('Tab');const focus=await p.evaluate(()=>({active:document.activeElement.textContent.trim(),visible:document.activeElement.getBoundingClientRect().top>=0}));console.log('first tab',focus);
    if(!focus.active.startsWith('Skip')||!focus.visible)failed=true;
    if(focus.active.startsWith('Skip')){await p.keyboard.press('Enter');const dest=await p.evaluate(()=>({tag:document.activeElement.tagName,id:document.activeElement.id,scrollY}));console.log('after skip',dest);if(dest.id!==({ 'index.html':'paths','study-plan.html':'study-content','accessibility.html':'statement'})[file])failed=true;await p.keyboard.press('Tab');console.log('next',await p.evaluate(()=>document.activeElement.textContent.trim()))}
    await p.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});
    const spacing=await p.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,clipped:[...document.querySelectorAll('a, p, h1,h2,h3,small')].filter(x=>x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!=='inline').map(x=>x.textContent.trim().slice(0,70))}));console.log('spacing',spacing);if(spacing.scrollWidth>width+1||spacing.clipped.length)failed=true;
    
  }
}
await b.close();if(failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)})
