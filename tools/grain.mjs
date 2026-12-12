import sharp from 'sharp'
const n=256,buf=Buffer.alloc(n*n*4)
for(let i=0;i<n*n;i++){const v=Math.floor(Math.random()*256);buf[i*4]=v;buf[i*4+1]=v;buf[i*4+2]=v;buf[i*4+3]=255}
await sharp(buf,{raw:{width:n,height:n,channels:4}}).png({compressionLevel:9}).toFile('public/assets/textures/grain.png')
