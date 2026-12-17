const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 const root=process.argv[2]+'/ai-constellation/'
 try{
  for(const width of [390,1440]){
   const p=await browser.newPage({viewport:{width,height:960}})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   const fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url())
   await p.goto(root,{waitUntil:'domcontentloaded'})
   await p.waitForSelector('#swap35')
   await p.locator('#swap35').scrollIntoViewIfNeeded()
   await fits()
   await p.screenshot({path:'../swap35-'+width+'.png'})
   await p.click('#swap35 .act35 a:last-child')
   await p.waitForSelector('.rr button')
   assert.equal(await p.locator('.rr button').count(),96)
   assert.equal(await p.locator('.rr .win').count(),63)
   await fits()
   await p.screenshot({path:'../report35-'+width+'.png'})
   for(let i=0;i<3;i++){
    await p.selectOption('#select',{index:i})
    assert.equal(await p.locator('#detail .card').count(),2)
    await fits()
   }
   await p.locator('.rr').nth(2).locator('button').nth(6).click()
   await p.click('#try35')
   await p.waitForSelector('#path35')
   assert.match(await p.innerText('#path35'),/Gemma 4/)
   assert.equal(await p.inputValue('#cue34'),'6')
   for(const [key,score] of [['Open1',9],['OpenGemma',11]]){
    await p.click('[data-stack="'+key+'"]')
    let wins=0
    for(let n=0;n<16;n++){
     await p.selectOption('#cue34',{index:n})
     assert.equal(await p.locator('#trace34 details').count(),11)
     wins+=Number(await p.locator('#trace34 details[data-check=yes]').count()===11)
    }
    assert.equal(wins,score)
    await p.selectOption('#cue34',{index:6})
    await p.evaluate(()=>document.querySelectorAll('audio').forEach(a=>a.load()))
    await p.waitForFunction(()=>document.querySelectorAll('audio').length===2&&[...document.querySelectorAll('audio')].every(a=>a.duration>0)&&document.querySelector('#reply img').naturalWidth===256)
    await fits()
   }
   await p.evaluate(()=>window.scrollTo(0,0))
   await p.screenshot({path:'../try35-'+width+'.png'})
   await p.locator('#bars input').first().fill('28')
   await p.locator('#bars input').nth(1).fill('14')
   for(const key of ['Open1','OpenGemma']){
    await p.click('[data-stack="'+key+'"]')
    assert.equal(await p.locator('#bars input').first().inputValue(),'28')
    assert.match(await p.innerText('#mode34'),/Custom/i)
   }
   if(width===1440&&process.argv[3]==='live'){
    await p.click('#start')
    await p.waitForFunction(()=>/checks passed|incomplete/.test(document.getElementById('result34').textContent),null,{timeout:260000})
    console.log(await p.innerText('#result34'),await p.innerText('#notice'))
    assert.equal(await p.locator('#trace34 details[data-check]').count(),11)
    assert.equal(await p.locator('#trace34 img').count(),3)
    await p.waitForFunction(()=>document.querySelector('#reply audio').duration>0&&document.querySelector('#reply img').naturalWidth===256)
    await p.screenshot({path:'../fresh35.png'})
   }
   await p.click('#reset34')
   assert.deepEqual(errors,[])
   console.log(width,'transplant trial passed')
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
