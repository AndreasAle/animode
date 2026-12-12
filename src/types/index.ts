export type CharacterId = 'shadow' | 'sunny' | 'sakura' | 'ace' | 'denim' | 'ivory'
export type Category = 'Outerwear' | 'Tops' | 'Bottoms' | 'Footwear'
export type ColorFamily = 'Black' | 'Yellow' | 'Grey' | 'Pink' | 'Cream' | 'Green' | 'Blue' | 'Brown'

export interface Theme {
  /** Primary scene background */
  bg: string
  /** Deeper tone used for floors / vignettes */
  deep: string
  /** Readable text colour on bg */
  ink: string
  accent: string
}

export interface Character {
  id: CharacterId
  name: string
  code: string
  tagline: string
  description: string
  personality: string[]
  collection: string
  outfit: string
  image: string
  imageSm: string
  /** optional idle-loop video; static art is the fallback */
  motion?: string
  alt: string
  theme: Theme
  productIds: string[]
}

export interface Product {
  id: string
  characterId: CharacterId
  name: string
  category: Category
  price: number
  colorName: string
  colorFamily: ColorFamily
  colorHex: string
  sizes: string[]
  description: string
  details: string[]
  image: string
}

export interface CartLine {
  productId: string
  size: string
  qty: number
}

export type Mode = 'landing' | 'select' | 'look'
