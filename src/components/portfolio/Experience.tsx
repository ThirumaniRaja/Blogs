import { motion } from 'framer-motion'
import { experience } from './portfolio.data'

export function Experience() {
  return (
    <section id="experience" className="portfolio-section border-t border-[#101828]/5 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-[#14B8A6] uppercase">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#101828] sm:text-4xl">
            Professional journey
          </h2>
        </motion.div>

        <ol className="mt-14 space-y-10">
          {experience.map((job, index) => (
            <motion.li
              key={`${job.company}-${job.duration}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="relative border-l border-[#101828]/10 pl-7 sm:pl-9"
            >
              <span className="absolute top-1.5 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-white bg-[#14B8A6]" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold text-[#101828]">{job.role}</h3>
                <span className="text-sm font-medium text-[#667085]">{job.duration}</span>
              </div>
              <p className="text-sm font-medium text-[#0d9488]">{job.company}</p>

              <ul className="mt-4 space-y-2">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-[#344054]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#667085]" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.technologies.map((tech) => (
                  <span key={tech} className="rounded-md bg-[#101828]/5 px-2.5 py-1 text-xs font-medium text-[#344054]">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
