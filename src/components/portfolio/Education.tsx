import { motion } from 'framer-motion'
import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from './portfolio.data'

export function Education() {
  return (
    <section id="education" className="portfolio-section border-t border-[#101828]/5 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">Education & Certifications</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
            Academic background
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex gap-4 rounded-2xl border border-[#101828]/10 bg-white p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14B8A6]/10 text-[#0d9488]">
                <GraduationCap size={20} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#101828]">{item.degree}</h3>
                <p className="mt-1 text-sm text-[#667085]">{item.institution}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#344054]">
                  <span>{item.duration}</span>
                  <span>{item.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#667085] uppercase">Certifications</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {certifications.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex gap-4 rounded-2xl border border-[#101828]/10 bg-white p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14B8A6]/10 text-[#0d9488]">
                  <Award size={20} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#101828]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#667085]">{item.issuer}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#344054]">
                    <span>{item.duration}</span>
                    <span>Issued {item.issuedDate}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

