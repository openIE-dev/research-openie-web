const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  for(const width of [1440,390]){
   const p=await browser.newPage({viewport:{width,height:940}})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   const url=process.argv[2]+'/ai-constellation/'
   await p.goto(url+'#retrieval',{waitUntil:'domcontentloaded'})
   await p.waitForSelector('[data-cell]')
   await p.evaluate(()=>document.fonts.ready)
   await p.locator('#retrieval').evaluate(x=>x.scrollIntoView())
   await p.screenshot({path:'../rating30-'+width+'.png'})
   assert.match(await p.innerText('#path30'),/Retrieval miss/)
   for(const [i,score] of [10,5,10,13,7,13,10,5,10].entries()){
    const b=p.locator('[data-cell]').nth(i)
    await b.click()
    assert.equal(await b.innerText(),score+'/13')
    assert.equal(await p.locator('.cases30 button:not(.miss30):not(.read30)').count(),score)
   }
   assert.match(await p.innerText('#local30'),/Marin 57.4%/)
   await p.locator('#more30').click()
   assert.equal(await p.locator('#boards30 .item30').count(),73)
   assert.equal(await p.locator('.board30').count(),23)
   await p.fill('#search30','Kokoro')
   assert.equal(await p.locator('#boards30 .item30').count(),1)
   await p.locator('#job30').selectOption({label:'Voice'})
   await p.locator('#roster30').selectOption({label:'Open Weight'})
   await p.click('[data-pick="A"]')
   await p.locator('#pairs').evaluate(x=>x.scrollIntoView())
   await p.screenshot({path:'../pair30-'+width+'.png'})
   assert.match(await p.innerText('.pair30'),/Kokoro/)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   await p.locator('#local30 a[href*="pairing/?pair="]').click()
   await p.waitForFunction(()=>document.querySelector('#active30')?.textContent.includes('Kokoro'))
   assert.match(await p.innerText('#marks'),/10\/10/)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   assert.deepEqual(errors,[])
   console.log(width,'passed')
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
