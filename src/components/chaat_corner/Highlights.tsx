import { highlights } from './chaatCorner.data'

export function Highlights() {
  return (
    <section id="why-us" className="chaat-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#d94724] uppercase">Why Chaat Corner</p>
        <h2 className="mt-2 text-3xl font-extrabold text-[#3b1f12] sm:text-4xl">The Real Taste of Mumbai</h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.title} className="chaat-card rounded-2xl p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fff3e0] text-3xl">
              {item.emoji}
            </div>
            <h3 className="mt-4 text-base font-bold text-[#3b1f12]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6b3a22]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
