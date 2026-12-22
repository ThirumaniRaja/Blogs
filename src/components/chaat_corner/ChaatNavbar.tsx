import { Menu as MenuIcon, Phone, ShoppingCart, X } from 'lucide-react'
import { useState } from 'react'
import chaatCornerLogo from '@/assets/chaat_corner/chaat_corner_logo.jpg'
import { useCart } from '@/context/CartContext'
import { shopInfo } from './chaatCorner.data'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'Our Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export function ChaatNavbar({ onOpenCart }: { onOpenCart: () => void }) {
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--chaat-dark)]/10 bg-[var(--chaat-cream)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2 font-bold text-[var(--chaat-dark)]">
          <img
            src={chaatCornerLogo}
            alt={`${shopInfo.name} logo`}
            className="h-9 w-9 rounded-full object-cover"
          />
          <span>{shopInfo.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--chaat-muted)] transition hover:bg-[var(--chaat-primary)]/10 hover:text-[var(--chaat-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
            className="relative rounded-full p-2 text-[var(--chaat-dark)] transition hover:bg-[var(--chaat-primary)]/10"
          >
            <ShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-[var(--chaat-primary)] px-1 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>

          <a
            href={`tel:${shopInfo.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-2 rounded-full bg-[var(--chaat-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--chaat-primary-dark)] md:inline-flex"
          >
            <Phone size={15} />
            Call Now
          </a>

          <button
            type="button"
            className="rounded-md p-2 text-[var(--chaat-dark)] md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-[var(--chaat-dark)]/10 px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--chaat-muted)] hover:bg-[var(--chaat-primary)]/10 hover:text-[var(--chaat-primary)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${shopInfo.phone.replace(/\s/g, '')}`}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--chaat-primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            <Phone size={15} />
            Call Now
          </a>
        </nav>
      )}
    </header>
  )
}
