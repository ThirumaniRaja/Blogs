// Generates the Chaat Corner WhatsApp order message and the wa.me URL used
// for checkout. Sending the message is the customer's action — the order is
// only confirmed once the restaurant acknowledges it on WhatsApp.
import { restaurantConfig } from '@/config/restaurantConfig'
import { formatINR } from '@/utils/currencyFormatter'
import type { CartLine } from '@/context/CartContext'
import { computeParcelCharge, computeSubtotal, computeTotal } from '@/utils/cartCalculations'

export function buildWhatsAppOrderMessage(lines: CartLine[]): string {
  const subtotal = computeSubtotal(lines)
  const parcelCharge = computeParcelCharge(lines)
  const total = computeTotal(lines)

  const itemLines = lines.map((line) => {
    const sizePart = line.size ? ` (${line.size})` : ''
    const lineTotal = line.unitPrice * line.quantity
    return `• ${line.name}${sizePart} x${line.quantity} — ${formatINR(line.unitPrice)} each = ${formatINR(lineTotal)}`
  })

  return [
    `*${restaurantConfig.name.toUpperCase()} – ORDER REQUEST*`,
    '',
    'Order Items:',
    ...itemLines,
    '',
    'Order Summary:',
    `Subtotal: ${formatINR(subtotal)}`,
    `Parcel Charge: ${formatINR(parcelCharge)}`,
    `Final Total: ${formatINR(total)}`,
    '',
    'Please confirm my order. (This message has not been sent yet — tap Send in WhatsApp.)',
  ].join('\n')
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = restaurantConfig.whatsappNumber): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}
