import { Phone } from 'lucide-react'
import chaatCornerLogo from '@/assets/chaat_corner/chaat_corner_logo.jpg'
import { restaurantConfig } from '@/config/restaurantConfig'
import { menuCategories } from '@/data/menuData'
import { shopInfo } from './chaatCorner.data'

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'Our Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export function ChaatFooter() {
  return (
    <footer className="border-t border-[var(--chaat-dark)]/10 bg-[var(--chaat-cream-soft)] py-10 text-sm text-[var(--chaat-muted)]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <img
            src={chaatCornerLogo}
            alt={`${shopInfo.name} logo`}
            className="h-12 w-12 rounded-full object-cover"
          />
          <p className="mt-2 font-bold text-[var(--chaat-dark)]">{shopInfo.name}</p>
          <p className="mt-1 text-xs leading-relaxed">{shopInfo.tagline}</p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wide text-[var(--chaat-dark)] uppercase">Quick Links</h3>
          <ul className="mt-3 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-[var(--chaat-primary)]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wide text-[var(--chaat-dark)] uppercase">Menu Categories</h3>
          <ul className="mt-3 space-y-2">
            {menuCategories.map((category) => (
              <li key={category.id}>
                <a href="#menu" className="hover:text-[var(--chaat-primary)]">
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wide text-[var(--chaat-dark)] uppercase">Get In Touch</h3>
          <p className="mt-3 inline-flex items-center gap-2">
            <Phone size={14} />
            {shopInfo.phone}
          </p>
          <a
            href={`https://wa.me/${shopInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block hover:text-[var(--chaat-primary)]"
          >
            Order on WhatsApp
          </a>
          {/* Social handles were not supplied — shown as placeholders, not real URLs. */}
          <p className="mt-2 text-xs text-[var(--chaat-muted)]/70">Instagram: coming soon</p>
          <p className="text-xs text-[var(--chaat-muted)]/70">Facebook: coming soon</p>
          {restaurantConfig.franchiseAvailable && (
            <p className="mt-3 text-xs font-semibold text-[var(--chaat-primary)]">
              Franchise enquiries welcome — see the Contact section.
            </p>
          )}
          {restaurantConfig.deliveryPlatforms.length > 0 && (
            <p className="mt-2 text-xs text-[var(--chaat-muted)]/70">
              Also on: {restaurantConfig.deliveryPlatforms.join(', ')}
            </p>
          )}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-[var(--chaat-muted)]/70">
        &copy; {new Date().getFullYear()} {shopInfo.name}. All rights reserved.
      </p>
    </footer>
  )
}
