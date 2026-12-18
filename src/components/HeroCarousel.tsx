import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Building2 } from 'lucide-react';
import { HeroSlide } from '../types/portal';
import { clampSlideIndex, getNextSlideIndex, getPrevSlideIndex } from '../utils/portalData';

interface HeroCarouselProps {
  slides: HeroSlide[];
  autoPlayMs?: number;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  slides,
  autoPlayMs = 5000,
}) => {
  const total = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [isHovering, setIsHovering] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || isHovering || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, total));
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, total, autoPlayMs]);

  if (total === 0) return null;

  const currentIndex = clampSlideIndex(activeIndex, total);
  const activeSlide = slides[currentIndex];

  const handleNext = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, total));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => getPrevSlideIndex(prev, total));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Campus & Event Highlights Slider"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex flex-col focus-visible:outline-none"
    >
      {/* Slide Viewport */}
      <div
        className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          data-testid="hero-carousel-track"
        >
          {slides.map((slide, idx) => {
            const hasFailed = Boolean(failedSlides[slide.id]);
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${idx + 1} of ${total}: ${slide.caption}`}
                aria-hidden={idx !== currentIndex}
                className="w-full h-full shrink-0 relative bg-slate-100 dark:bg-slate-800"
              >
                {!hasFailed ? (
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                    <Building2 className="w-12 h-12 text-blue-800 dark:text-blue-400 mb-3" aria-hidden="true" />
                    <p className="font-display font-semibold text-slate-800 dark:text-slate-100">
                      {slide.caption}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Left / Right Overlay Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center border border-white/25 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center border border-white/25 transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Caption & Interactive Slider Bar */}
      <div className="px-3.5 py-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <p aria-live="polite" className="text-xs font-medium text-slate-700 dark:text-slate-200 leading-snug">
            {activeSlide.dateLabel && (
              <span className="font-mono-tabular text-slate-500 dark:text-slate-400 mr-1.5">
                {activeSlide.dateLabel} ·
              </span>
            )}
            <span>{activeSlide.caption}</span>
          </p>
          <span
            data-testid="hero-carousel-counter"
            className="font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0"
          >
            {currentIndex + 1} / {total}
          </span>
        </div>

        {total > 1 && (
          <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <div className="flex-1 min-w-[110px] flex items-center gap-2">
              <label htmlFor="hero-carousel-slider" className="sr-only">
                Slide position slider
              </label>
              <input
                id="hero-carousel-slider"
                type="range"
                min={0}
                max={total - 1}
                step={1}
                value={currentIndex}
                aria-label="Slide position slider"
                aria-valuetext={`Slide ${currentIndex + 1} of ${total}: ${activeSlide.caption}`}
                onChange={(e) => setActiveIndex(clampSlideIndex(Number(e.target.value), total))}
                className="w-full h-1.5 accent-blue-800 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0" role="group" aria-label="Choose slide">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.caption}`}
                  aria-pressed={idx === currentIndex}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-5 bg-blue-800 dark:bg-blue-400'
                      : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
