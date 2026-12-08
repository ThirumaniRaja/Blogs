import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { shopInfo } from './chaatCorner.data'

export function Location() {
  const mapsQuery = encodeURIComponent(`${shopInfo.name}, ${shopInfo.address}`)

  return (
    <section id="visit" className="chaat-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#d94724] uppercase">Visit Us</p>
        <h2 className="mt-2 text-3xl font-extrabold text-[#3b1f12] sm:text-4xl">Find Us in Coimbatore</h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="chaat-card rounded-2xl p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff3e0]">
            <MapPin size={18} className="text-[#d94724]" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-[#3b1f12]">Address</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#6b3a22]">{shopInfo.address}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-[#d94724] hover:underline"
          >
            Get Directions →
          </a>
        </div>

        <div className="chaat-card rounded-2xl p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff3e0]">
            <Clock size={18} className="text-[#d94724]" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-[#3b1f12]">Opening Hours</h3>
          <ul className="mt-2 space-y-1 text-sm text-[#6b3a22]">
            {shopInfo.hours.map((slot) => (
              <li key={slot.day} className="flex justify-between gap-3">
                <span>{slot.day}</span>
                <span className="font-medium">{slot.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="chaat-card rounded-2xl p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff3e0]">
            <Phone size={18} className="text-[#d94724]" />
          </div>
          <h3 className="mt-4 text-sm font-bold text-[#3b1f12]">Contact & Orders</h3>
          <p className="mt-2 text-sm text-[#6b3a22]">{shopInfo.phone}</p>
          <p className="text-sm text-[#6b3a22]">Instagram: {shopInfo.instagram}</p>
          <a
            href={`https://wa.me/${shopInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#2f9e44] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#268a3b]"
          >
            <MessageCircle size={15} />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
