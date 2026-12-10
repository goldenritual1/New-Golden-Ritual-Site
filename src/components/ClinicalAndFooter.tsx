import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Globe,
  Pause,
  Play,
  Plus,
  ShoppingBag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMMUNITY_STORIES,
  CURRENCIES,
  CurrencyCode,
  EFFICACY_STATS,
  FAQS,
  INGREDIENTS,
  PRODUCTS,
  Product,
  ROUTINE_STEPS,
  SKIN_CONCERNS,
  formatPrice,
} from '../data/storeData';
import { ProductVisual, SafeImage } from './ProductVisual';
import {
  AnimatedCounter,
  RevealOnScroll,
  SLEEK_EASE,
  ScrollingMarquee,
} from './MotionPrimitives';
import { BrandLogo } from './BrandLogo';

interface ClinicalAndFooterProps {
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, swatchName: string) => void;
  onOpenIngredientsModal: () => void;
  onNavigateSection: (sectionId: string) => void;
  footerOnly?: boolean;
  onOpenCouponModal?: () => void;
  couponUnlocked?: boolean;
}

const STEP_IMAGES = [
  '/src/assets/images/hero_turmeric_apply_1796440333221.jpg',
  '/src/assets/images/hero_turmeric_freckles_open_1796440767538.jpg',
  '/src/assets/images/hero_turmeric_smile_1796440334478.jpg',
  '/src/assets/images/hero_turmeric_wink_1796440336053.jpg',
];

