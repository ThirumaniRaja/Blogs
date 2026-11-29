import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from './portfolio.data'

const keyExpertise = ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Angular', 'Node.js']

export function Hero() {
  return (
    <section id="home" className="portfolio-section relative overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:px-12">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">
            Software Architect · Technical Lead
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#101828] sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <h2 className="mt-4 max-w-xl text-lg font-medium text-[#344054] sm:text-xl">
            {profile.headline}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#667085]">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {keyExpertise.map((item) => (
              <span
                key={item}
                className="portfolio-tag rounded-full px-4 py-1.5 text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14B8A6]"
            >
              View Projects
              <ArrowDown size={16} />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[#101828]/15 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition-colors hover:border-[#14B8A6] hover:text-[#0d9488]"
            >
              Download Resume
              <Download size={16} />
            </a>
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="rounded-2xl border border-[#101828]/10 bg-white p-7 shadow-sm sm:p-8"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-[#667085] uppercase">Currently</p>
          <p className="mt-2 text-lg font-semibold text-[#101828]">
            Assistant Manager – Information Technology
          </p>
          <p className="text-sm text-[#667085]">Mahindra Teqo</p>

          <div className="mt-7 grid grid-cols-2 gap-5 border-t border-[#101828]/10 pt-7">
            {profile.heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-[#101828]">{stat.value}</p>
                <p className="mt-1 text-xs text-[#667085]">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
