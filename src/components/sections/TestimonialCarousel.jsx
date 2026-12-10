import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import Container from '../ui/Container';

/*
 * NOTE: Currently receives static `items` from `homeData.js`.
 * In production, fetch from `GET /api/v1/testimonials?isPublished=true`
 * Payload shape per item:
 * {
 *   id: string,
 *   quote: string,
 *   name: string,
 *   role: string,
 *   initials: string,
 *   avatarUrl?: string,
 *   project: string,
 *   order: number,
 *   isPublished: boolean
 * }
 */

/**
 * Interactive testimonial slider matching the editorial quote + client portrait layout.
 */
export default function TestimonialCarousel({ items = [], loading = false, error = null }) {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const carouselKey = items.map((item) => item.id ?? item.name).join('|');

  return (
    <section aria-labelledby="testimonial-carousel-heading" className="bg-white py-20 lg:py-28">
      <Container>
        <h2
          id="testimonial-carousel-heading"
          className="mb-8 text-center text-2xl font-normal tracking-tight text-ink sm:text-3xl"
        >
          What our clients say
        </h2>
        {items.length > 0 ? (
          <div className="mx-auto max-w-4xl">
            <Swiper
              key={carouselKey}
              modules={[Autoplay]}
              loop={items.length > 1}
              speed={450}
              spaceBetween={32}
              autoplay={
                prefersReducedMotion || items.length <= 1
                  ? false
                  : { delay: 2400, disableOnInteraction: false, pauseOnMouseEnter: true }
              }
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            >
              {items.map((item) => (
                <SwiperSlide key={item.id ?? item.name}>
                  <div>
                    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                      {/* Client avatar — top centered on mobile, right column on desktop */}
                      <div className="flex flex-col items-center text-center md:order-last md:col-span-4">
                        {item.avatarUrl ? (
                          <img
                            src={item.avatarUrl}
                            alt={item.name}
                            className="h-20 w-20 rounded-full border-2 border-secondary/70 object-cover shadow-soft sm:h-24 sm:w-24"
                          />
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-secondary/70 bg-primary/10 font-display text-xl font-semibold text-primary shadow-soft sm:h-24 sm:w-24">
                            {item.initials}
                          </div>
                        )}
                        <p className="mt-4 text-sm font-medium text-ink">{item.name}</p>
                        <p className="mt-0.5 text-xs text-muted">{item.role}</p>
                      </div>

                      {/* Quote */}
                      <div className="md:col-span-8">
                        <span
                          aria-hidden="true"
                          className="mb-3 block font-display text-4xl leading-none text-secondary"
                        >
                          &ldquo;
                        </span>
                        <blockquote className="font-display text-xl italic leading-relaxed text-ink sm:text-2xl lg:text-[26px]">
                          {item.quote}
                        </blockquote>
                      </div>
                    </div>

                    {/* Project tag pill */}
                    <div className="mt-8 flex justify-center md:justify-start">
                      <span className="inline-flex items-center rounded-full bg-[#F7F6F2] px-4 py-1.5 text-xs text-muted">
                        Project Delivered &middot; {item.project}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-primary/10 pt-6">
              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id ?? item.name}
                    type="button"
                    onClick={() => swiperRef.current?.slideToLoop(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      idx === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-primary/20 hover:bg-primary/40'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-primary/15 bg-white text-primary transition-colors hover:bg-surface"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white transition-colors hover:bg-[#002f28]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <p
            role={error ? 'alert' : undefined}
            className="mx-auto max-w-4xl border-y border-primary/10 py-8 text-center text-sm text-muted"
          >
            {error || (loading ? 'Loading testimonials…' : 'No testimonials published yet.')}
          </p>
        )}
      </Container>
    </section>
  );
}
