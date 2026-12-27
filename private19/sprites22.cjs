// Extract only the CSS viewport used by each static background at 21.0.
const sharp=require('sharp'),path=require('node:path')
async function bundle(){
 for(const [name,y] of Object.entries({cold:.19,warm:.568,range:.94,storm:0})){
   const storm=name==='storm'
   for(const pale of [false,true]){
     const left=Math.round(1122*(1-1/(storm?2.95:7.5))*(storm?(pale?.237:.99):(pale?.4025:.983)))
     const top=storm?0:Math.round(1402*(1-1/5.72)*y)
     const rect={left,top,width:storm?381:150,height:storm?390:245}
     const file=path.join(__dirname,'tip-'+name+'-'+(pale?'light':'dark')+'-22.webp')
     const info=await sharp(path.join(__dirname,(storm?'storm':'seasons')+'-21.webp')).extract(rect).webp({quality:94}).toFile(file)
     console.log(path.basename(file),info.size)
   }
 }
}
bundle().catch(e=>{console.error(e);process.exitCode=1})
