export function About() {
  return (
    <section id="about" className="chaat-section bg-white py-16">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-3xl bg-[#fff3e0] text-7xl sm:h-72 sm:w-72">
          🛺
          <span className="absolute -bottom-4 -right-4 rounded-2xl bg-[#d94724] px-4 py-2 text-sm font-bold text-white shadow-lg">
            Est. in Coimbatore
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-[#d94724] uppercase">Our Story</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#3b1f12] sm:text-4xl">
            From Mumbai&apos;s Streets to Your Plate
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6b3a22]">
            Chaat Corner was born out of a simple craving — the bold, tangy, chatpata flavours of Mumbai's street
            food, missing from Coimbatore's food scene. We bring the same pani puri, pav bhaji and misal pav that
            Mumbaikars queue up for, made fresh every day using authentic masalas and recipes.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#6b3a22]">
            Every plate is 100% vegetarian, prepared with filtered water and hygienic practices, so you can enjoy
            the real taste of Mumbai without worry — right here in Tamil Nadu.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {['Fresh Daily', 'No Preservatives', 'Mumbai Recipes'].map((tag) => (
              <div
                key={tag}
                className="rounded-xl border border-[#3b1f12]/10 bg-[#fff8ef] px-3 py-3 text-center text-sm font-semibold text-[#3b1f12]"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
