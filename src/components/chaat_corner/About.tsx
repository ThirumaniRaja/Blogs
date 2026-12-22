import { shopInfo } from './chaatCorner.data'

export function About() {
  return (
    <section id="about" className="chaat-section bg-white py-16">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-3xl bg-[var(--chaat-cream-soft)] text-7xl sm:h-72 sm:w-72">
          🛺
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-[var(--chaat-primary)] uppercase">Our Story</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[var(--chaat-dark)] sm:text-4xl">
            {shopInfo.aboutHeading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--chaat-muted)]">
            {shopInfo.aboutDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--chaat-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--chaat-primary-dark)]"
            >
              Explore More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
