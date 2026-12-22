// Sample content for the Chaat Corner storefront page.
// Replace the placeholder address/phone/hours with the real shop details.
import bhelPuriImg from '@/assets/chaat_corner/bhel-puri.webp'
import dahiPuriImg from '@/assets/chaat_corner/dhahi-puri.jpg'
import misalPavImg from '@/assets/chaat_corner/misal-pav.avif'
import paniPuriImg from '@/assets/chaat_corner/pani-puri.jpeg'
import patticeImg from '@/assets/chaat_corner/pattice.jpeg'
import pavBhajiImg from '@/assets/chaat_corner/pav-bhaji.jpg'
import sevPuriImg from '@/assets/chaat_corner/sev-puri.png'
import sukhaPuriImg from '@/assets/chaat_corner/sukha-puri.jpeg'
import vadaPavImg from '@/assets/chaat_corner/vada-pav.jpeg'

export interface MenuItem {
  id: string
  name: string
  tamil: string
  description: string
  price: number
  emoji: string
  image?: string
  spice: 1 | 2 | 3
  veg: true
  popular?: boolean
}

export interface MenuCategory {
  id: string
  title: string
  subtitle: string
  items: MenuItem[]
}

export const shopInfo = {
  name: 'Chaat Corner',
  tagline: 'Mumbai Street Food, Served Fresh in Coimbatore',
  description:
    'From the bylanes of Mumbai to the heart of Coimbatore — Chaat Corner brings you authentic pani puri, chaats and pav dishes made with the same tangy, spicy, chatpata magic.',
  city: 'Coimbatore',
  state: 'Tamil Nadu',
  address: 'DB Road, RS Puram, Coimbatore, Tamil Nadu 641002',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  instagram: '@chaatcorner.cbe',
  hours: [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday - Friday', time: '4:00 PM - 10:30 PM' },
    { day: 'Saturday - Sunday', time: '12:00 PM - 10:30 PM' },
  ],
  stats: [
    { label: 'Mumbai Snacks', value: '15+' },
    { label: 'Years in Coimbatore', value: '3+' },
    { label: '100% Vegetarian', value: 'Yes' },
    { label: 'Happy Customers', value: '10K+' },
  ],
}

