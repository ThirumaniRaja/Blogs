import { createContext, type ReactNode, useContext, useMemo } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { MenuItem, MenuSizeOption } from '@/data/menuData'
import { getItemPrice } from '@/data/menuData'

export interface CartLine {
  /** Composite key of menuItemId + size so size variants are distinct lines. */
  cartLineId: string
  menuItemId: string
  name: string
  size?: MenuSizeOption['label']
  unitPrice: number
  quantity: number
  image?: string
}

interface CartContextValue {
  lines: CartLine[]
  itemCount: number
  addItem: (item: MenuItem, size?: MenuSizeOption['label']) => void
  removeItem: (cartLineId: string) => void
  incrementItem: (cartLineId: string) => void
  decrementItem: (cartLineId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function buildCartLineId(menuItemId: string, size?: MenuSizeOption['label']) {
  return size ? `${menuItemId}::${size}` : menuItemId
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useLocalStorage<CartLine[]>('chaat-corner-cart', [])

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      addItem: (item: MenuItem, size?: MenuSizeOption['label']) => {
        const price = getItemPrice(item, size)
        if (price === undefined) return

        const cartLineId = buildCartLineId(item.id, size)
        setLines((prev) => {
          const existing = prev.find((line) => line.cartLineId === cartLineId)
          if (existing) {
            return prev.map((line) =>
              line.cartLineId === cartLineId ? { ...line, quantity: line.quantity + 1 } : line,
            )
          }
          return [
            ...prev,
            {
              cartLineId,
              menuItemId: item.id,
              name: item.name,
              size,
              unitPrice: price,
              quantity: 1,
              image: item.image,
            },
          ]
        })
      },
      removeItem: (cartLineId: string) => {
        setLines((prev) => prev.filter((line) => line.cartLineId !== cartLineId))
      },
      incrementItem: (cartLineId: string) => {
        setLines((prev) =>
          prev.map((line) => (line.cartLineId === cartLineId ? { ...line, quantity: line.quantity + 1 } : line)),
        )
      },
      decrementItem: (cartLineId: string) => {
        setLines((prev) =>
          prev
            .map((line) => (line.cartLineId === cartLineId ? { ...line, quantity: line.quantity - 1 } : line))
            .filter((line) => line.quantity > 0),
        )
      },
      clearCart: () => setLines([]),
    }),
    [lines, setLines],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
