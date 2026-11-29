import { motion } from 'framer-motion'
import { Layers, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { aboutPoints, profile } from './portfolio.data'

const icons = [Layers, ShieldCheck, Users, Sparkles]

export function About() {
  return (
    <section id="about" className="portfolio-section border-t border-[#101828]/5 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">About Me</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
            Full stack engineering with an architect&apos;s mindset
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#667085]">{profile.summary}</p>
        </motion.div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {aboutPoints.map((point, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14B8A6]/10 text-[#0d9488]">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#101828]">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">{point.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
