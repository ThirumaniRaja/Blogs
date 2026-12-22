// Cart math shared by the CartDrawer UI and the WhatsApp checkout message.
// Parcel charge is applied once per order, never per product/line item.
import type { CartLine } from '@/context/CartContext'
import { restaurantConfig } from '@/config/restaurantConfig'

export function computeLineTotal(line: CartLine): number {
  return line.unitPrice * line.quantity
}

export function computeSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + computeLineTotal(line), 0)
}

export function computeParcelCharge(lines: CartLine[]): number {
  return lines.length > 0 ? restaurantConfig.parcelCharge : 0
}

export function computeTotal(lines: CartLine[]): number {
  return computeSubtotal(lines) + computeParcelCharge(lines)
}
