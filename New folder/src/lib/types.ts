export type Category = "snacks" | "sweets" | "cakes" | "drinks"

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: Category
  image: string
  veg: boolean
  bestSeller: boolean
  todaysSpecial: boolean
  newArrival: boolean
  discount: number
  rating: number
  createdAt: string
}

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  rating: number
  message: string
  avatar?: string | null
  createdAt: string
}

export const CATEGORIES: { id: Category | "all"; label: string; emoji: string }[] = [
  { id: "all", label: "All Items", emoji: "🍽️" },
  { id: "snacks", label: "Samosa & Snacks", emoji: "🥟" },
  { id: "sweets", label: "Indian Sweets", emoji: "🍬" },
  { id: "cakes", label: "Cakes", emoji: "🎂" },
  { id: "drinks", label: "Drinks", emoji: "🥤" },
]
