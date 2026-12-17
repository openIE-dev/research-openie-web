const {chromium}=require('playwright-core'), assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [390,1440]){
 const p=await b.newPage({viewport:{width,height:970}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const base=process.argv[2]+'/ai-constellation/'
 await p.goto(base+'try/?stack=frontier2',{waitUntil:'domcontentloaded'})
 await p.evaluate(()=>document.fonts.ready)
 assert.match(await p.innerText('#name'),/Frontier API 2/)
 await p.screenshot({path:'../body-live-'+width+'.png'})
 for(let i=0;i<5;i++){
 await p.locator('#teams button').nth(i).click()
 await p.click('#replay')
 await p.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Recorded example'))
 assert.equal(await p.locator('li.pass').count(),11)
 await p.waitForFunction(()=>document.querySelector('#voice').duration>0&&document.querySelector('#badge').naturalWidth>0)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 }
 assert.match(await p.innerText('#name'),/Frontier Select/)
 assert.match(await p.innerText('#trace'),/Qwen3-14B → gpt-5.5/)
 assert.match(await p.innerText('#trace'),/Qwen3-VL-8B-Instruct → gpt-5.5/)
 assert.match(await p.innerText('#trace'),/claude-opus-5-5/)
 assert.match(await p.innerText('#trace'),/cedar/)
 await p.click('#shuffle')
 assert.equal(await p.locator('li.pass').count(),0)
 assert.equal(await p.locator('#go').isEnabled(),true)
 if(process.argv[3]==='live'&&width===1440){
 await p.click('#go')
 await p.waitForFunction(()=>/Live result|Incomplete/.test(document.querySelector('#status').textContent),null,{timeout:170000})
 console.log(await p.innerText('#status'))
 assert.match(await p.innerText('#status'),/Live result/)
 assert.equal(await p.locator('li.pass,li.fail').count(),11)
 await p.waitForFunction(()=>document.querySelector('#voice').duration>0&&document.querySelector('#badge').naturalWidth>0)
 }
 assert.deepEqual(errors,[])
 console.log(width,'body lab passed')
 await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
