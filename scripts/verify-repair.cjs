const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:980}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]+'/ai-constellation/repair/')
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 await p.click('#two');assert.match(await p.innerText('#which'),/011/)
 await p.click('#one');assert.equal(await p.innerText('#answer'),'000 / 001')
 await p.click('#rail button:nth-child(2)');assert.equal(await p.innerText('#answer'),'000 / 000')
 const counts=await p.evaluate(()=>{
 let counts=[]
 for(let i=0;i<4;i++){
 e('version').selectedIndex=i;let both=0
 for(let x=0;x<8;x++){
 e('start').value=x
 for(let w=0;w<256;w++){
 world=w;const [cover,correct]=draw()
 if(cover&&correct)both++
 }
 }
 counts.push(both)
 }
 document.querySelector('details').open=true
 for(let i=0;i<8;i++){
 e('inspect').selectedIndex=i;e('inspect').onchange()
 if(!e('source').textContent.includes('Transcript')||document.documentElement.scrollWidth>innerWidth)throw Error('display '+i)
 }
 return counts})
 assert.deepEqual(counts,[128,256,1024,2048])
 assert.deepEqual(errors,[]);console.log(width,counts)
 }}finally{await b.close()}
})()
