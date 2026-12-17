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
   await p.locator('#voice36').scrollIntoViewIfNeeded()
   await fits()
   await p.screenshot({path:'../voice36-'+width+'.png'})
   await p.locator('#voice36 a').first().click()
   await p.waitForSelector('#listen35 audio')
   await p.screenshot({path:'../read36-'+width+'.png'})
   for(let i=0;i<4;i++){
    await p.selectOption('#which',{index:i})
    await p.evaluate(()=>document.querySelectorAll('audio').forEach(a=>a.load()))
    await p.waitForFunction(()=>document.querySelectorAll('audio').length===5&&[...document.querySelectorAll('audio')].every(a=>a.duration>0))
    await fits()
   }
   await p.locator('#summary a').nth(1).click()
   await p.waitForSelector('#voiceCheck audio')
   assert.equal(await p.inputValue('#cue34'),'15')
   for(const [key,score,n] of [['Hybrid1',21,15],['OpenGemma',19,0]]){
    await p.click('[data-stack="'+key+'"]')
    let wins=0
    for(let i=0;i<24;i++){
     await p.selectOption('#cue34',{index:i})
     assert.equal(await p.locator('#trace34 details').count(),11)
     wins+=Number(await p.locator('#trace34 details[data-check=yes]').count()===11)
    }
    assert.equal(wins,score)
    await p.selectOption('#cue34',{index:n})
    await p.evaluate(()=>document.querySelectorAll('audio').forEach(a=>a.load()))
    await p.waitForFunction(()=>document.querySelectorAll('audio').length===3&&[...document.querySelectorAll('audio')].every(a=>a.duration>0)&&document.querySelector('#reply img').naturalWidth===256)
    assert.match(await p.innerText('#voiceCheck'),/One retry/)
    for(const v of ['base','swap','pauses','both','guard']){
     await p.selectOption('#variant36',v)
     await p.evaluate(()=>document.querySelector('#reply audio').load())
     await p.waitForFunction(()=>document.querySelector('#reply audio').duration>0)
     assert.equal(await p.locator('#trace34 details').count(),11)
     await fits()
    }
    await p.evaluate(()=>window.scrollTo(0,0))
    await p.screenshot({path:'../try36-'+key+'-'+width+'.png'})
    await p.locator('#bars input').first().fill('28')
    await p.locator('#bars input').nth(1).fill('14')
    assert.match(await p.innerText('#mode34'),/Custom/i)
    if(width===1440&&(process.argv[3]==='live'||process.argv[3]===key)){
     await p.click('#start')
     await p.waitForFunction(()=>/checks passed|incomplete/.test(document.getElementById('result34').textContent),null,{timeout:260000})
     console.log(key,await p.innerText('#result34'),await p.innerText('#notice'),await p.innerText('#voiceCheck'))
     assert.equal(await p.locator('#trace34 details[data-check]').count(),11)
     assert.equal(await p.locator('#trace34 img').count(),3)
     await p.waitForFunction(()=>document.querySelector('#reply audio').duration>0&&document.querySelector('#reply img').naturalWidth===256)
     assert.match(await p.innerText('#voiceCheck'),/retry/)
     await p.screenshot({path:'../fresh36-'+key+'.png'})
    }
    await p.click('#reset34')
   }
   assert.deepEqual(errors,[])
   console.log(width,'voice check passed')
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