export const menu: MenuCategory[] = [
  {
    id: 'puchka',
    title: 'Pani Puri Point',
    subtitle: 'Crisp puris, three waters, endless refills',
    items: [
      {
        id: 'pani-puri',
        name: 'Pani Puri',
        tamil: 'பானி பூரி',
        description: 'Crispy puris filled with vatana (boiled yellow chana) and served with spicy mint water, tangy tamarind water.',
        price: 40,
        emoji: '🫗',
        image: paniPuriImg,
        spice: 3,
        veg: true,
        popular: true,
      },
      {
        id: 'sukha-puri',
        name: 'Sukha Puri',
        tamil: 'சுக்கா பூரி',
        description: 'Dry puris topped with smashed potato, vatana (boiled yellow chana), sev, onions & crushed masala.',
        price: 45,
        emoji: '🧂',
        image: sukhaPuriImg,
        spice: 2,
        veg: true,
      },
    ],
  },
  {
    id: 'chaats',
    title: 'Chaat Classics',
    subtitle: 'The tangy, crunchy, creamy favourites',
    items: [
      {
        id: 'dahi-puri',
        name: 'Dahi Puri',
        tamil: 'தயிர் பூரி',
        description: 'Crisp puris loaded with curd, sweet chutney, sev & crunchy boondi.',
        price: 60,
        emoji: '🥣',
        image: dahiPuriImg,
        spice: 1,
        veg: true,
        popular: true,
      },
      {
        id: 'sev-puri',
        name: 'Sev Puri',
        tamil: 'சேவ் பூரி',
        description: 'Flat puris topped with potato, onion, chutneys and crispy sev.',
        price: 55,
        emoji: '🫓',
        image: sevPuriImg,
        spice: 2,
        veg: true,
      },
      {
        id: 'bhel-puri',
        name: 'Bhel Puri',
        tamil: 'பேல் பூரி',
        description: 'Puffed rice tossed with veggies, sev and chatpata chutneys.',
        price: 50,
        emoji: '🥗',
        image: bhelPuriImg,
        spice: 1,
        veg: true,
      },
      {
        id: 'ragda-pattice',
        name: 'Ragda Pattice',
        tamil: 'ரக்தா பேட்டீஸ்',
        description: 'Shallow-fried potato patties smothered in spiced white pea curry.',
        price: 70,
        emoji: '🍥',
        image: patticeImg,
        spice: 2,
        veg: true,
      },
    ],
  },
  {
    id: 'pav',
    title: 'Pav Station',
    subtitle: 'Buttery pav, bold Mumbai flavours',
    items: [
      {
        id: 'vada-pav',
        name: 'Vada Pav',
        tamil: 'வடா பாவ்',
        description: "Mumbai's favourite burger — spiced potato vada in a soft pav with chutneys.",
        price: 35,
        emoji: '🍔',
        image: vadaPavImg,
        spice: 2,
        veg: true,
        popular: true,
      },
      {
        id: 'misal-pav',
        name: 'Misal Pav',
        tamil: 'மிசல் பாவ்',
        description: 'Spicy sprouted moth bean curry topped with farsan, onions & lime, served with pav.',
        price: 80,
        emoji: '🍛',
        image: misalPavImg,
        spice: 3,
        veg: true,
        popular: true,
      },
      {
        id: 'pav-bhaji',
        name: 'Pav Bhaji',
        tamil: 'பாவ் பாஜி',
        description: 'Buttery mashed vegetable curry served with toasted pav and a dollop of butter.',
        price: 85,
        emoji: '🍲',
        image: pavBhajiImg,
        spice: 2,
        veg: true,
        popular: true,
      },
      {
        id: 'dabeli',
        name: 'Kutchi Dabeli',
        tamil: 'டபேலி',
        description: 'Sweet-spicy potato filling in a toasted bun with peanuts, pomegranate & sev.',
        price: 45,
        emoji: '🧆',
        spice: 2,
        veg: true,
      },
    ],
  },
  {
    id: 'sides',
    title: 'Sides & Sips',
    subtitle: 'Round off your chaat experience',
    items: [
      {
        id: 'masala-chaas',
        name: 'Masala Chaas',
        tamil: 'மசாலா மோர்',
        description: 'Chilled spiced buttermilk with curry leaves and roasted cumin.',
        price: 30,
        emoji: '🥤',
        spice: 1,
        veg: true,
      },
      {
        id: 'jaljeera',
        name: 'Jaljeera',
        tamil: 'ஜல்ஜீரா',
        description: 'Refreshing cumin-mint cooler, the perfect palate cleanser.',
        price: 30,
        emoji: '🧃',
        spice: 1,
        veg: true,
      },
      {
        id: 'cutting-chai',
        name: 'Cutting Chai',
        tamil: 'கட்டிங் சாய்',
        description: 'Strong, sweet Mumbai-style tea served in the classic small glass.',
        price: 20,
        emoji: '☕',
        spice: 1,
        veg: true,
      },
    ],
  },
]

export const highlights = [
  {
    title: '100% Vegetarian',
    description: 'Every dish on our menu is pure vegetarian, made fresh in-house every day.',
    emoji: '🌿',
  },
  {
    title: 'Authentic Mumbai Masalas',
    description: 'Our chutneys and masalas are made from recipes passed down straight from Mumbai\'s streets.',
    emoji: '🏮',
  },
  {
    title: 'Hygienic Kitchen',
    description: 'Prepared in a clean, hygienic kitchen with filtered water for all chaat waters.',
    emoji: '✨',
  },
  {
    title: 'Quick Service',
    description: 'Hot, fresh chaat served fast — perfect for an evening snack run with family & friends.',
    emoji: '⚡',
  },
]

export const testimonials = [
  {
    name: 'Priya S.',
    area: 'RS Puram',
    quote: 'Finally, pani puri that tastes exactly like Mumbai! The pani is so fresh and tangy.',
  },
  {
    name: 'Karthik R.',
    area: 'Gandhipuram',
    quote: 'Misal Pav here is spicy, buttery and absolutely addictive. My weekend ritual now.',
  },
  {
    name: 'Ananya M.',
    area: 'Race Course',
    quote: 'Loved the Pav Bhaji — loaded with butter and served piping hot. Highly recommend!',
  },
]
