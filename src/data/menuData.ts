// Centralized menu data for the Chaat Corner storefront.
// This mirrors the actual printed restaurant menu — names and prices here are
// the source of truth. Keep names editable for corrections, but do not invent
// prices that are not present on the printed menu (e.g. Schezwan Chakli).
import bhelPuriImg from '@/assets/chaat_corner/bhel-puri.webp'
import dahiPuriImg from '@/assets/chaat_corner/dhahi-puri.jpg'
import paniPuriImg from '@/assets/chaat_corner/pani-puri.jpeg'
import patticeImg from '@/assets/chaat_corner/pattice.jpeg'
import pavBhajiImg from '@/assets/chaat_corner/pav-bhaji.jpg'
import sevPuriImg from '@/assets/chaat_corner/sev-puri.png'
import sukhaPuriImg from '@/assets/chaat_corner/sukha-puri.jpeg'
import vadaPavImg from '@/assets/chaat_corner/vada-pav.jpeg'

export type MenuCategoryId =
  | 'value-added-chaats'
  | 'vada-pav-snacks'
  | 'pav-bhaji'
  | 'chinese-special'
  | 'drinks'
  | 'chef-special'

export interface MenuCategoryDef {
  id: MenuCategoryId
  title: string
}

export interface MenuSizeOption {
  label: 'Half' | 'Full'
  price: number
}

export interface MenuItem {
  id: string
  name: string
  category: MenuCategoryId
  /** Fixed single price. Mutually exclusive with sizeOptions/priceNote. */
  price?: number
  /** Half/Full size variants — a size must be selected before adding to cart. */
  sizeOptions?: MenuSizeOption[]
  /** Used when the printed menu does not list a fixed price (e.g. "per kg"). */
  priceNote?: string
  image?: string
  emoji: string
  description: string
  availability: 'available' | 'unavailable'
  popular?: boolean
}

export const menuCategories: MenuCategoryDef[] = [
  { id: 'value-added-chaats', title: 'Value Added Chaats' },
  { id: 'vada-pav-snacks', title: 'Vada Pav & Snacks' },
  { id: 'pav-bhaji', title: 'Pav Bhaji' },
  { id: 'chinese-special', title: 'Chinese Special' },
  { id: 'drinks', title: 'Drinks' },
  { id: 'chef-special', title: 'Chef Special' },
]

