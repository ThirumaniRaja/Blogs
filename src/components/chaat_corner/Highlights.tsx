import { highlights } from './chaatCorner.data'

export function Highlights() {
  return (
    <section id="why-us" className="chaat-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-[var(--chaat-primary)] uppercase">Why Chaat Corner</p>
        <h2 className="mt-2 text-3xl font-extrabold text-[var(--chaat-dark)] sm:text-4xl">The Real Taste of Mumbai</h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.title} className="chaat-card rounded-2xl p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--chaat-cream-soft)] text-3xl">
              {item.emoji}
            </div>
            <h3 className="mt-4 text-base font-bold text-[var(--chaat-dark)]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--chaat-muted)]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
