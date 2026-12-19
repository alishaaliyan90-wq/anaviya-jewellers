import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { ProductCategory } from '../types/store';

interface HeroCarouselProps {
  onShopNow: (category: ProductCategory) => void;
}

const SLIDE_INTERVAL_MS = 3000;

export function HeroCarousel({ onShopNow }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-label="Featured jewellery campaign"
      className="relative w-full overflow-hidden border-b border-[#3E2A1E] bg-[#2B1B12]"
    >
      <div className="relative h-[500px] w-full sm:h-[560px] lg:h-[640px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              {/* Full-bleed background photograph covering entire hero section */}
              <img
                src={slide.image}
                alt={slide.headline}
                loading="eager"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover object-[70%_35%] sm:object-center ${
                  isActive ? 'animate-slow-zoom' : ''
                }`}
              />

              {/* Soft dark transparent espresso overlay for crisp white text & gold button readability */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#1A0F08]/85 via-[#24150C]/55 to-[#1A0F08]/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A0F08]/60 via-transparent to-[#1A0F08]/20"
              />

              {/* Text & CTA positioned cleanly on top of the full background image */}
              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8 lg:px-8">
                <div className="max-w-xl py-12">
                  <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#E6C98C] uppercase">
                    {slide.kicker}
                  </p>
                  <h1 className="font-serif text-[clamp(2.35rem,4.8vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#FFFFFF] drop-shadow-sm">
                    {slide.headline}
                  </h1>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#F5EDE1] sm:text-base">
                    {slide.subheadline}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => onShopNow(slide.targetCategory)}
                      className="inline-flex h-12 items-center gap-2.5 rounded-sm bg-[#C9A45C] px-7 text-sm font-semibold tracking-[0.02em] text-[#1F120A] shadow-md transition-colors duration-200 hover:bg-[#D8B876] whitespace-nowrap shrink-0"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slide Controls */}
        <div className="absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-8">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${index + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-[3px] transition-all duration-300 ${
                    isActive
                      ? 'w-10 bg-[#D4B475]'
                      : 'w-5 bg-[#FAF6EF]/50 hover:bg-[#FAF6EF]/80'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF6EF]/35 bg-[#1D110A]/45 text-[#FAF6EF] backdrop-blur-sm transition-colors hover:border-[#D4B475] hover:bg-[#2B1B12]/75"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF6EF]/35 bg-[#1D110A]/45 text-[#FAF6EF] backdrop-blur-sm transition-colors hover:border-[#D4B475] hover:bg-[#2B1B12]/75"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
