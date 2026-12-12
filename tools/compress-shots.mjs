import sharp from 'sharp'
import fs from 'fs'
const d='docs/screenshots'
for(const f of fs.readdirSync(d).filter(x=>x.endsWith('.png'))){
  await sharp(`${d}/${f}`).jpeg({quality:78,mozjpeg:true}).toFile(`${d}/${f.replace('.png','.jpg')}`)
  fs.unlinkSync(`${d}/${f}`)
}
