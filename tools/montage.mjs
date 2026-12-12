import sharp from 'sharp'
import fs from 'fs'
const [,, out, cols, w, ...files] = process.argv
const W = +w, C = +cols
const imgs = await Promise.all(files.map(async f => { const b = await sharp(f).resize({ width: W }).png().toBuffer(); const m = await sharp(b).metadata(); return { b, h: m.height } }))
const H = Math.max(...imgs.map(i => i.h)); const rows = Math.ceil(imgs.length / C)
await sharp({ create: { width: W * C, height: H * rows, channels: 3, background: '#888' } }).composite(imgs.map((im, i) => ({ input: im.b, left: (i % C) * W, top: Math.floor(i / C) * H }))).jpeg({ quality: 82 }).toFile(out)
