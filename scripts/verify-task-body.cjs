const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
 for(let width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:970}}),errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await page.goto(process.argv[2]+'/ai-constellation/tasks/')
 await page.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 assert.equal(await page.locator('section').count(),7)
 assert.equal(await page.locator('#mapgrid [data-cell]').count(),168)
 assert.equal(await page.locator('#task option').count(),257)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.click('#blind')
 assert.match(await page.innerText('#readBits'),/Bit 3/)
 await page.click('#tie')
 const before=await page.innerText('#readBits')
 await page.click('#alt');assert.notEqual(await page.innerText('#readBits'),before)
 await page.locator('[data-cell="170,timed,shift,none"]').click()
 assert.match(await page.innerText('#readBits'),/Public cues/)
 await page.selectOption('#task','late')
 assert.match(await page.innerText('#readBits'),/Bit 2/)
 if(width===1440)assert.equal(await page.evaluate(()=>{
 let n=0
 for(let t of Array.from($('task').options,a=>a.value))for(let r of rs)for(let f of fs)for(let e of es){
 preset(t,r,f,e)
 let [bits,links]=lookup(t,r,f,e)
 if($('drawing').querySelectorAll('path').length!==links||$('drawing').querySelectorAll('rect').length!==bits+3)throw Error('Drawing mismatch')
 n++
 }
 return n}),6168)
 assert.deepEqual(errors,[]);console.log('Task atlas checks passed',width);await page.close()
 }
 }finally{await browser.close()}
})()
