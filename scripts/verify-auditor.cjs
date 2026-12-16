const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:980}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]+'/ai-constellation/auditor/')
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 await p.click('#matrix button:nth-child(2)')
 assert.match(await p.innerText('#verdict'),/correct answer triggers/)
 await p.click('#matrix button:nth-child(3)')
 assert.match(await p.innerText('#verdict'),/real error/)
 const n=await p.evaluate(()=>{
 let n=0
 for(let x=0;x<8;x++){
  e('start').value=x
  for(let i=0;i<4;i++){
   e('matrix').children[i].click()
   if(e('verdict').textContent!==titles[get(i>>1,i&1,x).status])throw Error('condition')
   if(!e('circuit').textContent.includes(bits(x)))throw Error('diagram')
   n++
  }
 }
 document.querySelector('details').open=true
 for(let i=0;i<8;i++){
  e('inspect').selectedIndex=i
  for(let j=0;j<e('evidence').options.length;j++){
   e('evidence').selectedIndex=j;e('evidence').onchange()
   if(!e('source').textContent||document.documentElement.scrollWidth>innerWidth)throw Error('display '+i)
  }
 }
 return n})
 assert.equal(n,32)
 assert.deepEqual(errors,[]);console.log(width,n,'pairs')
}}finally{await b.close()}
})()
