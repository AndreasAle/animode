import sharp from 'sharp';import fs from 'fs'
const f=fs.readdirSync('public/assets/products').filter(x=>x.endsWith('.webp'))
const T=200,cols=8;const comp=[]
for(let i=0;i<f.length;i++)comp.push({input:await sharp('public/assets/products/'+f[i]).resize(T,T).png().toBuffer(),left:(i%cols)*T,top:Math.floor(i/cols)*T})
await sharp({create:{width:cols*T,height:Math.ceil(f.length/cols)*T,channels:3,background:'#fff'}}).composite(comp).jpeg().toFile('/private/tmp/claude-501/s/333873533155/scratchpad/p.jpg');console.log(f.join(' '))
