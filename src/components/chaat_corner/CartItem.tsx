import { Minus, Plus, Trash2 } from 'lucide-react'
import { type CartLine, useCart } from '@/context/CartContext'
import { formatINR } from '@/utils/currencyFormatter'
import styles from './CartDrawer.module.scss'

export function CartItem({ line }: { line: CartLine }) {
  const { incrementItem, decrementItem, removeItem } = useCart()

  return (
    <div className={styles.line}>
      {line.image ? (
        <img src={line.image} alt={line.name} className={styles.lineImage} />
      ) : (
        <div className={styles.lineImageFallback} aria-hidden="true" />
      )}

      <div className={styles.lineInfo}>
        <p className={styles.lineName}>{line.name}</p>
        {line.size && <p className={styles.lineSize}>{line.size}</p>}
        <p className={styles.linePrice}>{formatINR(line.unitPrice)} each</p>
      </div>

      <div className={styles.qtyControls}>
        <button
          type="button"
          className={styles.qtyButton}
          aria-label={`Decrease quantity of ${line.name}`}
          onClick={() => decrementItem(line.cartLineId)}
        >
          <Minus size={13} />
        </button>
        <span className={styles.qtyValue}>{line.quantity}</span>
        <button
          type="button"
          className={styles.qtyButton}
          aria-label={`Increase quantity of ${line.name}`}
          onClick={() => incrementItem(line.cartLineId)}
        >
          <Plus size={13} />
        </button>
      </div>

      <p className={styles.lineTotal}>{formatINR(line.unitPrice * line.quantity)}</p>

      <button
        type="button"
        className={styles.removeButton}
        aria-label={`Remove ${line.name} from cart`}
        onClick={() => removeItem(line.cartLineId)}
      >
        <Trash2 size={15} />
      </button>
    </div>
  )
}