export const menuItems: MenuItem[] = [
  // CATEGORY 1: VALUE ADDED CHAATS
  {
    id: 'pani-puri',
    name: 'Pani Puri',
    category: 'value-added-chaats',
    price: 40,
    image: paniPuriImg,
    emoji: '🫗',
    description: 'Crispy puris filled with spiced potato and tangy-spicy pani.',
    availability: 'available',
    popular: true,
  },
  {
    id: 'sev-puri',
    name: 'Sev Puri',
    category: 'value-added-chaats',
    price: 75,
    image: sevPuriImg,
    emoji: '🫓',
    description: 'Flat puris topped with potato, onion, chutneys and crispy sev.',
    availability: 'available',
  },
  {
    id: 'sukha-bhel',
    name: 'Sukha Bhel',
    category: 'value-added-chaats',
    price: 55,
    image: bhelPuriImg,
    emoji: '🥗',
    description: 'Puffed rice tossed dry with sev, onions and chatpata masala.',
    availability: 'available',
  },
  {
    id: 'gilla-bhel',
    name: 'Gilla Bhel',
    category: 'value-added-chaats',
    price: 60,
    emoji: '🥗',
    description: 'Puffed rice tossed with chutneys, vegetables and tangy masala.',
    availability: 'available',
  },
  {
    id: 'chinese-bhel',
    name: 'Chinese Bhel',
    category: 'value-added-chaats',
    price: 59,
    emoji: '🍜',
    description: 'Crispy fried noodles tossed with vegetables in a tangy sauce.',
    availability: 'available',
    popular: true,
  },
  {
    id: 'special-chinese-bhel',
    name: 'Special Chinese Bhel',
    category: 'value-added-chaats',
    price: 65,
    emoji: '🍜',
    description: 'Our Chinese Bhel loaded with extra toppings for a richer bite.',
    availability: 'available',
  },
  {
    id: 'manchurian-chinese-bhel',
    name: 'Manchurian Chinese Bhel',
    category: 'value-added-chaats',
    price: 70,
    emoji: '🍜',
    description: 'Chinese Bhel tossed with Manchurian-style sauce and vegetables.',
    availability: 'available',
  },
  {
    id: 'manchurian-special-chinese-bhel',
    name: 'Manchurian Special Chinese Bhel',
    category: 'value-added-chaats',
    price: 79,
    emoji: '🍜',
    description: 'Our richest Chinese Bhel with Manchurian sauce and extra toppings.',
    availability: 'available',
  },
  {
    id: 'dahi-puri',
    name: 'Dahi Puri',
    category: 'value-added-chaats',
    price: 75,
    image: dahiPuriImg,
    emoji: '🥣',
    description: 'Crisp puris loaded with curd, sweet chutney and crunchy sev.',
    availability: 'available',
    popular: true,
  },
  {
    id: 'masala-dahi-puri',
    name: 'Masala Dahi Puri',
    category: 'value-added-chaats',
    price: 79,
    emoji: '🥣',
    description: 'Dahi Puri with an extra kick of spiced masala and chutneys.',
    availability: 'available',
  },
  {
    id: 'ragada-puri',
    name: 'Ragada Puri',
    category: 'value-added-chaats',
    price: 65,
    emoji: '🍥',
    description: 'Puris topped with spiced white pea curry and tangy chutneys.',
    availability: 'available',
  },
  {
    id: 'ragda-pattice',
    name: 'Ragda Pattice',
    category: 'value-added-chaats',
    price: 65,
    image: patticeImg,
    emoji: '🍥',
    description: 'Shallow-fried potato patties smothered in spiced white pea curry.',
    availability: 'available',
  },
  {
    id: 'papadi-chat',
    name: 'Papadi Chat',
    category: 'value-added-chaats',
    price: 75,
    image: sukhaPuriImg,
    emoji: '🧂',
    description: 'Crisp papdi topped with potato, chutneys, onions and sev.',
    availability: 'available',
  },
  {
    id: 'dahi-papadi-chat',
    name: 'Dahi Papadi Chat',
    category: 'value-added-chaats',
    price: 85,
    emoji: '🧂',
    description: 'Papadi Chat finished with curd, sweet chutney and sev.',
    availability: 'available',
  },

  // CATEGORY 2: VADA PAV AND SNACKS
  {
    id: 'vada-pav',
    name: 'Vada Pav',
    category: 'vada-pav-snacks',
    price: 50,
    image: vadaPavImg,
    emoji: '🍔',
    description: "Mumbai's favourite — spiced potato vada in a soft pav with chutneys.",
    availability: 'available',
    popular: true,
  },
  {
    id: 'double-vada-pav',
    name: 'Double Vada Pav',
    category: 'vada-pav-snacks',
    price: 80,
    emoji: '🍔',
    description: 'Two spiced potato vadas stacked in a soft pav with chutneys.',
    availability: 'available',
  },
  {
    id: 'tandoori-vada-pav',
    name: 'Tandoori Vada Pav',
    category: 'vada-pav-snacks',
    price: 60,
    emoji: '🍔',
    description: 'Vada Pav finished with smoky tandoori masala.',
    availability: 'available',
  },
  {
    id: 'tandoori-cheese-vada-pav',
    name: 'Tandoori Cheese Vada Pav',
    category: 'vada-pav-snacks',
    price: 70,
    emoji: '🧀',
    description: 'Tandoori Vada Pav topped with melted cheese.',
    availability: 'available',
  },
  {
    id: 'samosa',
    name: 'Samosa',
    category: 'vada-pav-snacks',
    price: 35,
    emoji: '🥟',
    description: 'Crispy pastry filled with spiced potato filling.',
    availability: 'available',
  },
  {
    id: 'samosa-pav',
    name: 'Samosa Pav',
    category: 'vada-pav-snacks',
    price: 45,
    emoji: '🥟',
    description: 'A crushed samosa served inside a soft pav with chutneys.',
    availability: 'available',
  },
  {
    id: 'double-samosa-pav',
    name: 'Double Samosa Pav',
    category: 'vada-pav-snacks',
    price: 85,
    emoji: '🥟',
    description: 'Samosa Pav loaded with two samosas for a heartier bite.',
    availability: 'available',
  },
  {
    id: 'samosa-chole',
    name: 'Samosa Chole',
    category: 'vada-pav-snacks',
    price: 80,
    emoji: '🍛',
    description: 'Crushed samosas topped with spiced chole curry.',
    availability: 'available',
  },
  {
    id: 'chole-bhature',
    name: 'Chole Bhature',
    category: 'vada-pav-snacks',
    price: 109,
    emoji: '🫓',
    description: 'Fluffy fried bhature served with spiced chole curry.',
    availability: 'available',
  },

  // CATEGORY 3: PAV BHAJI
  {
    id: 'amul-butter-pav-bhaji',
    name: 'Amul Butter Pav Bhaji',
    category: 'pav-bhaji',
    price: 100,
    image: pavBhajiImg,
    emoji: '🍲',
    description: 'Buttery mashed vegetable curry served with toasted pav and Amul butter.',
    availability: 'available',
    popular: true,
  },
  {
    id: 'extra-pav',
    name: 'Extra Pav',
    category: 'pav-bhaji',
    price: 10,
    emoji: '🍞',
    description: 'An extra toasted pav to go with your bhaji.',
    availability: 'available',
  },
  {
    id: 'extra-amul-butter-pav',
    name: 'Extra Amul Butter Pav',
    category: 'pav-bhaji',
    price: 15,
    emoji: '🧈',
    description: 'An extra toasted pav finished with Amul butter.',
    availability: 'available',
  },

  // CATEGORY 4: CHINESE SPECIAL
  {
    id: 'veg-noodles',
    name: 'Veg Noodles',
    category: 'chinese-special',
    sizeOptions: [
      { label: 'Half', price: 70 },
      { label: 'Full', price: 120 },
    ],
    emoji: '🍜',
    description: 'Stir-fried noodles tossed with fresh vegetables.',
    availability: 'available',
  },
  {
    id: 'veg-rice',
    name: 'Veg Rice',
    category: 'chinese-special',
    sizeOptions: [
      { label: 'Half', price: 70 },
      { label: 'Full', price: 120 },
    ],
    emoji: '🍚',
    description: 'Wok-tossed rice with fresh vegetables.',
    availability: 'available',
  },
  {
    id: 'paneer-fried-noodles',
    name: 'Paneer Fried Noodles',
    category: 'chinese-special',
    sizeOptions: [
      { label: 'Half', price: 85 },
      { label: 'Full', price: 160 },
    ],
    emoji: '🍜',
    description: 'Stir-fried noodles tossed with paneer and vegetables.',
    availability: 'available',
  },
  {
    id: 'tofu-veg-rice',
    name: 'Tofu Veg Rice',
    category: 'chinese-special',
    sizeOptions: [
      { label: 'Half', price: 85 },
      { label: 'Full', price: 160 },
    ],
    emoji: '🍚',
    description: 'Wok-tossed rice with tofu and fresh vegetables.',
    availability: 'available',
  },
  {
    id: 'tofu-noodles',
    name: 'Tofu Noodles',
    category: 'chinese-special',
    sizeOptions: [
      { label: 'Half', price: 85 },
      { label: 'Full', price: 160 },
    ],
    emoji: '🍜',
    description: 'Stir-fried noodles tossed with tofu and vegetables.',
    availability: 'available',
  },
  {
    id: 'triple-rice-noodles',
    name: 'Triple Rice / Noodles',
    category: 'chinese-special',
    price: 180,
    emoji: '🍛',
    description: 'A generous combination plate of rice and noodles.',
    availability: 'available',
  },
  {
    id: 'manchurian-10-pieces',
    name: 'Manchurian (10 Pieces)',
    category: 'chinese-special',
    price: 60,
    emoji: '🍡',
    description: 'Deep-fried vegetable Manchurian balls, 10 pieces.',
    availability: 'available',
  },
  {
    id: 'manchurian-chilly',
    name: 'Manchurian Chilly',
    category: 'chinese-special',
    price: 85,
    emoji: '🌶️',
    description: 'Manchurian balls tossed in a spicy chilli sauce.',
    availability: 'available',
  },
  {
    id: 'manchow-soup',
    name: 'Manchow Soup',
    category: 'chinese-special',
    price: 80,
    emoji: '🥣',
    description: 'Spicy, peppery vegetable soup topped with crispy noodles.',
    availability: 'available',
  },

  // CATEGORY 5: DRINKS
  {
    id: 'bombay-lassi-with-nuts',
    name: 'Bombay Lassi with Nuts',
    category: 'drinks',
    price: 55,
    emoji: '🥤',
    description: 'Thick, sweet lassi topped with mixed nuts.',
    availability: 'available',
  },
  {
    id: 'bombay-masala-chaas',
    name: 'Bombay Masala Chaas',
    category: 'drinks',
    price: 45,
    emoji: '🧃',
    description: 'Chilled spiced buttermilk with roasted cumin.',
    availability: 'available',
  },

  // CATEGORY 6: CHEF SPECIAL
  {
    id: 'cheesy-vada-pav',
    name: 'Cheesy Vada Pav',
    category: 'chef-special',
    price: 75,
    emoji: '🧀',
    description: 'Vada Pav topped with a generous layer of melted cheese.',
    availability: 'available',
    popular: true,
  },
  {
    id: 'mumbai-masala-special',
    name: 'Mumbai Masala Special',
    category: 'chef-special',
    price: 109,
    emoji: '⭐',
    description: "Chef's signature Mumbai-style masala speciality.",
    availability: 'available',
  },
  {
    id: 'carrot-halwa',
    name: 'Carrot Halwa',
    category: 'chef-special',
    price: 55,
    emoji: '🍮',
    description: 'Classic sweet carrot halwa, slow-cooked and rich.',
    availability: 'available',
  },
  {
    id: 'chana-jor-garam',
    name: 'Chana Jor Garam',
    category: 'chef-special',
    price: 50,
    emoji: '🥜',
    description: 'Flattened spiced chana tossed with onions and tangy masala.',
    availability: 'available',
  },
  {
    id: 'veg-manch-pav',
    name: 'Veg Manch Pav',
    category: 'chef-special',
    price: 75,
    emoji: '🍔',
    description: 'Vegetable Manchurian served stuffed inside a soft pav.',
    availability: 'available',
  },
  {
    id: 'bottle-gourd-halwa',
    name: 'Bottle Gourd Halwa',
    category: 'chef-special',
    price: 55,
    emoji: '🍮',
    description: 'Slow-cooked sweet halwa made from bottle gourd.',
    availability: 'available',
  },
  {
    id: 'schezwan-chakli',
    name: 'Schezwan Chakli',
    category: 'chef-special',
    priceNote: 'Price per kg — ask in-store or on WhatsApp',
    emoji: '🌀',
    description: 'Crunchy chakli tossed in spicy schezwan seasoning. Sold by weight.',
    availability: 'available',
  },
]

export function getMenuItemsByCategory(categoryId: MenuCategoryId | 'all'): MenuItem[] {
  if (categoryId === 'all') return menuItems
  return menuItems.filter((item) => item.category === categoryId)
}

/** Returns the price to display/charge for an item, given an optional selected size. */
export function getItemPrice(item: MenuItem, selectedSize?: MenuSizeOption['label']): number | undefined {
  if (item.price !== undefined) return item.price
  if (item.sizeOptions && selectedSize) {
    return item.sizeOptions.find((option) => option.label === selectedSize)?.price
  }
  return undefined
}
