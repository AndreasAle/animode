import type { Character } from '@/types'
import { asset } from '@/lib/asset'

const c = (id: string) => asset(`assets/characters/${id}.webp`)
const sm = (id: string) => asset(`assets/characters/${id}-sm.webp`)

/** Display order is the order of this array. */
export const characters: Character[] = [
  {
    id: 'shadow', name: 'Shadow', code: '01', collection: 'Collection 01 — Nocturne',
    tagline: 'Mysterious. Rebellious. Unbothered.',
    description: 'Shadow moves through the city after dark in a long hooded technical coat, a heavy black crew and wide cargo trousers. Every layer is the same colour; every texture is different.',
    personality: ['Mysterious', 'Rebellious', 'Confident'],
    outfit: 'Hooded longcoat, crew tee, cargo trousers, chunk runner',
    alt: 'Shadow: young man with black hair in a black hooded longcoat, black tee, cargo trousers and black sneakers',
    image: c('shadow'), imageSm: sm('shadow'),
    theme: { bg: '#2a2b2e', deep: '#121214', ink: '#f1ece2', accent: '#a9adb3' },
    productIds: ['shadow-outer', 'shadow-tee', 'shadow-pants', 'shadow-shoes'],
  },
  {
    id: 'sunny', name: 'Sunny', code: '02', collection: 'Collection 02 — Daybreak',
    tagline: 'Energetic. Optimistic. Fearless.',
    description: 'Sunny wears the sun on his sleeves: a mustard windbreaker over a charcoal hoodie, voluminous parachute cargos and trail runners with an amber glow. Casual, loud, completely himself.',
    personality: ['Energetic', 'Optimistic', 'Fearless'],
    outfit: 'Mustard windbreaker, parachute cargo pants, amber trail runner',
    alt: 'Sunny: young man with blue hair in a mustard yellow windbreaker over a grey hoodie, baggy cargo pants and yellow sneakers',
    image: c('sunny'), imageSm: sm('sunny'),
    theme: { bg: '#d8a42a', deep: '#8a5a06', ink: '#1c1507', accent: '#fff2c4' },
    productIds: ['sunny-outer', 'sunny-pants', 'sunny-shoes'],
  },
  {
    id: 'ace', name: 'Ace', code: '04', collection: 'Collection 04 — Varsity',
    tagline: 'Athletic. Charismatic. Ambitious.',
    description: 'Ace plays to win and dresses like it: an emerald varsity jacket with ivory piping over a white tee, wide cream trousers and clean court sneakers.',
    personality: ['Athletic', 'Charismatic', 'Ambitious'],
    outfit: 'Emerald varsity jacket, wide trousers, court sneaker',
    alt: 'Ace: young man with platinum hair in an emerald green varsity jacket, white tee, cream trousers and black-and-white sneakers',
    image: c('ace'), imageSm: sm('ace'),
    theme: { bg: '#3e5e49', deep: '#18291f', ink: '#eef2e4', accent: '#a9d3b0' },
    productIds: ['ace-outer', 'ace-pants', 'ace-shoes'],
  },
  {
    id: 'sakura', name: 'Sakura', code: '03', collection: 'Collection 03 — Bloom',
    tagline: 'Expressive. Playful. Independent.',
    description: 'Sakura takes up space on purpose: an off-the-shoulder cloud-white parka with rose hardware, rose balloon pants and platform boots that make every sidewalk a runway.',
    personality: ['Expressive', 'Playful', 'Independent'],
    outfit: 'Shell parka, rose flight pants, platform boot',
    alt: 'Sakura: young woman with long dark hair in an oversized white and pink parka, pink trousers and pink platform boots',
    image: c('sakura'), imageSm: sm('sakura'),
    theme: { bg: '#c98d94', deep: '#7c3f4a', ink: '#2a1216', accent: '#ffe3ea' },
    productIds: ['sakura-outer', 'sakura-pants', 'sakura-shoes'],
  },
  {
    id: 'denim', name: 'Denim', code: '05', collection: 'Collection 05 — Indigo',
    tagline: 'Relaxed. Timeless. Creative.',
    description: 'Denim is the easy one in the room: a broken-in indigo trucker over a chalk-white tee, cuffed dusk trousers and canvas sneakers. Nothing forced, nothing missing.',
    personality: ['Relaxed', 'Timeless', 'Creative'],
    outfit: 'Denim jacket, layering tee, cuffed trousers, canvas sneaker',
    alt: 'Denim: young man with messy black hair in a blue denim jacket, white tee, navy trousers and canvas sneakers',
    image: c('denim'), imageSm: sm('denim'),
    theme: { bg: '#6d8ea8', deep: '#2b4259', ink: '#0d1a27', accent: '#dcebf5' },
    productIds: ['denim-outer', 'denim-tee', 'denim-pants', 'denim-shoes'],
  },
  {
    id: 'ivory', name: 'Ivory', code: '06', collection: 'Collection 06 — Atelier',
    tagline: 'Elegant. Refined. Understated.',
    description: 'Ivory dresses in quiet confidence: a camel trench with a long, easy hang over an umber waistcoat dress, finished with leather gloves and ankle boots.',
    personality: ['Elegant', 'Refined', 'Understated'],
    outfit: 'Camel trench, umber waistcoat dress, leather ankle boot',
    alt: 'Ivory: young woman with short light-brown hair in double buns, a beige trench coat over a brown waistcoat dress and brown ankle boots',
    image: c('ivory'), imageSm: sm('ivory'),
    theme: { bg: '#d8c4a3', deep: '#8f7650', ink: '#2a2017', accent: '#fff6e3' },
    productIds: ['ivory-outer', 'ivory-vest', 'ivory-shoes'],
  },
]
