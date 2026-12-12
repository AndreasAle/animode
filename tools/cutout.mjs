import sharp from 'sharp'
import { removeBackground } from '@imgly/background-removal-node'
import fs from 'fs'
const src='/private/tmp/claude-501/-Users-zxc-Library-Application-Support-Claude-scratch-workspaces-da98f70a-9f85-4774-90f2-2056a6630b24-96c7bb78-7bf5-4a51-89c7-40f3455ef870-scratch-2026-12-12-89ecb2/007bc3ff-0475-4ee2-a900-d4660eaa9bbb/images'
const names=['shadow','sunny','sakura','ace','denim','ivory']
for(let i=0;i<6;i++){
  const png=await sharp(`${src}/${i+1}.webp`).png().toBuffer()
  fs.writeFileSync(`src_assets/${names[i]}_src.png`,png)
  const blob=await removeBackground(new Blob([png],{type:'image/png'}),{model:'medium',output:{format:'image/png'}})
  fs.writeFileSync(`src_assets/${names[i]}_cut.png`,Buffer.from(await blob.arrayBuffer()))
  console.log('done',names[i])
}
