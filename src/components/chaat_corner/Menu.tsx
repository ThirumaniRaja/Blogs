import { useState } from 'react'
import { menu } from './chaatCorner.data'

function SpiceDots({ level }: { level: 1 | 2 | 3 }) {
  return (
    <div className="flex items-center gap-1" title={`Spice level ${level}/3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`chaat-spice-dot ${n <= level ? 'chaat-spice-dot-active' : ''}`} />
      ))}
    </div>
  )
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(menu[0].id)
  const category = menu.find((c) => c.id === activeCategory) ?? menu[0]

  return (
    <section id="menu" className="chaat-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#d94724] uppercase">Our Menu</p>
        <h2 className="mt-2 text-3xl font-extrabold text-[#3b1f12] sm:text-4xl">Mumbai Snacks, Coimbatore Style</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6b3a22]">
          Pick a category and dig into our chatpata favourites — all 100% vegetarian and made fresh to order.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {menu.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`chaat-chip rounded-full px-4 py-2 text-sm font-semibold ${
              cat.id === activeCategory ? 'chaat-chip-active' : ''
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm font-medium text-[#6b3a22]">{category.subtitle}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item) => (
          <div key={item.id} className="chaat-card relative rounded-2xl p-5">
            {item.popular && (
              <span className="chaat-badge-popular absolute -top-2.5 right-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
                Popular
              </span>
            )}
            <div className="flex items-start justify-between gap-3">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 flex-none rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-[#fff3e0] text-2xl">
                  {item.emoji}
                </div>
              )}
              <p className="text-lg font-bold text-[#d94724]">₹{item.price}</p>
            </div>

            <h3 className="mt-4 text-base font-bold text-[#3b1f12]">{item.name}</h3>
            <p className="text-xs font-medium text-[#6b3a22]/70">{item.tamil}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#6b3a22]">{item.description}</p>

            <div className="mt-4 flex items-center justify-between border-t border-[#3b1f12]/8 pt-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2f9e44]/10 px-2.5 py-1 text-[11px] font-semibold text-[#2f9e44]">
                ● Pure Veg
              </span>
              <SpiceDots level={item.spice} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
