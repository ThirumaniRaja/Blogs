// Brand copy for the Chaat Corner storefront page.
// Business facts (phone/WhatsApp) are sourced from the centralized
// restaurantConfig — do not hardcode them here or in components.
// Address, opening hours and social media links are intentionally left as
// placeholders since the real details were not supplied; update them with
// the real values before launch.
import { menuItems } from '@/data/menuData'
import { restaurantConfig } from '@/config/restaurantConfig'

export const shopInfo = {
  name: restaurantConfig.name,
  tagline: 'Authentic Indian Street Food | Fresh Ingredients | Delicious Flavours',
  heroHeadline: 'Every Bite Brings You Closer to Mumbai!',
  description:
    'Discover the authentic flavours of Indian street food. From crispy pani puri to delicious pav bhaji, enjoy your favourite street-food moments at Chaat Corner.',
  aboutHeading: 'Welcome to Chaat Corner',
  aboutDescription:
    'At Chaat Corner, we celebrate the authentic flavours of Indian street food. Our menu brings together delicious chaats, crispy snacks, flavourful pav bhaji, Chinese specials, and refreshing drinks. Every dish is an invitation to enjoy the taste and happiness of street food.',
  phone: restaurantConfig.phone,
  whatsapp: restaurantConfig.whatsappNumber,
  // Placeholders — fill in once the real details are confirmed.
  addressPlaceholder: 'Address to be announced — message us on WhatsApp for directions.',
  hoursPlaceholder: 'Opening hours to be announced — message us on WhatsApp to check availability.',
  instagramPlaceholder: null as string | null,
  facebookPlaceholder: null as string | null,
  stats: [
    { label: 'Menu Items', value: `${menuItems.length}+` },
    { label: 'Menu Categories', value: '6' },
    { label: 'Parcel Charge', value: `₹${restaurantConfig.parcelCharge}` },
    { label: 'WhatsApp Ordering', value: 'Yes' },
  ],
}

export const highlights = [
  {
    title: 'Authentic Indian Flavours',
    description: 'Chatpata chaats and street-food recipes made with real Indian masalas.',
    emoji: '🏮',
  },
  {
    title: 'Delicious Food',
    description: 'Every dish is prepared fresh to order and served hot.',
    emoji: '✨',
  },
  {
    title: 'Variety of Street Food',
    description: 'From chaats and vada pav to Chinese specials and drinks — something for everyone.',
    emoji: '🍛',
  },
  {
    title: 'Customer Satisfaction',
    description: 'We aim to make every visit a happy, chatpata experience.',
    emoji: '😊',
  },
]

// Sample placeholder reviews for layout purposes only — these are not real
// customer submissions or verified ratings.
export const testimonials = [
  {
    name: 'Sample Customer',
    quote: 'Loved the pani puri — fresh, tangy and spicy, just like it should be!',
  },
  {
    name: 'Sample Customer',
    quote: 'The vada pav and pav bhaji are packed with flavour. Great quick bite!',
  },
  {
    name: 'Sample Customer',
    quote: 'Good variety on the menu, from chaats to Chinese specials. Will order again.',
  },
]
