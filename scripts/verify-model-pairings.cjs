const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:950}})
 const problems=[]
 p.on('pageerror',e=>problems.push(e.message))
 await p.goto(process.argv[2]+'/ai-constellation/#pairing',{waitUntil:'domcontentloaded'})
 assert.match(await p.innerText('#pairing'),/2.39% WER/)
 await p.goto(process.argv[2]+'/ai-constellation/pairing/?league=1&role=4#build',{waitUntil:'domcontentloaded'})
 assert.match(await p.innerText('#pair'),/Claude Sonnet 5.5 → GPT-5.4/)
 await p.evaluate(()=>document.fonts.ready)
 await p.screenshot({path:'../../grid'+width+'.png'})
 const count=await p.evaluate(()=>{
 let n=0
 for(let l=0;l<3;l++){
 $('leagues').children[l].click()
 for(let j=0;j<11;j++){
 $('choices').children[j].click()
 for(let i=0;i<4;i++){
 $('pairlist').children[i].click()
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
