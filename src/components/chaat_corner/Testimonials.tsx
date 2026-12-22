import { Star } from 'lucide-react'
import { testimonials } from './chaatCorner.data'

export function Testimonials() {
  return (
    <section id="reviews" className="chaat-section bg-white py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-[var(--chaat-primary)] uppercase">
            Customer Love
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[var(--chaat-dark)] sm:text-4xl">What People Say</h2>
          <p className="mt-2 text-xs text-[var(--chaat-muted)]/70">
            Sample reviews shown for illustration — not verified customer submissions.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {testimonials.map((review, index) => (
            <div key={`${review.name}-${index}`} className="chaat-card rounded-2xl p-6">
              <div className="flex gap-0.5 text-[var(--chaat-mustard)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--chaat-muted)]">&ldquo;{review.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-bold text-[var(--chaat-dark)]">{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