export const ClinicalAndFooter: React.FC<ClinicalAndFooterProps> = ({
  currency,
  onChangeCurrency,
  onQuickView,
  onAddToCart,
  onOpenIngredientsModal,
  onNavigateSection,
  footerOnly = false,
  onOpenCouponModal,
  couponUnlocked = false,
}) => {
  const [concernIdx, setConcernIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [activeStep, setActiveStep] = useState(1);
  const [mutedStories, setMutedStories] = useState<Record<string, boolean>>({});
  const [pausedStories, setPausedStories] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const activeConcern = SKIN_CONCERNS[concernIdx];
  const concernProduct =
    PRODUCTS.find((p) => p.id === activeConcern.productId) ?? PRODUCTS[0];

  const currentRoutineStep =
    ROUTINE_STEPS.find((s) => s.step === activeStep) ?? ROUTINE_STEPS[0];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {!footerOnly && (
        <>
      {/* Results & Real Customer Notes + Interactive Before/After Slider */}
      <section id="results" className="bg-[#F5F1EC] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <RevealOnScroll className="text-center max-w-xl mx-auto">
            <h2 className="text-[30px] md:text-[42px] font-medium tracking-tight text-[#141414]">
              See why customers love Golden Ritual
            </h2>
            <p className="text-sm md:text-[15px] text-[#4A4642] mt-2">
              Honest experiences from our twist-up Dark Spot remover Stick routine
            </p>
          </RevealOnScroll>

          {/* 4 Concern Selector Circles */}
          <div className="mt-8 flex items-center justify-center gap-4 sm:gap-8 overflow-x-auto no-scrollbar pb-2">
            {SKIN_CONCERNS.map((item, idx) => {
              const isSelected = idx === concernIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setConcernIdx(idx)}
                  className="flex flex-col items-center gap-2 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-xl p-1"
                >
                  <span
                    className={`relative w-16 h-16 rounded-full p-1 transition-all ${
                      isSelected ? 'bg-white' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="active-concern-ring"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full ring-2 ring-[#141414] pointer-events-none"
                      />
                    )}
                    <svg viewBox="0 0 64 64" className="w-full h-full rounded-full">
                      <defs>
                        <radialGradient id={`skin-${item.id}`} cx="40%" cy="35%" r="70%">
                          <stop offset="0%" stopColor="#D79E7F" />
                          <stop offset="100%" stopColor={item.beforeTone} />
                        </radialGradient>
                      </defs>
                      <circle cx="32" cy="32" r="32" fill={`url(#skin-${item.id})`} />
                      {item.id === 'dark-spots' && (
                        <g fill="#5C2D18" opacity="0.5">
                          <circle cx="23" cy="24" r="3.4" />
                          <circle cx="40" cy="28" r="2.8" />
                          <circle cx="30" cy="41" r="3.1" />
                        </g>
                      )}
                      {item.id === 'post-acne' && (
                        <g fill="#6E3520" opacity="0.48">
                          <circle cx="25" cy="26" r="2.5" />
                          <circle cx="38" cy="34" r="2.2" />
                          <circle cx="28" cy="39" r="2.4" />
                        </g>
                      )}
                      {item.id === 'sensitivity' && (
                        <circle cx="32" cy="32" r="14" fill="#DC5D68" opacity="0.25" />
                      )}
                      {item.id === 'travel-clean' && (
                        <circle cx="32" cy="32" r="12" fill="#FFF3D1" opacity="0.4" />
                      )}
                    </svg>
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isSelected ? 'text-[#141414]' : 'text-[#6E6A66]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Before/After Comparison Card */}
          <RevealOnScroll className="mt-8 max-w-4xl mx-auto bg-white rounded-[24px] p-4 sm:p-6 md:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* Interactive Comparison Box */}
            <div className="md:col-span-6">
              <div className="relative aspect-[4/3.6] rounded-2xl overflow-hidden select-none bg-[#B87E62]">
                {/* AFTER layer */}
                <svg
                  viewBox="0 0 400 360"
                  className="w-full h-full block"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <radialGradient id="afterSkin" cx="55%" cy="45%" r="75%">
                      <stop offset="0%" stopColor="#DDA98D" />
                      <stop offset="60%" stopColor={activeConcern.afterTone} />
                      <stop offset="100%" stopColor="#9E654B" />
                    </radialGradient>
                  </defs>
                  <rect width="400" height="360" fill="url(#afterSkin)" />
                  <ellipse cx="265" cy="185" rx="70" ry="38" fill="rgba(255,244,224,0.22)" />
                  <path
                    d="M170 72 Q220 56 268 74"
                    stroke="#321F17"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <ellipse cx="222" cy="112" rx="28" ry="14" fill="#FFFFFF" opacity="0.88" />
                  <circle cx="220" cy="112" r="9" fill="#2A170F" />
                </svg>

                {/* BEFORE layer */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <svg
                    viewBox="0 0 400 360"
                    className="w-full h-full block"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <radialGradient id="beforeSkin" cx="55%" cy="45%" r="75%">
                        <stop offset="0%" stopColor="#C4896B" />
                        <stop offset="65%" stopColor={activeConcern.beforeTone} />
                        <stop offset="100%" stopColor="#7A4832" />
                      </radialGradient>
                    </defs>
                    <rect width="400" height="360" fill="url(#beforeSkin)" />
                    <path
                      d="M170 72 Q220 56 268 74"
                      stroke="#321F17"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <ellipse cx="222" cy="112" rx="28" ry="14" fill="#FFFFFF" opacity="0.88" />
                    <circle cx="220" cy="112" r="9" fill="#2A170F" />
                    {Array.from({ length: activeConcern.spotsCount }).map((_, i) => {
                      const cx = 65 + ((i * 53) % 130);
                      const cy = 125 + ((i * 37) % 165);
                      return (
                        <circle
                          key={i}
                          cx={cx}
                          cy={cy}
                          r={i % 3 === 0 ? 5.5 : 3.2}
                          fill="#5B2A16"
                          opacity="0.48"
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Before / After Labels */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-sm text-[11px] font-medium text-white pointer-events-none">
                  Before
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm text-[11px] font-medium text-[#141414] pointer-events-none">
                  After
                </span>

                {/* Vertical Divider & Handle */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none shadow"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAD6B0]/95 backdrop-blur border border-white flex items-center justify-center text-[#431F09] shadow-md">
                    <span className="text-[11px] font-bold tracking-widest">|||</span>
                  </div>
                </div>

                <input
                  type="range"
                  min={10}
                  max={90}
                  value={sliderPos}
                  aria-label={`Before and after comparison for ${activeConcern.label}`}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
            </div>

            {/* Verified Customer Review + Product Link */}
            <div className="md:col-span-6 flex flex-col justify-between h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeConcern.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: SLEEK_EASE }}
                >
                  <span className="inline-block rounded-md bg-[#FAD6B0]/55 text-[#431F09] px-3 py-1 text-xs font-medium">
                    Verified Buyer &middot; {activeConcern.timeframe}
                  </span>

                  <p className="mt-4 text-base md:text-lg leading-relaxed text-[#141414]">
                    {activeConcern.quote}
                  </p>

                  <p className="mt-4 font-sans text-[20px] md:text-[22px] font-semibold tracking-tight text-[#D95D00]">
                    {activeConcern.author}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 pt-5 border-t border-black/[0.08]">
                <button
                  type="button"
                  onClick={() => onQuickView(concernProduct)}
                  className="w-full flex items-center justify-between gap-3 rounded-xl hover:bg-[#F7F6F4] p-2 -mx-2 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#F7F6F4] p-1 shrink-0">
                      <ProductVisual
                        type={concernProduct.visualType}
                        tintHex={concernProduct.swatches[0].hex}
                        image={concernProduct.image}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#141414]">
                        {concernProduct.title}
                      </p>
                      <p className="text-xs text-[#6E6A66] tabular-nums">
                        {formatPrice(concernProduct.price, currency)} &middot;{' '}
                        {concernProduct.shippingNote}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#141414]" />
                </button>
              </div>
            </div>
          </RevealOnScroll>

          {/* Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {SKIN_CONCERNS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`View ${c.label} review`}
                onClick={() => setConcernIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === concernIdx ? 'w-7 bg-[#141414]' : 'w-2 bg-[#C8C2BC]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-14 md:py-20">
        <RevealOnScroll className="text-center max-w-2xl mx-auto">
          <h2 className="text-[28px] md:text-[40px] leading-[1.15] font-medium tracking-tight text-[#141414]">
            Ingredients chosen to visibly brighten dark spots without bleaching
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INGREDIENTS.map((ing, idx) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: SLEEK_EASE }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-[#FAF8F6] p-6 text-center flex flex-col items-center transition-shadow hover:shadow-sm"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3.4,
                  delay: idx * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${ing.tint} shadow-inner border border-white mb-4 flex items-center justify-center`}
              >
                <span className="w-5 h-5 rounded-full bg-white/45 blur-[1px]" />
              </motion.div>
              <h3 className="text-base font-semibold text-[#141414]">{ing.name}</h3>
              <p className="text-sm text-[#4A4642] mt-2 leading-relaxed">{ing.summary}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onOpenIngredientsModal}
            className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            Ingredient Glossary
          </button>
        </div>
      </section>

      {/* Interactive 4-Step Routine Stepper ("How to use Dark Spot remover Stick") */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 pb-16">
        <RevealOnScroll className="rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-[#EFE0D4]">
          <div className="lg:col-span-5 h-72 sm:h-96 lg:h-auto relative overflow-hidden bg-[#DEC9BC]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`step-img-${activeStep}`}
                initial={{ opacity: 0, filter: 'blur(8px)', scale: 1.04 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(6px)' }}
                transition={{ duration: 0.4, ease: SLEEK_EASE }}
                className="w-full h-full"
              >
                <SafeImage
                  src={STEP_IMAGES[(activeStep - 1) % STEP_IMAGES.length]}
                  alt={`Golden Ritual routine step ${activeStep}`}
                  className="w-full h-full object-cover object-[74%_center]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 md:p-14 flex flex-col justify-center">
            {/* Stepper Track */}
            <div className="relative flex items-center justify-between max-w-md mx-auto w-full mb-8">
              <div
                aria-hidden="true"
                className="absolute left-5 right-5 top-1/2 -translate-y-1/2 border-t border-dashed border-[#B5A396]"
              />
              {ROUTINE_STEPS.map((s) => {
                const isActive = s.step === activeStep;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(s.step)}
                    aria-label={`Select ${s.code}: ${s.title}`}
                    className={`relative z-10 w-10 h-10 rounded-full text-xs font-semibold flex items-center justify-center transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                      isActive
                        ? 'text-white'
                        : 'bg-[#F5EBE3] text-[#141414] border border-black/15 hover:bg-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-routine-step-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#141414] -z-10"
                      />
                    )}
                    {s.step}
                  </button>
                );
              })}
            </div>

            <div className="text-center max-w-lg mx-auto min-h-[120px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`step-copy-${activeStep}`}
                  initial={{ opacity: 0, filter: 'blur(4px)', y: 6 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={{ opacity: 0, filter: 'blur(4px)', y: -6 }}
                  transition={{ duration: 0.28, ease: SLEEK_EASE }}
                >
                  <p className="text-xs font-medium text-[#4A4642]">
                    {currentRoutineStep.code}
                  </p>
                  <h3 className="text-[28px] md:text-[36px] font-medium tracking-tight text-[#141414] mt-1.5">
                    {currentRoutineStep.title}
                  </h3>
                  <p className="text-sm md:text-[15px] text-[#4A4642] mt-2.5 leading-relaxed">
                    {currentRoutineStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 4 Step Product Cards */}
            <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-3.5 max-w-lg mx-auto w-full">
              {ROUTINE_STEPS.map((s) => {
                const stepProduct =
                  PRODUCTS.find((p) => p.id === s.productId) ?? PRODUCTS[0];
                const isSelected = s.step === activeStep;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(s.step)}
                    className={`aspect-square rounded-2xl bg-white p-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                      isSelected
                        ? 'ring-2 ring-[#141414] shadow-md -translate-y-0.5'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    title={stepProduct.title}
                  >
                    <ProductVisual
                      type={stepProduct.visualType}
                      tintHex={stepProduct.swatches[0].hex}
                      image={stepProduct.image}
                    />
                  </button>
                );
              })}
            </div>

            {/* Stepper Prev/Next Arrows */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous step"
                onClick={() =>
                  setActiveStep((prev) =>
                    prev === 1 ? ROUTINE_STEPS.length : prev - 1
                  )
                }
                className="w-10 h-10 rounded-full border border-black/15 bg-white/60 hover:bg-white flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#141414]" />
              </button>
              <button
                type="button"
                aria-label="Next step"
                onClick={() =>
                  setActiveStep((prev) =>
                    prev === ROUTINE_STEPS.length ? 1 : prev + 1
                  )
                }
                className="w-10 h-10 rounded-full border border-black/15 bg-white/60 hover:bg-white flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4 text-[#141414]" />
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Ritual Highlights Card with Count-Up Animation */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 pb-16">
        <RevealOnScroll className="rounded-[28px] bg-[#F5F1EC] px-6 py-10 md:px-14 md:py-16">
          <h2 className="text-[28px] md:text-[40px] leading-[1.15] font-medium tracking-tight text-[#141414] text-center max-w-xl mx-auto">
            Simple by design. Built for consistency.
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {EFFICACY_STATS.map((stat) => {
              const numericTarget = parseInt(stat.percent, 10) || 100;
              return (
                <div
                  key={`${stat.percent}-${stat.suffix}`}
                  className="flex items-center gap-5 bg-white/60 rounded-2xl p-5"
                >
                  <div
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full shrink-0 shadow-inner relative overflow-hidden"
                    style={{ background: stat.bg }}
                  >
                    {stat.pattern === 'bubbles' && (
                      <div className="absolute inset-0 opacity-60">
                        <span className="absolute top-3 left-4 w-3 h-3 rounded-full bg-white/70" />
                        <span className="absolute bottom-5 right-4 w-4 h-4 rounded-full bg-white/60" />
                        <span className="absolute top-10 right-7 w-2 h-2 rounded-full bg-white/80" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-[34px] md:text-[42px] font-medium tracking-tight text-[#141414] leading-none tabular-nums">
                      <AnimatedCounter target={numericTarget} suffix={stat.suffix} />
                    </p>
                    <p className="text-sm text-[#4A4642] mt-2 leading-snug">{stat.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-[#6E6A66]">
            Results vary from person to person. Always patch test before first use and wear daily
            sunscreen.
          </p>
        </RevealOnScroll>
      </section>

      {/* Journal & Routine Guides ("Skin basics & 5-minute rituals") */}
      <section id="journal" className="max-w-[1360px] mx-auto px-4 md:px-8 pb-16">
        <RevealOnScroll>
          <h2 className="text-[28px] md:text-[38px] font-medium tracking-tight text-[#141414] text-center mb-8 md:mb-10">
            Skincare basics &amp; 5-minute rituals
          </h2>
        </RevealOnScroll>

        <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {COMMUNITY_STORIES.map((story, idx) => {
            const product = PRODUCTS.find((p) => p.id === story.productId) ?? PRODUCTS[0];
            const isMuted = mutedStories[story.id] ?? true;
            const isPaused = pausedStories[story.id] ?? false;

            return (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: SLEEK_EASE }}
                className="min-w-[74%] sm:min-w-[46%] md:min-w-0 snap-start relative rounded-[24px] overflow-hidden aspect-[9/14] bg-[#E8DFD9]"
              >
                <motion.div
                  animate={isPaused ? { scale: 1 } : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full"
                >
                  <SafeImage
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover object-[74%_center]"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15"
                />

                {/* Top-Right Play / Mute Controls */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isPaused ? 'Play story' : 'Pause story'}
                    onClick={() =>
                      setPausedStories((prev) => ({
                        ...prev,
                        [story.id]: !isPaused,
                      }))
                    }
                    className="w-9 h-9 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/65 transition-colors"
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    aria-label={isMuted ? 'Unmute story' : 'Mute story'}
                    onClick={() =>
                      setMutedStories((prev) => ({
                        ...prev,
                        [story.id]: !isMuted,
                      }))
                    }
                    className="w-9 h-9 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/65 transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Journal Headline Overlay + Floating Product Card */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-2.5">
                  <div className="px-1 text-white">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                      {story.tag}
                    </p>
                    <h3 className="text-base font-semibold leading-snug mt-0.5">{story.title}</h3>
                    <p className="text-xs text-white/85 line-clamp-2 mt-1">{story.caption}</p>
                  </div>

                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2 pr-2.5 flex items-center justify-between gap-2.5 shadow-md">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="flex items-center gap-2.5 min-w-0 text-left"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#F7F6F4] p-1 shrink-0">
                        <ProductVisual
                          type={product.visualType}
                          tintHex={product.swatches[0].hex}
                          image={product.image}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#141414] truncate">
                          {product.title}
                        </p>
                        <p className="text-xs font-semibold text-[#141414] tabular-nums mt-0.5">
                          {formatPrice(product.price, currency)}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product, product.swatches[0].name)}
                      aria-label={`Quick add ${product.title}`}
                      className="w-9 h-9 rounded-full bg-[#F5F1EC] hover:bg-[#141414] hover:text-white text-[#141414] flex items-center justify-center shrink-0 transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion ("Frequently asked questions") */}
      <section id="faq" className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <RevealOnScroll className="lg:col-span-5">
            <h2 className="text-[32px] md:text-[42px] leading-[1.1] font-medium tracking-tight text-[#141414]">
              Frequently asked questions
            </h2>
            <p className="text-sm md:text-[15px] text-[#4A4642] mt-4 leading-relaxed max-w-md">
              Quick answers about the Dark Spot remover Stick, kits, refills, returns, and US
              shipping.
            </p>
            <button
              type="button"
              onClick={() => setShowAllFaqs((prev) => !prev)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              {showAllFaqs ? 'Collapse FAQs' : 'View Full FAQs'}
            </button>
          </RevealOnScroll>

          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
            {FAQS.map((faq, idx) => {
              const isOpen = showAllFaqs || openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      if (showAllFaqs) {
                        setShowAllFaqs(false);
                        setOpenFaqIdx(idx);
                      } else {
                        setOpenFaqIdx(isOpen ? null : idx);
                      }
                    }}
                    className="w-full flex items-center justify-between gap-4 text-left text-base md:text-lg font-medium text-[#141414] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded"
                  >
                    <span>{faq.q}</span>
                    <Plus
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: SLEEK_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-sm md:text-[15px] text-[#4A4642] leading-relaxed pr-6">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
        </>
      )}

      {/* Scrolling Marquee Ticker */}
      <ScrollingMarquee onShopClick={() => onNavigateSection('catalog')} />

      {/* Multi-Column Editorial Footer */}
      <footer className="bg-[#FAD6B0] text-[#431F09] border-t border-[#431F09]/10 pt-14 pb-10">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#431F09]/15">
            {/* Brand & Newsletter */}
            <div className="md:col-span-5 max-w-md">
              <div className="inline-flex items-center">
                <BrandLogo variant="brown" size="lg" />
              </div>
              <p className="text-sm text-[#431F09]/80 mt-3 leading-relaxed">
                Join the list and get 15% off your first order &mdash; plus weekly rituals, routine
                tips, and first look at new releases.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="mt-5 flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 rounded-full bg-white/65 border border-[#431F09]/20 px-4 py-2.5 text-sm text-[#431F09] placeholder:text-[#431F09]/50 focus:outline-none focus:ring-2 focus:ring-[#431F09]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#431F09] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#2A1103] transition-colors whitespace-nowrap shrink-0"
                >
                  Sign up
                </button>
              </form>
              {newsletterSubscribed && (
                <p className="text-xs font-medium text-[#1B5E3A] mt-2.5">
                  Welcome to Golden Ritual. Check your inbox for your first ritual and 15% code.
                </p>
              )}
              {onOpenCouponModal && (
                <button
                  type="button"
                  onClick={onOpenCouponModal}
                  className="mt-3 text-xs font-semibold text-[#431F09] underline underline-offset-4 hover:text-[#2A1103] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#431F09] rounded"
                >
                  {couponUnlocked
                    ? '15% off coupon unlocked: View code GR15'
                    : 'Claim 15% off your first order →'}
                </button>
              )}
            </div>

            {/* Footer Link Columns */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#431F09]/65">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#431F09]/85">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('catalog')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      30 Days Starter
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('collections')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      60 &amp; 90-Day Kits
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('bundle')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Duo Glow Refill
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('quiz-banner')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Find Your Fit
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#431F09]/65">
                  Learn
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#431F09]/85">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('our-story')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Our Story
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('journal')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Rituals &amp; Blog
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenIngredientsModal}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Ingredients
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('results')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Customer Reviews
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#431F09]/65">
                  Good to know
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#431F09]/85">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('faq')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      FAQ
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('faq')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      Shipping Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigateSection('faq')}
                      className="hover:text-[#2A1103] transition-colors"
                    >
                      30-Day Returns
                    </button>
                  </li>
                  <li>
                    <a href="#top" className="hover:text-[#2A1103] transition-colors">
                      Back to top
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <p className="pt-6 text-xs text-[#431F09]/70 leading-relaxed max-w-3xl">
            Information on this site is general and not medical advice. Results vary. Patch test
            before first use and talk to your healthcare provider about any skin condition.
          </p>

          {/* Bottom Bar: Currency Selector, Copyright & Payment Badges */}
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative inline-flex items-center">
                <Globe className="w-4 h-4 text-[#431F09]/75 absolute left-3 pointer-events-none" />
                <select
                  aria-label="Currency selector"
                  value={currency}
                  onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
                  className="appearance-none bg-white/60 border border-[#431F09]/20 rounded-full pl-9 pr-8 py-1.5 text-xs font-medium text-[#431F09] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#431F09]"
                >
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <option key={code} value={code} className="text-[#141414]">
                      {CURRENCIES[code].label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#431F09]/75 absolute right-3 pointer-events-none" />
              </div>

              <p className="text-xs text-[#431F09]/70">
                &copy; {new Date().getFullYear()} Golden Ritual. All rights reserved.
              </p>
            </div>

            {/* Payment Method Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {['VISA', 'MASTERCARD', 'AMEX', 'APPLE PAY', 'SHOP PAY'].map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 rounded bg-white/55 border border-[#431F09]/15 text-[10px] font-semibold tracking-wider text-[#431F09]/85"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
