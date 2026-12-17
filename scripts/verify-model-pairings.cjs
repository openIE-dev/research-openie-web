const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:950}})
 const problems=[]
 p.on('pageerror',e=>problems.push(e.message))
 await p.goto(process.argv[2]+'/ai-constellation/#pairing',{waitUntil:'domcontentloaded'})
 assert.match(await p.innerText('#pairing'),/pairs rated/)
 await p.goto(process.argv[2]+'/ai-constellation/')
 await p.evaluate(()=>document.fonts.ready)
 await p.screenshot({path:'../organs'+width+'.png'})
 assert.equal(await p.locator('#sky .star').count(),152)
 assert.equal(await p.locator('#stacks button').count(),7)
 await p.locator('#n20r12').hover()
 assert.equal(await p.locator('#stacks .member').count(),7)
 await p.locator('#stacks button').first().click()
 assert.match(await p.innerText('#reading17'),/Whisper/i)
 await p.locator('#find20').fill('Kokoro')
 assert.match(await p.innerText('#reading17'),/Talking head/)
 await p.locator('#reset20').click()
 assert.equal(await p.locator('#sky .empty').count(),2)
 await p.locator('#filters17 button').last().click()
 await p.locator('#n20r5').click()
 assert.match(await p.innerText('#reading17'),/unmetered/)
 await p.locator('#flow20').click()
 await p.locator('#n20r0').click()
 assert.match(await p.innerText('#reading17'),/Statistic/)
 await p.locator('#membership20').click()
 await p.locator('#plus20').click()
 assert.notEqual(await p.locator('#sky').getAttribute('viewBox'),'-400 -270 800 540')
 await p.locator('#reset20').click()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 await p.goto(process.argv[2]+'/ai-constellation/pairing/?league=1&role=4#build',{waitUntil:'domcontentloaded'})
 assert.match(await p.innerText('#pair'),/Claude Sonnet 5.5 → GPT-5.4/)
 await p.evaluate(()=>document.fonts.ready)
 await p.goto(process.argv[2]+'/ai-constellation/pairing/',{waitUntil:'domcontentloaded'})
 await p.evaluate(()=>document.fonts.ready)
 await p.screenshot({path:'../rr-grid'+width+'.png'})
 for(let i=0;i<3;i++){
 await p.locator('#tabs button').nth(i).click()
 assert.equal(await p.locator('#division'+i+' a').count(),11)
 assert(await p.locator('#division'+i).isVisible())
 }
 assert.equal(await p.locator('[data-stack]').count(),6)
 await p.locator('.finalgrid details summary').first().click()
 const [download]=await Promise.all([p.waitForEvent('download'),p.locator('[data-stack]').first().click()])
 assert.equal((await download.failure()),null)
 assert.match(await p.innerText('#integration'),/Explicit equation/)
 assert.equal(await p.evaluate(()=>results16.length),132)
 assert.equal(await p.evaluate(()=>results16.filter(x=>x.meetings===3&&x.tier).length),132)
 assert.equal(await p.evaluate(()=>results16.filter(x=>x.api_model==='openai/gpt-realtime-2.1'&&x.hits===10&&x.points===3).length),8)
 assert.equal(await p.locator('#voices17 audio').count(),2)
 await p.evaluate(()=>document.querySelectorAll('#voices17 audio').forEach(a=>a.load()))
 await p.waitForFunction(()=>[...document.querySelectorAll('#voices17 audio')].every(a=>a.duration>0))
 const count=await p.evaluate(()=>{
 let n=0
 for(let l=0;l<3;l++){
 $('leagues').children[l].click()
 for(let j=0;j<11;j++){
 $('choices').children[j].click()
 for(let i=0;i<4;i++){
 $('pairlist').children[i].click()
 const result=measured16(j,i)
 if(result.models.join('/')!==pairFor(j,i).map(x=>x.id).join('/')||!$('marks').innerText.includes(result.tier||'Unrated'))throw Error('wrong model or grade')
 const x=body(i),slots=x.slots.filter(s=>s.variant)
 if(!x.slots.every(s=>s.id&&s.documentation)||slots.length!==2||slots[0].id===slots[1].id||$('pair').textContent!==named(j,i)||document.documentElement.scrollWidth>innerWidth+1)throw Error([l,j,i,$('pair').textContent,document.documentElement.scrollWidth].join(' '))
 n++
 }
 }
 }
 return n
 })
 assert.deepEqual(problems,[])
 console.log(count,width,'passed')
 await p.close()
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
