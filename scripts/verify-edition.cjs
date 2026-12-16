const {chromium}=require('playwright-core'), assert=require('node:assert/strict')
const origin=process.argv[2],guide=process.argv[3]||origin+'/ai-constellation/pairing/'
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
for (const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:920}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(guide,{waitUntil:'domcontentloaded'})
 await page.evaluate(()=>document.fonts.ready)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.screenshot({path:'../pair'+width+'.png'})
 await page.click('#leagues button:nth-child(3)')
 await page.click('#choices button:nth-child(7)')
 assert.match(await page.innerText('#pair'),/Qwen3-VL-32B → Claude Opus 5.5/)
 assert(await page.evaluate(()=>roles.every((_,j)=>[0,1,2].every(l=>[0,1,2,3].every(n=>!!models[pool[j][l][n]])))))
 assert.equal(await page.locator('#whole button').count(),11)
 await page.click('#run')
 assert.match(await page.innerText('#trace'),/stale cue/)
 assert.match(await page.innerText('#answer'),/23/)
 await page.selectOption('#fault',{index:2})
 await page.click('#run')
 assert.match(await page.innerText('#answer'),/Abstained/)
 await page.click('#example')
 assert.match(await page.innerText('#status'),/Qualifying points/)
 const upload=async data=>page.setInputFiles('#upload',{name:'data.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
 const x=await page.evaluate(()=>sheet(true))
 if(process.argv[3]){
 const fs=require('node:fs')
 fs.writeFileSync('practice.json',JSON.stringify(x.bodies[0]))
 for(const fault of ['clean','stale','plot','timeout']){
 const run=JSON.parse(require('node:child_process').execFileSync('python3',['pairing/harness.py','practice.json','--fault',fault]))
 assert.equal(run.ledger.result?.value,fault==='timeout'?undefined:23)
 }
 }
 x.bodies.forEach(b=>b.slots.forEach(s=>{s.revision='v1'}))
 await upload(x)
 await page.waitForFunction(()=>document.querySelector('#status').innerText.includes('Local, unverified')&&document.querySelector('#status').innerText.includes('Qualifying points'))
 x.bodies[0].slots.pop()
 await upload(x)
 await page.waitForFunction(()=>document.querySelector('#status').innerText.includes('complete manifests'))
 assert.deepEqual(errors,[])
 console.log(width,'pairing, recovery, scoring OK')
 if(process.argv[3])continue
 await page.goto(origin+'/tv/?film=spellcheck#premieres',{waitUntil:'domcontentloaded'})
 await page.waitForFunction(()=>document.querySelector('#ed-video').src.includes('spellcheck.mp4'))
 assert.equal(await page.locator('#ed-list button').count(),9)
 await page.fill('#ed-search','AI Has A Body')
 await page.locator('#ed-list button:visible').first().click()
 await page.waitForFunction(()=>document.querySelector('#ed-video').currentTime>0.05)
 assert.match(await page.getAttribute('#ed-source','href'),/ai-has-a-body/)
 await page.locator('#ed-video').evaluate(v=>v.pause())
 await page.locator('#premieres').screenshot({path:'../tv'+width+'.png'})
 console.log(width,'TV OK',errors)
 await page.close()
}
if(!process.argv[3]){
 const p=await browser.newPage()
 await p.goto(origin+'/radio/?ep=ep32-three-essays',{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>window.openieRadio?.getNowPlaying()?.studio_deck?.episode_id==='ep32-three-essays')
 for (const slug of ['ep32-three-essays','ep33-ai-has-a-body']){
 await p.goto(origin+'/transcripts/'+slug+'/',{waitUntil:'domcontentloaded'})
 const transcript=p.locator('#spoken-transcript')
 await transcript.scrollIntoViewIfNeeded()
 await transcript.waitFor({state:'visible'})
 assert.match(await transcript.innerText(),/Heart/)
 assert.match(await transcript.innerText(),/Michael/)
 }
 console.log('Radio deep link and transcripts OK')
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
