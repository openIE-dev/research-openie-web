const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(let width of [1440,390]){
 const p=await browser.newPage({viewport:{width,height:970}}),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await p.goto(process.argv[2]+'/ai-constellation/feedback/')
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 assert.equal(await p.locator('section').count(),6)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.equal(await p.locator('#binding tr').count(),5)
 assert.match(await p.innerText('#detail'),/reverses/)
 await p.click('#switchkind')
 assert.match(await p.innerText('#detail'),/stays fixed/)
 await p.selectOption('#format','plain')
 await p.selectOption('#size','0')
 assert.match(await p.innerText('body'),/Every draw starts fresh/)
 const timelines=await p.evaluate(()=>{
 let n=0
 for(let f of ['plain','raw'])for(let i=7101;i<=7112;i++)for(let l of letters){
 el('format').value=f;el('world').value=i;el('letter').value=l;draw()
 if(el('timeline').querySelectorAll('rect').length!==48)throw Error('Timeline incomplete')
 n++}
 for(let i=2;i<=96;i++){el('point').value=i;inspect();if(!el('pk').textContent.startsWith('Decision '+i+' '))throw Error('Wrong step')}
 return n})
 assert.equal(timelines,192)
 assert.deepEqual(errors,[])
 console.log(width,timelines,'timelines and 95 transitions')
 await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
