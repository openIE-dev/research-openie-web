const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:980}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]+'/ai-constellation/credit/')
 await p.evaluate(()=>document.fonts.ready)
 await p.evaluate(()=>{
 for(let i=0;i<2;i++)for(let j=0;j<12;j++){
 e('goal').value=i;e('world').value=j;draw()
 if(e('fits').rows.length!=1+Number(data[i][3*j].fit)||document.documentElement.scrollWidth>innerWidth)throw Error('layout '+innerWidth+' '+document.documentElement.scrollWidth)
 }
 for(let k=0;k<8;k++){e('try').value=k;extra();if(e('extra').rows.length!=4)throw Error('contrast')}
 })
 assert.deepEqual(errors,[]);console.log(width,'24 worlds and 8 interventions passed')
 }}finally{await b.close()}
})()
