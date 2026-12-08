import { Star } from 'lucide-react'
import { testimonials } from './chaatCorner.data'

export function Testimonials() {
  return (
    <section id="reviews" className="chaat-section bg-white py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#d94724] uppercase">Customer Love</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#3b1f12] sm:text-4xl">What Coimbatore is Saying</h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {testimonials.map((review) => (
            <div key={review.name} className="chaat-card rounded-2xl p-6">
              <div className="flex gap-0.5 text-[#f2994a]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#6b3a22]">&ldquo;{review.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-bold text-[#3b1f12]">{review.name}</p>
              <p className="text-xs text-[#6b3a22]/70">{review.area}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
