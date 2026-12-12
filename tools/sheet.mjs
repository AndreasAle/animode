import sharp from 'sharp'
const n=['shadow','sunny','sakura','ace','denim','ivory']
const H=700
const tiles=await Promise.all(n.map(async k=>{const b=await sharp(`src_assets/${k}_cut.png`).resize({height:H}).png().toBuffer();const m=await sharp(b).metadata();return {b,w:m.width}}))
let x=0;const comp=tiles.map(t=>{const c={input:t.b,left:x,top:0};x+=t.w+10;return c})
await sharp({create:{width:x,height:H,channels:3,background:'#c8a2c8'}}).composite(comp).jpeg({quality:80}).toFile('/private/tmp/claude-501/s/333873533155/scratchpad/sheet.jpg')
for(const k of n){const m=await sharp(`src_assets/${k}_cut.png`).metadata();console.log(k,m.width,m.height)}
