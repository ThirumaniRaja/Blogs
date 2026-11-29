import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'
import { projects } from './portfolio.data'

export function Projects() {
  return (
    <section id="projects" className="portfolio-section border-t border-[#101828]/5 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">Featured Projects</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
            Platforms I&apos;ve helped build
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex flex-col rounded-2xl border border-[#101828]/10 bg-white p-7 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#667085] uppercase">
                <Building2 size={14} />
                {project.company}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#101828]">{project.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">{project.description}</p>

              <ul className="mt-4 space-y-2">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[#344054]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#14B8A6]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#101828]/5 pt-5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-md bg-[#101828]/5 px-2.5 py-1 text-xs font-medium text-[#344054]">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
