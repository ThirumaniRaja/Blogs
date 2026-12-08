import { motion } from 'framer-motion'
import { MapPin, MessageCircle } from 'lucide-react'
import { shopInfo } from './chaatCorner.data'

export function Hero() {
  return (
    <section id="home" className="chaat-section chaat-hero-bg relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24">
      <div className="chaat-pattern absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#d94724] shadow-sm">
            <MapPin size={15} />
            {shopInfo.city}, {shopInfo.state}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#3b1f12] sm:text-5xl lg:text-6xl">
            {shopInfo.name}
          </h1>

          <h2 className="mt-4 max-w-xl text-lg font-semibold text-[#d94724] sm:text-xl">
            {shopInfo.tagline}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6b3a22]">
            {shopInfo.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#d94724] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#c23d1c]"
            >
              🍽️ View Menu
            </a>
            <a
              href={`https://wa.me/${shopInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#3b1f12]/15 bg-white px-6 py-3 text-sm font-semibold text-[#3b1f12] transition hover:border-[#d94724] hover:text-[#d94724]"
            >
              <MessageCircle size={16} />
              Order on WhatsApp
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {shopInfo.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold text-[#3b1f12]">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-[#6b3a22]">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-white shadow-xl sm:h-80 sm:w-80"
        >
          <div className="chaat-marquee absolute inset-0 -z-10 rounded-full opacity-10" aria-hidden="true" />
          <div className="grid grid-cols-3 gap-4 text-5xl sm:text-6xl">
            <span>🥟</span>
            <span>🍔</span>
            <span>🥣</span>
            <span>🍛</span>
            <span>🫓</span>
            <span>🍲</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
