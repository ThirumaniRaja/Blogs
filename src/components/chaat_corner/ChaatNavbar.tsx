import { Menu as MenuIcon, Phone, X } from 'lucide-react'
import { useState } from 'react'
import chaatCornerLogo from '@/assets/chaat_corner/chaat_corner_logo.jpg'
import { shopInfo } from './chaatCorner.data'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'Our Story' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit Us' },
]

export function ChaatNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#3b1f12]/10 bg-[#fff8ef]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2 font-bold text-[#3b1f12]">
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
              className="rounded-md px-3 py-2 text-sm font-medium text-[#6b3a22] transition hover:bg-[#d94724]/10 hover:text-[#d94724]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={`tel:${shopInfo.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#d94724] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c23d1c]"
          >
            <Phone size={15} />
            Call Now
          </a>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-[#3b1f12] md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-[#3b1f12]/10 px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#6b3a22] hover:bg-[#d94724]/10 hover:text-[#d94724]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${shopInfo.phone.replace(/\s/g, '')}`}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#d94724] px-4 py-2 text-sm font-semibold text-white"
          >
            <Phone size={15} />
            Call Now
          </a>
        </nav>
      )}
    </header>
  )
}
