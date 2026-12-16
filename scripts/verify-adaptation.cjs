const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
 for(let width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:970}}),errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await page.goto(process.argv[2]+'/papers/ai-has-a-body/')
 await page.getByText('Replay the supplied rule',{exact:true}).first().click()
 await page.waitForFunction(()=>document.querySelector('img[src$="adaptation.svg"]').naturalWidth>0)
 await page.locator('img[src$="adaptation.svg"]').first().scrollIntoViewIfNeeded()
 await page.screenshot({path:'../rt-reader'+width+'.jpg'})
 await page.locator('a[href="/ai-constellation/adaptation/"]').first().click()
 await page.waitForSelector('#stream circle',{state:'attached'})
 await page.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 assert.equal(await page.locator('section').count(),6)
 assert.equal(await page.locator('#stream circle').count(),16)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.selectOption('#chance','0.125')
 assert.match(await page.innerText('#cross'),/7 pairs/)
 await page.click('#reset')
 assert.match(await page.innerText('#selected'),/Pair 35/)
 await page.click('#event')
 assert.match(await page.innerText('#selected'),/Pair 37.*Wrong choice/)
 await page.click('#next')
 assert.match(await page.innerText('#states'),/Flip the estimate/)
 await page.click('#cut')
 await page.selectOption('#gap','8')
 await page.selectOption('#offset','7')
 assert.match(await page.innerText('#readout'),/offset 7/)
 assert.equal(await page.evaluate(()=>{
 for(let i=1;i<=1024;i++){
 replay(i)
 if(!el('selected').textContent.startsWith('Pair '+i+' ')||el('nearby').children.length!==5||el('states').children.length!==4)throw Error('Pair '+i)
 }
 for(let r of sweep){
 el('gap').value=r[0];options();el('offset').value=r[1];display()
 if(!el('readout').textContent.includes(r[2]+' errors against '+r[3]))throw Error('Stress row '+r)
 }
 return sweep.length
 }),616)
 assert.deepEqual(errors,[]);console.log('Adaptation checks passed',width);await page.close()
 }
 }finally{await browser.close()}
})()
