import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { shopInfo } from './chaatCorner.data'

export function Location() {
  const mapsQuery = encodeURIComponent(shopInfo.name)

  return (
    <section id="visit" className="chaat-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-[var(--chaat-primary)] uppercase">Visit Us</p>
        <h2 className="mt-2 text-3xl font-extrabold text-[var(--chaat-dark)] sm:text-4xl">Find Us</h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="chaat-card rounded-2xl p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--chaat-cream-soft)]">
            <MapPin size={18} className="text-[var(--chaat-primary)]" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-[var(--chaat-dark)]">Address</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--chaat-muted)]">{shopInfo.addressPlaceholder}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-[var(--chaat-primary)] hover:underline"
          >
            Search on Google Maps →
          </a>
        </div>

        <div className="chaat-card rounded-2xl p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--chaat-cream-soft)]">
            <Clock size={18} className="text-[var(--chaat-primary)]" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-[var(--chaat-dark)]">Opening Hours</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--chaat-muted)]">{shopInfo.hoursPlaceholder}</p>
        </div>

        <div className="chaat-card rounded-2xl p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--chaat-cream-soft)]">
            <Phone size={18} className="text-[var(--chaat-primary)]" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-[var(--chaat-dark)]">Contact & Orders</h3>
          <p className="mt-2 text-sm text-[var(--chaat-muted)]">{shopInfo.phone}</p>
          <a
            href={`https://wa.me/${shopInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--chaat-success)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--chaat-success-dark)]"
          >
            <MessageCircle size={15} />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
