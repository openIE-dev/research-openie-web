const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:980}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]+'/ai-constellation/experiments/')
 await p.evaluate(()=>document.fonts.ready)
 assert.deepEqual(errors,[])
 await p.click('#hit')
 assert.match(await p.innerText('#account'),/Correct/)
 await p.click('#pair')
 assert.match(await p.innerText('#account'),/Incorrect/)
 const cases=await p.evaluate(()=>{
 let n=0
 for(let i=0;i<2;i++)for(let x=0;x<8;x++){
 e('mode').value=i;e('start').value=x
 for(let w=0;w<256;w++){
 e('world').value=w;draw()
 const h=e('record').textContent,a=D[i].data[256*x+w]
 if(e('pair').disabled||e('record').rows.length!==5)throw Error('history')
 e('pair').click()
 let v=Number(e('world').value),b=D[i].data[256*x+v]
 if(a[3]===b[3]||a[2]!==b[2]||e('record').textContent!==h)throw Error('witness')
 n++
 }
 if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow')
 }
 for(let i=0;i<8;i++){e('base').value=i;moves();if(!e('difference').textContent.includes(bits(i)))throw Error('base')}
 return n})
 assert.deepEqual(errors,[]);console.log(width,cases,'matched world pairs')
 }}finally{await b.close()}
})()
