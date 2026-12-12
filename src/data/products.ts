import type { Product } from '@/types'
import { asset } from '@/lib/asset'

const S = ['XS', 'S', 'M', 'L', 'XL']
const FW = ['40', '41', '42', '43', '44', '45']
const img = (id: string) => asset(`assets/products/${id}.webp`)

export const products: Product[] = [
  {
    id: 'shadow-outer', characterId: 'shadow', name: 'Nightfall Hooded Longcoat', category: 'Outerwear', price: 420,
    colorName: 'Charcoal Black', colorFamily: 'Black', colorHex: '#1c1c1e', sizes: S, image: img('shadow-outer'),
    description: 'A floor-grazing technical coat with a detachable-feel hood, double-zip front and utility chest pockets. Cut oversized to drape over layers.',
    details: ['Water-repellent technical twill', 'Double-zip storm front', 'Sleeve badge detail', 'Oversized fit — size down for a closer drape'],
  },
  {
    id: 'shadow-tee', characterId: 'shadow', name: 'Umbra Heavy Crew Tee', category: 'Tops', price: 78,
    colorName: 'Washed Black', colorFamily: 'Black', colorHex: '#232325', sizes: S, image: img('shadow-tee'),
    description: 'A heavyweight, garment-dyed crew tee with a slightly dropped shoulder and a long, clean hem. The quiet base of every Shadow layer.',
    details: ['280gsm combed cotton', 'Garment dyed and enzyme washed', 'Boxy, slightly cropped body'],
  },
  {
    id: 'shadow-pants', characterId: 'shadow', name: 'Obsidian Cargo Trousers', category: 'Bottoms', price: 195,
    colorName: 'Soft Black', colorFamily: 'Black', colorHex: '#262628', sizes: S, image: img('shadow-pants'),
    description: 'Wide-leg cargo trousers with articulated pocket flaps, an adjustable belt and a ribbed cuff that stacks over the sneaker.',
    details: ['Cotton-nylon ripstop', 'Webbing belt with metal buckle', 'Large bellows cargo pockets'],
  },
  {
    id: 'shadow-shoes', characterId: 'shadow', name: 'Midnight Chunk Runner', category: 'Footwear', price: 240,
    colorName: 'Black / White Sole', colorFamily: 'Black', colorHex: '#111113', sizes: FW, image: img('shadow-shoes'),
    description: 'A paneled high-top runner on a sculpted white-edged sole. Built to anchor a head-to-toe black silhouette.',
    details: ['Mesh and synthetic suede upper', 'Cushioned EVA midsole', 'Lace-up with padded collar'],
  },
  {
    id: 'sunny-outer', characterId: 'sunny', name: 'Solar Panel Windbreaker', category: 'Outerwear', price: 310,
    colorName: 'Mustard Yellow', colorFamily: 'Yellow', colorHex: '#e0a91d', sizes: S, image: img('sunny-outer'),
    description: 'A voluminous, packable windbreaker in sun-bleached mustard with contrast webbing panels at the sleeves and a deep, hand-warming pocket line.',
    details: ['Crinkled nylon shell', 'Contrast webbing sleeve panels', 'Drop-shoulder, cropped hem', 'Layers over hoodies'],
  },
  {
    id: 'sunny-pants', characterId: 'sunny', name: 'Ash Parachute Cargo Pants', category: 'Bottoms', price: 210,
    colorName: 'Ash Grey', colorFamily: 'Grey', colorHex: '#4b4f52', sizes: S, image: img('sunny-pants'),
    description: 'Voluminous parachute cargos with a utility strap at the waist, gathered hems and side pockets that hold their shape.',
    details: ['Washed technical cotton', 'Elasticated gathered cuffs', 'Utility tab waist detail'],
  },
  {
    id: 'sunny-shoes', characterId: 'sunny', name: 'Amber Trail Runner', category: 'Footwear', price: 225,
    colorName: 'Amber / Graphite', colorFamily: 'Yellow', colorHex: '#c98f14', sizes: FW, image: img('sunny-shoes'),
    description: 'A chunky trail-inspired runner with amber overlays on a graphite base — the loudest thing about a very loud outfit.',
    details: ['Mesh and ripstop upper', 'Lugged rubber outsole', 'Speed-lace system'],
  },
  {
    id: 'sakura-outer', characterId: 'sakura', name: 'Petal Shell Parka', category: 'Outerwear', price: 480,
    colorName: 'Cloud White / Rose', colorFamily: 'Pink', colorHex: '#f3e8ee', sizes: S, image: img('sakura-outer'),
    description: 'An exaggerated, off-the-shoulder parka with oversized cuffs, rose drawcord hardware and a graphic sleeve patch. Worn open, it frames everything beneath.',
    details: ['Lightweight shell with taped seams', 'Rose contrast hardware', 'Oversized wide sleeve', 'Two-way front zips'],
  },
  {
    id: 'sakura-pants', characterId: 'sakura', name: 'Rose Flight Pants', category: 'Bottoms', price: 190,
    colorName: 'Hot Rose', colorFamily: 'Pink', colorHex: '#e0307a', sizes: S, image: img('sakura-pants'),
    description: 'Balloon-leg flight pants in saturated rose with a graphic hip print and gathered ankle cuffs.',
    details: ['Soft cotton-poly twill', 'Graphic hip print', 'Elasticated ankle cuff'],
  },
  {
    id: 'sakura-shoes', characterId: 'sakura', name: 'Bloom Platform Boot', category: 'Footwear', price: 260,
    colorName: 'Rose / White', colorFamily: 'Pink', colorHex: '#ee4c8b', sizes: FW, image: img('sakura-shoes'),
    description: 'Sculpted high-top platform boots with exaggerated tongues and a stacked outsole. Statement footwear, surprisingly light.',
    details: ['Paneled synthetic upper', 'Stacked lightweight sole', 'Lace-up with pull loops'],
  },
  {
    id: 'ace-outer', characterId: 'ace', name: 'Emerald Varsity Jacket', category: 'Outerwear', price: 450,
    colorName: 'Emerald Green', colorFamily: 'Green', colorHex: '#1f7a3a', sizes: S, image: img('ace-outer'),
    description: 'A heavyweight wool-blend varsity with leather-effect shoulder panels, ivory piping and ribbed hem and cuffs. Built like a team jacket, cut like a campaign piece.',
    details: ['Melton wool blend body', 'Faux-leather shoulder panels', 'Snap-button front', 'Striped rib trim'],
  },
  {
    id: 'ace-pants', characterId: 'ace', name: 'Ecru Wide Trousers', category: 'Bottoms', price: 175,
    colorName: 'Cream', colorFamily: 'Cream', colorHex: '#e5dcc3', sizes: S, image: img('ace-pants'),
    description: 'Relaxed, wide-leg drawstring trousers in a washed cotton-twill. They pool gently over the sneaker.',
    details: ['Washed cotton twill', 'Drawcord waist with red aglets', 'Full-length wide leg'],
  },
  {
    id: 'ace-shoes', characterId: 'ace', name: 'Court Low Sneaker', category: 'Footwear', price: 140,
    colorName: 'Black / Cream', colorFamily: 'Black', colorHex: '#1a1a1a', sizes: FW, image: img('ace-shoes'),
    description: 'A canvas low-top with a vulcanised cream sole and contrast laces. Court heritage, clean as a fresh line.',
    details: ['Canvas upper', 'Vulcanised rubber sole', 'Cream waxed laces'],
  },
  {
    id: 'denim-outer', characterId: 'denim', name: 'Indigo Boxy Denim Jacket', category: 'Outerwear', price: 290,
    colorName: 'Steel Indigo', colorFamily: 'Blue', colorHex: '#4a73a6', sizes: S, image: img('denim-outer'),
    description: 'A relaxed trucker with chest flap pockets, ribbed hem and cuffs and a soft, broken-in wash. A forever jacket.',
    details: ['12oz cotton denim', 'Ribbed knit hem and cuffs', 'Button and zip front', 'Relaxed, slightly boxy fit'],
  },
  {
    id: 'denim-tee', characterId: 'denim', name: 'Chalk Layering Tee', category: 'Tops', price: 64,
    colorName: 'Chalk White', colorFamily: 'Cream', colorHex: '#f1f0ec', sizes: S, image: img('denim-tee'),
    description: 'An easy, long-line tee in soft chalk white, made to be worn under open outerwear.',
    details: ['Organic cotton jersey', 'Extended body length', 'Pre-washed for softness'],
  },
  {
    id: 'denim-pants', characterId: 'denim', name: 'Dusk Cuffed Trousers', category: 'Bottoms', price: 165,
    colorName: 'Dusk Navy', colorFamily: 'Blue', colorHex: '#2c3144', sizes: S, image: img('denim-pants'),
    description: 'Wide, slightly tapered trousers in deep dusk navy with a generous turn-up that shows off the sneaker.',
    details: ['Heavy cotton twill', 'Generous turn-up cuff', 'Wide straight leg'],
  },
  {
    id: 'denim-shoes', characterId: 'denim', name: 'Harbor Canvas Sneaker', category: 'Footwear', price: 120,
    colorName: 'Navy / White', colorFamily: 'Blue', colorHex: '#26304a', sizes: FW, image: img('denim-shoes'),
    description: 'Classic canvas low-tops with a white toe cap and sole, finished with crisp white laces.',
    details: ['Cotton canvas upper', 'Vulcanised sole', 'Rubber toe cap'],
  },
  {
    id: 'ivory-outer', characterId: 'ivory', name: 'Champagne Oversized Trench', category: 'Outerwear', price: 520,
    colorName: 'Warm Camel', colorFamily: 'Brown', colorHex: '#c2a075', sizes: S, image: img('ivory-outer'),
    description: 'A fluid, oversized trench in warm camel with wide notch lapels, strap cuffs and an impeccably long hang.',
    details: ['Cotton-gabardine shell', 'Strap sleeve tabs', 'Storm-flap back', 'Full-length oversized silhouette'],
  },
  {
    id: 'ivory-vest',  characterId: 'ivory', name: 'Umber Waistcoat Dress', category: 'Tops', price: 340,
    colorName: 'Umber Brown', colorFamily: 'Brown', colorHex: '#4a3326', sizes: S, image: img('ivory-vest'),
    description: 'A tailored waistcoat-dress with double belts and a side slit, worn with an open collar and a loosened tie.',
    details: ['Wool-crepe blend', 'Double buckled belt', 'Side slit hem', 'Layer-friendly fit'],
  },
  {
    id: 'ivory-shoes', characterId: 'ivory', name: 'Umber Leather Ankle Boot', category: 'Footwear', price: 280,
    colorName: 'Umber Brown', colorFamily: 'Brown', colorHex: '#3b2a20', sizes: ['36', '37', '38', '39', '40', '41'], image: img('ivory-shoes'),
    description: 'A sleek leather ankle boot with a slim block heel and a polished, almost liquid finish.',
    details: ['Calf leather upper', 'Leather-lined', 'Slim block heel'],
  },
]

export const productById = new Map(products.map((p) => [p.id, p]))
export const getProduct = (id: string) => productById.get(id)
export const productsFor = (characterId: string) => products.filter((p) => p.characterId === characterId)
