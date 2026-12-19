import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/catalog';

export function ReviewsSection() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-t border-[#E3D7C7] bg-[#F2EAE0]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E3D7C7] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#8A682C] uppercase">
              Client Stories
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-[-0.01em] text-[#2B1B12] sm:text-4xl"
            >
              Loved Across Pakistan
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#4A3326]">
            <div className="flex items-center gap-0.5 text-[#B08A45]" aria-label="5 out of 5 average rating">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#B08A45] text-[#B08A45]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="tabular-nums font-semibold text-[#2B1B12]">4.9 / 5</span>
            <span className="text-[#6E5445]">Verified buyers</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CUSTOMER_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-sm border border-[#E3D7C7] bg-[#FAF6EF] p-6 sm:p-7"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#B08A45]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#B08A45] text-[#B08A45]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 font-serif text-[20px] leading-[1.45] text-[#2B1B12]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#EDE3D5] pt-4">
                <p className="text-sm font-semibold text-[#2B1B12]">
                  {review.customerName}
                  <span className="mx-1.5 font-normal text-[#B08A45]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-normal text-[#6E5445]">{review.city}</span>
                </p>
                <p className="mt-1 text-xs text-[#6E5445]">
                  Purchased: <span className="text-[#4A3326]">{review.productPurchased}</span>
                  <span className="mx-1.5 text-[#B08A45]" aria-hidden="true">
                    ·
                  </span>
                  <span>{review.dateLabel}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
