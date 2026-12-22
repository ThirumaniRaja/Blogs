import { MessageCircle, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { computeParcelCharge, computeSubtotal, computeTotal } from '@/utils/cartCalculations'
import { formatINR } from '@/utils/currencyFormatter'
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/utils/whatsappOrder'
import { CartItem } from './CartItem'
import styles from './CartDrawer.module.scss'

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines } = useCart()

  if (!open) return null

  const subtotal = computeSubtotal(lines)
  const parcelCharge = computeParcelCharge(lines)
  const total = computeTotal(lines)

  const handleCheckout = () => {
    const message = buildWhatsAppOrderMessage(lines)
    window.open(buildWhatsAppUrl(message), '_blank', 'noreferrer')
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />
      <aside className={styles.drawer} role="dialog" aria-label="Shopping cart">
        <div className={styles.header}>
          <p className={styles.title}>Your Cart</p>
          <button type="button" className={styles.closeButton} aria-label="Close cart" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              🛒
            </span>
            <p>Your cart is empty.</p>
            <button type="button" className={styles.continueButton} onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className={styles.body}>
              {lines.map((line) => (
                <CartItem key={line.cartLineId} line={line} />
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Parcel Charge</span>
                <span>{formatINR(parcelCharge)}</span>
              </div>
              <div className={styles.summaryRowTotal}>
                <span>Final Total</span>
                <span>{formatINR(total)}</span>
              </div>

              <button type="button" className={styles.checkoutButton} onClick={handleCheckout}>
                <MessageCircle size={16} />
                Checkout on WhatsApp
              </button>
              <p className={styles.disclaimer}>
                This opens WhatsApp with your order pre-filled. Your order is confirmed only once you send the
                message and Chaat Corner replies.
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
