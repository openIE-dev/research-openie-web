const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(let width of [1440,390]){
 const p=await browser.newPage({viewport:{width,height:970}}),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await p.goto(process.argv[2]+'/papers/ai-has-a-body/')
 await p.waitForFunction(()=>document.querySelector('img[src$="discovery.svg"]').naturalWidth>0)
 await p.locator('img[src$="discovery.svg"]').first().scrollIntoViewIfNeeded()
 await p.screenshot({path:'../ds-reader'+width+'.jpg'})
 await p.locator('a[href="/ai-constellation/discovery/"]').first().click()
 await p.waitForSelector('#circuits svg',{state:'attached'})
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 assert.equal(await p.locator('section').count(),7)
 assert.equal(await p.locator('#circuits svg').count(),3)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.click('#first');assert.match(await p.innerText('#evidence'),/1,048,576/)
 await p.click('#unique');assert.match(await p.innerText('#evidence'),/419158/)
 await p.click('#prev');await p.click('#next')
 await p.selectOption('#mode','alternating')
 await p.click('#toggle');assert.match(await p.innerText('#matrix'),/16,065/)
 await p.click('#toggle');assert.match(await p.innerText('#matrix'),/1,024/)
 assert.equal(await p.locator('#orders tr').count(),6)
 assert.equal(await p.evaluate(()=>{
 let checked=0
 for(let mode of names){
 el('mode').value=mode
 for(let i=1;i<=1024;i++){
 jump(i)
 if(el('evidence').children[1].querySelector('.value').textContent!=data[mode][i-1][1])throw Error(i)
 checked++
 }
 }
 return checked
 }),3072)
 assert.deepEqual(errors,[])
 console.log('Passed 3072 decisions at',width);await p.close()
 }
 }finally{await browser.close()}
})()
