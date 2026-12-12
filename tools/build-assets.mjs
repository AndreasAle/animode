import sharp from 'sharp'
import fs from 'fs'
const crops={
 shadow:{outer:[0,.2,1,.62],pants:[.1,.45,.9,.88],tee:[.3,.24,.75,.5],shoes:[.05,.85,.95,1]},
 sunny:{outer:[0,.24,1,.55],pants:[.05,.48,.95,.88],shoes:[0,.85,1,1]},
 sakura:{outer:[0,.3,1,.75],pants:[.15,.68,.85,.92],shoes:[.1,.85,.9,1]},
 ace:{outer:[0,.22,1,.5],pants:[.1,.48,.9,.92],shoes:[.1,.9,.9,1]},
 denim:{outer:[0,.2,1,.5],tee:[.3,.3,.7,.5],pants:[.1,.52,.9,.9],shoes:[0,.88,1,1]},
 ivory:{outer:[0,.2,1,.75],vest:[.25,.25,.75,.65],shoes:[.2,.86,.8,1]},
}
fs.readdirSync('public/assets/products').forEach(f=>fs.unlinkSync('public/assets/products/'+f))
const bg={shadow:'#2b2b2e',sunny:'#e0b43c',sakura:'#d9a6a8',ace:'#4c6b55',denim:'#7d98b0',ivory:'#d8c4a6'}
const meta={}
for(const k of Object.keys(crops)){
  const t=await sharp(`src_assets/${k}_cut.png`).trim({threshold:8}).toBuffer()
  const m=await sharp(t).metadata()
  const out=await sharp(t).resize({height:1600,withoutEnlargement:false}).webp({quality:88,alphaQuality:95}).toBuffer()
  const om=await sharp(out).metadata()
  fs.writeFileSync(`public/assets/characters/${k}.webp`,out)
  await sharp(t).resize({height:900}).webp({quality:82,alphaQuality:90}).toFile(`public/assets/characters/${k}-sm.webp`)
  meta[k]={w:om.width,h:om.height}
  for(const [p,[a,b,c,d]] of Object.entries(crops[k])){
    const L=Math.round(a*m.width),T=Math.round(b*m.height),W=Math.round((c-a)*m.width),H=Math.round((d-b)*m.height)
    const piece=await sharp(t).extract({left:L,top:T,width:W,height:H}).toBuffer()
    const S=Math.max(W,H)
    const sq=await sharp(piece).resize({width:760,height:760,fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).toBuffer()
    await sharp({create:{width:800,height:800,channels:3,background:bg[k]}}).composite([{input:sq,left:20,top:20}]).webp({quality:85}).toFile(`public/assets/products/${k}-${p}.webp`)
  }
}
fs.writeFileSync('tools/meta.json',JSON.stringify(meta,null,1));console.log(meta)
