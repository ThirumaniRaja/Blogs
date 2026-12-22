// Centralized restaurant configuration for the Chaat Corner storefront.
// Every component must read these values instead of hardcoding business details.
export const restaurantConfig = {
  name: 'Chaat Corner',
  phone: '9514144256',
  whatsappNumber: '919514144256',
  currency: 'INR',
  parcelCharge: 5,
  deliveryPlatforms: ['Swiggy', 'Zomato'],
  franchiseAvailable: true,
} as const

export type RestaurantConfig = typeof restaurantConfig
