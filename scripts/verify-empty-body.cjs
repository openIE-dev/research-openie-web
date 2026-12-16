const {chromium}=require('playwright-core'), assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const origin=process.argv[2]
 const staticPage=await b.newPage({javaScriptEnabled:false})
 await staticPage.goto(origin+'/ai-constellation/#S22')
 assert.equal(await staticPage.locator('#refs article').count(),76)
 assert.match(await staticPage.innerText('#S22'),/Standard Model/)
 await staticPage.close()
 for(let width of [1440,390]){
 const page=await b.newPage({viewport:{width,height:980}})
 const errors=[],requests=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>requests.push(r.url()))
 await page.goto(origin+'/ai-constellation/')
 await page.waitForSelector('#wireScore h3')
 await page.evaluate(()=>document.fonts.ready)
 assert(!requests.some(s=>s.includes('/ai-constellation/reference.json')||s.includes('/ai-constellation/swap.json')))
 assert.equal(await page.locator('#refs .ref').count(),76)
 await page.click('nav a[href="#paths"]')
 for(let k of [11,13,17,31]){
 await page.click('[data-wire="'+k+'"]')
 assert.match(await page.innerText('#wireScore'),/4 \/ 4/)
 }
 await page.click('[data-wire="17"]')
 await page.click('#wires input[value="16"]')
 assert.match(await page.innerText('#wireScore'),/2 \/ 4/)
 await page.click('[data-wire="11"]')
 const counts=await page.evaluate(async()=>{
 const records=(await (await fetch('/data/ai-has-a-body/paths.json')).json()).cases
 let i=0
 for(const r of records){
 const wires=document.querySelector('#wires')
 for(const input of wires.querySelectorAll('input'))input.checked=!!(+input.value&r.mask)
 document.querySelector('#allow').value=String(r.limit)
 wires.dispatchEvent(new Event('change'))
 if(document.querySelector('#wireScore .num').textContent===r.success+' / 4' && document.querySelectorAll('#wireScore .win').length===r.success)i++
 }
 return i
 })
 assert.equal(counts,96)
 await page.click('[data-wire="13"]')
 await page.locator('#paths').scrollIntoViewIfNeeded()
 await page.screenshot({path:'../paths-'+width+'.jpg'})
 assert.equal(await page.locator('#signature .miss').count(),5)
 assert.equal(await page.locator('#refs #S22').count(),1)
 assert(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(a=>!!document.getElementById(a.hash.slice(1)))))
 await page.click('#best')
 assert.match(await page.innerText('#verdict'),/needs 1 stored bit/)
 await page.fill('#search','Physarum')
 await page.fill('#search','Witsenhausen')
 assert(await page.locator('#refs .ref:visible').count()>0)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 await page.goto(origin+'/papers/ai-has-a-body/',{waitUntil:'domcontentloaded'})
 let prose=page.locator('.paper-prose')
 assert.match(await prose.textContent(),/Three minimal anatomies/)
 assert.match(await prose.textContent(),/1,848/)
 assert.equal(await page.locator('a[href*="empty.zip"]').count()>0,true)
 assert.deepEqual(errors,[])
 console.log('Reference, sources and all 96 designs passed',width)
 await page.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
