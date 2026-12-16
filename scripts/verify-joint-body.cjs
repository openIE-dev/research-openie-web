const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try {
 for(let width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:980},offline:false}),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(process.argv[2]+'/ai-constellation/joint/')
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.equal(await p.locator('section').count(),6)
 assert.equal(await p.locator('#flips tbody tr').count(),10)
 assert.match(await p.innerText('#sweep'),/NJH Uab VX/)
 await p.click('#next')
 assert.equal(await p.isDisabled('#left'),true)
 assert.match(await p.innerText('#tick'),/Tick 2/i)
 await p.click('#next')
 await p.selectOption('#supply','3')
 await p.click('#next')
 assert.match(await p.innerText('#account'),/1 \+ 2 − 2 = 1/)
 await p.click('#reset')
 await p.evaluate(()=>{
 for(let z of trace){
  state=z.state
  for(let [k,v] of Object.entries({left:z.seen.L,right:z.seen.R,supply:z.seen.F,shift:z.shift}))if(v!=null)$(k).value=v
  render()
  if(current!==z)throw Error('Mismatch')
 }
 for(let key in data.results)for(let lim=1;lim<=8;lim++){
  $('sense').value=key[0];$('charge').value=key[1];$('limit').value=lim;draw()
  if($('matrix').rows.length!==9||!$('explain').textContent.includes('cost '+data.results[key][lim-1].cost))throw Error('Bad matrix')
 }
 })
 await p.click('#base');await p.selectOption('#charge','0')
 assert.match(await p.innerText('#explain'),/12 optimum/)
 assert.deepEqual(errors,[])
 console.log('Checked controller at',width,'px, 80 events, 32 grouping conditions')
 await p.close()
 }
 }finally{await b.close()}
})()
