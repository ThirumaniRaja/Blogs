import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { profile } from './portfolio.data'

export function Contact() {
  return (
    <section id="contact" className="portfolio-section border-t border-[#101828]/5 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-3xl px-6 text-center sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">Connect</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
            Let&apos;s build something reliable together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#667085]">
            Open to Full Stack Development, Technical Lead, and Technical Architect opportunities. Reach out
            directly via email or phone.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14B8A6]"
            >
              <Mail size={16} />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#101828]/15 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition-colors hover:border-[#14B8A6] hover:text-[#0d9488]"
            >
              <Phone size={16} />
              {profile.phone}
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-1.5 text-sm text-[#667085]">
            <MapPin size={14} />
            {profile.location}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
