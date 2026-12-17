const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  for(const width of [1440,390]){
   const p=await browser.newPage({viewport:{width,height:975}})
   const errors=[];p.on('pageerror',e=>errors.push(e.message))
   const root=process.argv[2]+'/ai-constellation/'
   const verify=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url())
   await p.goto(root,{waitUntil:'domcontentloaded'})
   assert.equal(await p.locator('#winners34 .try34').count(),3)
   assert.equal(await p.locator('.off34').count(),6)
   await p.selectOption('#role34','Voice')
   assert.match(await p.innerText('#winners34'),/kokoro/)
   await verify()
   await p.screenshot({path:'../league34-'+width+'.png'})
   await p.locator('.try34').first().click()
   await p.waitForSelector('#trace34 details')
   for(const [i,team] of ['Frontier1','Hybrid1','Open1'].entries()){
    await p.click('[data-stack="'+team+'"]')
    for(let n=0;n<12;n++){
     await p.selectOption('#cue34',{index:n})
     assert.equal(await p.locator('#trace34 details[data-check]').count(),11)
    }
    await p.selectOption('#cue34',{index:i})
    await p.evaluate(()=>document.querySelectorAll('audio').forEach(a=>a.load()))
    await p.waitForFunction(()=>[...document.querySelectorAll('audio')].length===2&&[...document.querySelectorAll('audio')].every(a=>a.duration>0)&&document.querySelector('#reply img').naturalWidth===256)
    await verify()
    await p.screenshot({path:'../console34-'+width+'.png'})
    await p.locator('#bars input').first().fill('4')
    assert.equal(await p.evaluate(()=>document.querySelector('form#fixtures').checkValidity()),false)
    await p.locator('#bars input').first().fill('27')
    await p.locator('#bars input').nth(1).fill('16')
    assert.match(await p.innerText('#mode34'),/Custom/i)
    if(process.argv[3]==='live'&&width===1440){
     await p.click('#start')
     await p.waitForFunction(()=>/checks passed|incomplete/.test(document.getElementById('result34').textContent),null,{timeout:260000})
     console.log(team,await p.innerText('#result34'),await p.innerText('#notice'))
     assert.equal(await p.locator('#trace34 details[data-check]').count(),11)
     await p.waitForFunction(()=>document.querySelector('#reply audio').duration>0&&document.querySelector('#reply img').naturalWidth===256)
     assert.equal(await p.locator('#trace34 img').count(),3)
     await p.screenshot({path:'../run34-'+team+'.png'})
    }
    await p.click('#reset34')
   }
   await p.goto(root+'pressure/',{waitUntil:'domcontentloaded'})
   await p.evaluate(()=>document.fonts.ready)
   await p.screenshot({path:'../report34-'+width+'.png'})
   for(const i of [1,0]){
    await p.locator('#toggle button').nth(i).click()
    assert.equal(await p.locator('#standings tbody tr').count(),6)
    for(let j=0;j<6;j++){
     await p.selectOption('#pick',{index:j});assert.equal(await p.locator('.organ').count(),11)
     await p.selectOption('#case',{index:1})
     await p.evaluate(()=>document.querySelectorAll('audio').forEach(a=>a.load()))
     await p.waitForFunction(()=>[...document.querySelectorAll('audio')].length===2&&[...document.querySelectorAll('audio')].every(a=>a.duration>0)&&document.querySelector('#sample img').naturalWidth===256)
     await verify()
    }
    for(let l=0;l<3;l++){
     await p.selectOption('#liga',{index:l})
     for(let j=0;j<11;j++){
      await p.selectOption('#job',{index:j})
      assert.equal(await p.locator('#qual td b').count(),4)
      await verify()
     }
    }
   }
   const [download]=await Promise.all([p.waitForEvent('download'),p.click('#export')])
   assert.equal(await download.failure(),null)
   assert.deepEqual(errors,[])
   console.log(width,'passed')
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
