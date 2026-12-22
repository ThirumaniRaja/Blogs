import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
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
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[var(--chaat-primary)] shadow-sm">
            {shopInfo.tagline}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[var(--chaat-dark)] sm:text-5xl lg:text-6xl">
            {shopInfo.heroHeadline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--chaat-muted)]">
            {shopInfo.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--chaat-primary)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--chaat-primary-dark)]"
            >
              🍽️ Explore Our Menu
            </a>
            <a
              href={`https://wa.me/${shopInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--chaat-dark)]/15 bg-white px-6 py-3 text-sm font-semibold text-[var(--chaat-dark)] transition hover:border-[var(--chaat-primary)] hover:text-[var(--chaat-primary)]"
            >
              <MessageCircle size={16} />
              Order Now
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {shopInfo.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold text-[var(--chaat-dark)]">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-[var(--chaat-muted)]">{stat.label}</p>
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
