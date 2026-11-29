import { motion } from 'framer-motion'
import { Cloud, Code2, Database, Layers, Server, Wrench } from 'lucide-react'
import { skillGroups } from './portfolio.data'

const icons = [Server, Code2, Database, Layers, Cloud, Wrench]

export function Skills() {
  return (
    <section id="skills" className="portfolio-section border-t border-[#101828]/5 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">Technical Expertise</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
            Skills across the full stack
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-[#101828]/10 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#101828]/5 text-[#101828]">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-sm font-semibold text-[#101828]">{group.category}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="portfolio-tag rounded-md px-3 py-1 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
