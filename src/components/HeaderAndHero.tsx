import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES, PRODUCTS, Product } from '../data/storeData';
import { ProductVisual, SafeImage } from './ProductVisual';
import { SLEEK_EASE } from './MotionPrimitives';
import { BrandLogo } from './BrandLogo';

interface HeaderAndHeroProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onQuickView: (product: Product) => void;
  onNavigateSection: (sectionId: string) => void;
  showHero?: boolean;
  onLogoClick?: () => void;
}

export const HeaderAndHero: React.FC<HeaderAndHeroProps> = ({
  cartCount,
  onOpenCart,
  onOpenMenu,
  onOpenSearch,
  onOpenAccount,
  onQuickView,
  onNavigateSection,
  showHero = true,
  onLogoClick,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startTimeRef = useRef(0);
  const dragAxisRef = useRef<'none' | 'x' | 'y'>('none');
  const didSwipeRef = useRef(false);

  useEffect(() => {
    if (isPaused || isDragging) return;
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, isDragging, activeSlideIdx]);

  const handleSelectSlide = (idx: number) => {
    setActiveSlideIdx(idx);
  };

  const goToNextSlide = () => {
    setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goToPrevSlide = () => {
    setActiveSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, [role="tab"]')) {
      return;
    }
    pointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    startTimeRef.current = Date.now();
    dragAxisRef.current = 'none';
    didSwipeRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    if (dragAxisRef.current === 'none') {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) >= Math.abs(dy)) {
        dragAxisRef.current = 'x';
        didSwipeRef.current = true;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unavailable
        }
      } else {
        dragAxisRef.current = 'y';
        pointerIdRef.current = null;
        return;
      }
    }

    if (dragAxisRef.current === 'x') {
      setDragOffset(dx);
    }
  };

  const finishSwipe = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - startXRef.current;
    const elapsed = Math.max(1, Date.now() - startTimeRef.current);
    const velocity = Math.abs(dx) / elapsed;
    const wasHorizontal = dragAxisRef.current === 'x';

    pointerIdRef.current = null;
    dragAxisRef.current = 'none';
    setIsDragging(false);
    setDragOffset(0);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if not captured
    }

    if (wasHorizontal && (Math.abs(dx) > 45 || (Math.abs(dx) > 20 && velocity > 0.3))) {
      if (dx < 0) {
        goToNextSlide();
      } else {
        goToPrevSlide();
      }
    }

    window.setTimeout(() => {
      didSwipeRef.current = false;
    }, 50);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didSwipeRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNextSlide();
    }
  };

  const clampedDragOffset = Math.max(-72, Math.min(72, dragOffset * 0.35));

  const activeSlide = HERO_SLIDES[activeSlideIdx];
  const spotlightProduct =
    PRODUCTS.find((p) => p.id === activeSlide.productId) ?? PRODUCTS[0];

  return (
    <>
      {/* Slim Dismissible Announcement Bar */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: SLEEK_EASE }}
            className="bg-[#141414] text-white text-[11px] overflow-hidden"
          >
            <div className="py-1.5 relative flex items-center overflow-hidden">
              <motion.div
                className="flex w-max items-center select-none"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 42, ease: 'linear', repeat: Infinity }}
              >
                {(['a', 'b'] as const).map((halfKey) => (
                  <div
                    key={halfKey}
                    aria-hidden={halfKey === 'b' ? true : undefined}
                    className="flex items-center gap-12 pr-12 shrink-0"
                  >
                    {[0, 1, 2, 3].map((idx) => (
                      <span
                        key={`${halfKey}-${idx}`}
                        aria-hidden={halfKey === 'a' && idx > 0 ? true : undefined}
                        className="font-medium tracking-wide whitespace-nowrap shrink-0"
                      >
                        💝 Free shipping on 60 &amp; 90-day kits, Duo Glow Refill &amp; orders $40+ 💝
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
              <div className="absolute right-0 inset-y-0 flex items-center bg-gradient-to-l from-[#141414] via-[#141414]/95 to-transparent pl-6 pr-3">
                <button
                  type="button"
                  onClick={() => setShowAnnouncement(false)}
                  aria-label="Dismiss announcement"
                  className="p-1 text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAD6B0] border-b border-[#431F09]/10">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-12 md:h-14 flex items-center justify-between gap-4 md:gap-8">
          {/* Mobile Left Controls */}
          <div className="flex items-center gap-0.5 md:hidden">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open menu"
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#431F09] hover:bg-black/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.85} />
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#431F09] hover:bg-black/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09]"
            >
              <Search className="w-5 h-5" strokeWidth={1.85} />
            </button>
          </div>

          {/* Zone 1: Horizontal Clear Brown Brand Logo (No Background) */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (onLogoClick) {
                onLogoClick();
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="golden ritual home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09] rounded-lg"
          >
            <BrandLogo variant="brown" size="md" />
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#431F09]"
          >
            {[
              { label: 'Shop All', target: 'catalog' },
              { label: 'Kits', target: 'collections' },
              { label: 'Refills', target: 'bundle' },
              { label: 'Our Story', target: 'our-story' },
              { label: 'Reviews', target: 'results' },
              { label: 'FAQ', target: 'faq' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => onNavigateSection(item.target)}
                className="hover:text-[#2A1103] transition-colors whitespace-nowrap shrink-0 py-1 relative after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-[#431F09] after:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09] rounded"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search, Account & Cart Drawer Trigger */}
          <div className="flex items-center gap-1 md:gap-2 shrink-0 text-[#431F09]">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search catalog"
              className="hidden md:flex w-10 h-10 items-center justify-center rounded-full hover:bg-black/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09]"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.85} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="w-11 h-11 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09]"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.85} />
            </button>

            <motion.button
              key={cartCount}
              initial={cartCount > 0 ? { scale: 0.92 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="relative w-11 h-11 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09]"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.85} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#431F09] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Hero Banner Carousel Section */}
      {showHero && (
      <section id="top" className="max-w-[1360px] mx-auto px-3 md:px-8 pt-3 md:pt-5">
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured skincare hero slides"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsPaused(false);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishSwipe}
          onPointerCancel={finishSwipe}
          onClickCapture={handleClickCapture}
          onKeyDown={handleKeyDown}
          className="relative rounded-[24px] md:rounded-[32px] overflow-hidden min-h-[580px] sm:min-h-[620px] md:min-h-[660px] lg:h-[700px] bg-[#E59F76] touch-pan-y select-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
        >
          {/* Stacked Preloaded Slide Images (Zero Flash Crossfade + Live Swipe Feedback) */}
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlideIdx;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.03,
                  x: isActive ? clampedDragOffset : 0,
                }}
                transition={{
                  opacity: { duration: 0.65, ease: SLEEK_EASE },
                  scale: { duration: 0.65, ease: SLEEK_EASE },
                  x: isDragging ? { duration: 0 } : { duration: 0.4, ease: SLEEK_EASE },
                }}
                aria-hidden={!isActive}
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: isActive ? 1 : 0 }}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  fallbackLabel="golden ritual"
                  className="w-full h-full object-cover object-[76%_25%] md:object-center"
                />
                {/* Responsive contrast scrim so white copy & controls always stay crisp on every slide */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50 md:bg-gradient-to-r ${slide.overlayTone}`}
                />
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent"
                />
              </motion.div>
            );
          })}

          {/* Persistent Hero Overlay Copy & Floating Product Capsule */}
          <div className="relative z-10 h-full flex flex-col justify-between gap-10 md:gap-12 p-6 sm:p-8 md:p-12 lg:p-14 min-h-[580px] sm:min-h-[620px] md:min-h-[660px] lg:h-[700px]">
            <div className="max-w-lg pt-1 md:pt-2">
              <button
                type="button"
                onClick={() => onNavigateSection('collections')}
                className="liquid-glass-pill inline-flex items-center rounded-full px-5 py-2 text-[14px] md:text-[15px] font-medium tracking-[-0.01em] text-white transition-colors active:scale-[0.98] mb-5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <motion.span
                  key={activeSlide.tag}
                  initial={{ opacity: 0.4, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: SLEEK_EASE }}
                >
                  {activeSlide.tag}
                </motion.span>
              </button>

              <div className="min-h-[84px] md:min-h-[124px] flex items-start">
                <motion.h1
                  key={activeSlide.id}
                  initial={{ opacity: 0.35, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: SLEEK_EASE }}
                  className="text-[36px] leading-[1.08] md:text-[52px] lg:text-[58px] font-medium tracking-[-0.025em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.28)] text-balance"
                >
                  {activeSlide.headline}
                </motion.h1>
              </div>

              <div className="mt-7 md:mt-10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onQuickView(spotlightProduct)}
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-7 py-3.5 text-sm font-semibold hover:bg-[#F5F1EC] active:scale-[0.98] transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(0,0,0,0.16)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <motion.span
                    key={activeSlide.ctaLabel}
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.22, ease: SLEEK_EASE }}
                  >
                    {activeSlide.ctaLabel}
                  </motion.span>
                </button>
              </div>
            </div>

            {/* Bottom Floating Product Capsule + Carousel Dots */}
            <div className="flex flex-col items-center md:items-start gap-4 mt-auto">
              <button
                type="button"
                onClick={() => onQuickView(spotlightProduct)}
                aria-label={`View ${spotlightProduct.title}`}
                className="group w-full max-w-[360px] bg-white rounded-full p-2 flex items-center justify-between gap-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.16)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.22)] active:scale-[0.99] transition-shadow text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <motion.div
                  key={spotlightProduct.id}
                  initial={{ opacity: 0.45, x: 4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, ease: SLEEK_EASE }}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#F5F5F5] shrink-0 overflow-hidden p-1.5">
                    <ProductVisual
                      type={spotlightProduct.visualType}
                      tintHex={spotlightProduct.swatches[0].hex}
                      image={spotlightProduct.image}
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[14px] md:text-[15px] font-medium tracking-[-0.01em] text-[#141414] truncate">
                      {spotlightProduct.title}
                    </span>
                    <span className="block text-[12px] text-[#6E6A66] tabular-nums">
                      ${spotlightProduct.price.toFixed(2)} · {spotlightProduct.shippingNote}
                    </span>
                  </div>
                </motion.div>
                <span className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#EBEBEB] group-hover:bg-[#141414] group-hover:text-white text-[#141414] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </span>
              </button>

              {/* Pagination Dots + Manual Prev/Next Controls */}
              <div className="flex items-center gap-3 self-center md:self-start md:pl-1">
                <button
                  type="button"
                  onClick={goToPrevSlide}
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 border border-white/25 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-black/25 backdrop-blur-md border border-white/15"
                  role="tablist"
                  aria-label="Hero slides"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${idx + 1}`}
                        onClick={() => handleSelectSlide(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isActive ? 'w-7 bg-white' : 'w-2 bg-white/60 hover:bg-white/90'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goToNextSlide}
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 border border-white/25 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
};
