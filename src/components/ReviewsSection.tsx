import { Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/salonData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-[#E5DCCD] bg-[#FFFDF9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#9E7630]">
              Verified Client Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1714] sm:text-4xl">
              Trusted by regulars across four cities
            </h2>
          </div>

          <div className="flex items-center gap-4 border-t border-[#E5DCCD] pt-4 md:border-t-0 md:pt-0">
            <div className="flex items-center gap-1 text-[#9E7630]" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-[#C69C53] text-[#9E7630]" aria-hidden="true" />
              ))}
            </div>
            <p className="text-sm text-[#1C1714] tabular-nums">
              <span className="font-semibold">4.9 / 5</span>
              <span className="text-[#665D52]"> · 1,420 verified studio visits</span>
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#E5DCCD] bg-[#FAF7F2] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1 text-[#9E7630]" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 fill-[#C69C53] text-[#9E7630]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#665D52] tabular-nums">
                    {review.rating.toFixed(1)} · {review.visitDate}
                  </span>
                </div>

                <blockquote className="mt-4 text-[15px] leading-relaxed text-[#1C1714]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-[#E5DCCD] pt-4">
                <p className="font-display text-xl font-semibold text-[#1C1714]">
                  {review.clientName}
                </p>
                <p className="mt-0.5 text-xs text-[#665D52]">
                  <span>{review.serviceTaken}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{review.branchName}</span>
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
