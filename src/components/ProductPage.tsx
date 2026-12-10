import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CurrencyCode,
  FAQS,
  PDP_COMPARISON_ROWS,
  PDP_INGREDIENT_DETAILS,
  PRODUCTS,
  Product,
  REVIEW_SUMMARIES,
  VERIFIED_REVIEWS,
  formatPrice,
} from '../data/storeData';
import { ProductVisual, SafeImage } from './ProductVisual';
import { FeltBenefitsBar, SLEEK_EASE } from './MotionPrimitives';

interface ProductPageProps {
  product: Product;
  currency: CurrencyCode;
  onSelectProduct: (product: Product) => void;
  onBackToShop: () => void;
  onAddToCart: (product: Product, swatchName: string) => void;
  onAddBundleToCart: (items: Array<{ product: Product; swatchName: string }>) => void;
}

const STARTER_AND_KIT_IDS = [
  'starter-30-day',
  'glow-duo-60-day',
  'full-kit-90-day',
];
const REFILL_IDS = ['refill-duo-8-week', 'single-refill'];

function getImageTreatment(src?: string): 'orange-graphic' | 'orange-cutout' | 'white-studio' {
  if (!src) return 'white-studio';
  if (src.includes('IMG_8226') || src.includes('3B0DCB03')) return 'orange-graphic';
  if (src.includes('5393C5A2')) return 'orange-cutout';
  return 'white-studio';
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  currency,
  onSelectProduct,
  onBackToShop,
  onAddToCart,
  onAddBundleToCart,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [bundleIncluded, setBundleIncluded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'benefits' | 'use' | 'shipping' | null>(
    'benefits'
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [reviewFilter, setReviewFilter] = useState<string>('all');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const buyBoxRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Reset gallery index when switching product variant
  useEffect(() => {
    setActiveImageIdx(0);
    setBundleIncluded(false);
    setQuantity(1);
  }, [product.id]);

  // Show sticky bottom bar once customer scrolls past main CTA
  useEffect(() => {
    const onScroll = () => {
      if (!buyBoxRef.current) return;
      const rect = buyBoxRef.current.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isRefillMode = product.collection === 'refills';
  const kitOptions = PRODUCTS.filter((p) => STARTER_AND_KIT_IDS.includes(p.id));
  const refillOptions = PRODUCTS.filter((p) => REFILL_IDS.includes(p.id));
  const activeGroupOptions = isRefillMode ? refillOptions : kitOptions;

  const companionProduct = isRefillMode
    ? PRODUCTS.find((p) => p.id === 'starter-30-day') ?? PRODUCTS[0]
    : PRODUCTS.find((p) => p.id === 'refill-duo-8-week') ?? PRODUCTS[3];

  const gallery = product.gallery ?? (product.image ? [product.image] : []);
  const hasGallery = gallery.length > 0;
  const activeSrc = gallery[activeImageIdx] ?? product.image;
  const imgTreatment = getImageTreatment(activeSrc);

  const summary = REVIEW_SUMMARIES[product.id] ?? { score: 4.9, count: 123 };
  const totalUnitPrice =
    (product.price + (bundleIncluded ? companionProduct.price : 0)) * quantity;
  const unlocksFreeShipping =
    product.shippingNote.toLowerCase().includes('free us') ||
    totalUnitPrice >= 40 ||
    bundleIncluded;

  const handleAddOrder = () => {
    const itemsToAdd: Array<{ product: Product; swatchName: string }> = [];
    for (let i = 0; i < quantity; i++) {
      itemsToAdd.push({ product, swatchName: product.swatches[0].name });
      if (bundleIncluded) {
        itemsToAdd.push({
          product: companionProduct,
          swatchName: companionProduct.swatches[0].name,
        });
      }
    }
    if (itemsToAdd.length === 1) {
      onAddToCart(itemsToAdd[0].product, itemsToAdd[0].swatchName);
    } else {
      onAddBundleToCart(itemsToAdd);
    }
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredReviews =
    reviewFilter === 'all'
      ? VERIFIED_REVIEWS
      : VERIFIED_REVIEWS.filter((r) => r.productId === reviewFilter);

  return (
    <main className="bg-white text-[#141414] pb-20 md:pb-8">
      {/* Top Breadcrumb + Jump Links Bar */}
      <div className="border-b border-black/[0.07] bg-[#FAF8F5]">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs md:text-[13px] text-[#6E6A66]">
            <button
              type="button"
              onClick={onBackToShop}
              className="inline-flex items-center gap-1.5 font-semibold text-[#141414] hover:text-[#D95D00] transition-colors pr-2 border-r border-black/15"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Shop</span>
            </button>
            <button
              type="button"
              onClick={onBackToShop}
              className="hover:text-[#141414] transition-colors hidden sm:inline"
            >
              Home
            </button>
            <span className="hidden sm:inline">/</span>
            <span className="text-[#141414] font-medium truncate max-w-[240px] sm:max-w-none">
              {product.title}
            </span>
          </div>

          <nav
            aria-label="Product page sections"
            className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#4A4642]"
          >
            <span className="text-[#6E6A66]">Jump to:</span>
            {[
              { label: 'Ingredients', target: 'pdp-ingredients' },
              { label: 'Stick vs. Bar', target: 'pdp-comparison' },
              { label: 'How Refills Work', target: 'pdp-how-it-works' },
              { label: 'Reviews', target: 'pdp-reviews' },
              { label: 'FAQs', target: 'pdp-faq' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollToSection(item.target)}
                className="hover:text-[#D95D00] transition-colors whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Above-the-Fold Hiya-Style Contiguous Split Purchase Module */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Sticky Gallery & Value Highlights */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 self-start space-y-4">
            <div
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || gallery.length <= 1) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(dx) > 40) {
                  setActiveImageIdx((prev) =>
                    dx < 0 ? (prev + 1) % gallery.length : (prev - 1 + gallery.length) % gallery.length
                  );
                }
              }}
              className={`relative aspect-square rounded-[28px] overflow-hidden flex items-center justify-center touch-pan-y select-none ${
                imgTreatment === 'orange-graphic'
                  ? 'bg-gradient-to-br from-[#EF7A1E] to-[#C84307]'
                  : imgTreatment === 'orange-cutout'
                  ? 'bg-gradient-to-br from-[#FDE8D1] via-[#FAD6B0] to-[#F6C592]'
                  : 'bg-[#F7F6F4]'
              }`}
            >
              {/* Top-left kit badge */}
              {product.badges && product.badges.length > 0 && (
                <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5">
                  {product.badges.map((badge) => (
                    <span
                      key={badge.text}
                      className={`px-3 py-1 rounded-full text-xs font-semibold text-white shadow-xs ${
                        badge.tone === 'sale'
                          ? 'bg-[#D93829]'
                          : badge.tone === 'fast'
                          ? 'bg-[#7C6FF6]'
                          : 'bg-[#1F8A5B]'
                      }`}
                    >
                      {badge.text}
                    </span>
                  ))}
                </div>
              )}

              {hasGallery && activeSrc ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSrc}
                    initial={{ opacity: 0.4, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.22, ease: SLEEK_EASE }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <SafeImage
                      src={activeSrc}
                      alt={`${product.title} view ${activeImageIdx + 1}`}
                      className={
                        imgTreatment === 'orange-graphic'
                          ? 'w-full h-full object-contain'
                          : imgTreatment === 'orange-cutout'
                          ? 'w-full h-full object-contain p-8 md:p-10'
                          : 'w-full h-full object-contain mix-blend-multiply p-6 md:p-10'
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="w-64 h-72">
                  <ProductVisual
                    type={product.visualType}
                    tintHex={product.swatches[0].hex}
                    image={product.image}
                  />
                </div>
              )}

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                    }
                    aria-label="Previous product image"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#141414] shadow-md flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImageIdx((prev) => (prev + 1) % gallery.length)}
                    aria-label="Next product image"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#141414] shadow-md flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {gallery.map((thumbSrc, idx) => {
                  const thumbStyle = getImageTreatment(thumbSrc);
                  return (
                    <button
                      key={thumbSrc}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`Select image ${idx + 1}`}
                      className={`aspect-square rounded-2xl overflow-hidden transition-all ${
                        thumbStyle === 'orange-graphic'
                          ? 'bg-gradient-to-br from-[#EF7A1E] to-[#C84307]'
                          : thumbStyle === 'orange-cutout'
                          ? 'bg-gradient-to-br from-[#FDE8D1] via-[#FAD6B0] to-[#F6C592]'
                          : 'bg-[#F7F6F4]'
                      } ${
                        idx === activeImageIdx
                          ? 'ring-2 ring-[#141414] ring-offset-2'
                          : 'opacity-75 hover:opacity-100 ring-1 ring-black/10'
                      }`}
                    >
                      <SafeImage
                        src={thumbSrc}
                        alt={`${product.title} thumbnail ${idx + 1}`}
                        className={
                          thumbStyle === 'orange-graphic'
                            ? 'w-full h-full object-cover'
                            : thumbStyle === 'orange-cutout'
                            ? 'w-full h-full object-contain p-1.5'
                            : 'w-full h-full object-contain mix-blend-multiply p-1.5'
                        }
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Hiya-style 4 clean highlights below gallery */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              {[
                { title: 'No Bleaching', sub: 'Gentle brighteners' },
                { title: '100% Natural', sub: 'Turmeric & Kojic' },
                { title: 'Zero Mess', sub: 'Twist-up capsule' },
                { title: '3s Refills', sub: 'Keep tube forever' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E56A00]/15 px-3 py-2.5 text-center"
                >
                  <p className="text-xs font-semibold text-[#141414]">{item.title}</p>
                  <p className="text-[11px] text-[#6E6A66] mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Hiya-Style Kit & Refill Configurator + Purchase Module */}
          <div ref={buyBoxRef} className="lg:col-span-6 space-y-5">
            {/* Rating Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('pdp-reviews')}
                className="inline-flex items-center gap-2 text-xs md:text-sm font-medium text-[#141414] hover:text-[#D95D00] transition-colors"
              >
                <span className="flex items-center gap-0.5 text-[#E56A00]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E56A00] text-[#E56A00]" />
                  ))}
                </span>
                <span className="font-semibold tabular-nums">{summary.score.toFixed(1)}</span>
                <span className="text-[#6E6A66] underline underline-offset-2">
                  ({summary.count} reviews · 358 total across kits)
                </span>
              </button>
              <span className="text-xs font-medium text-[#6E6A66]">{product.size}</span>
            </div>

            {/* Product Title & Price Display */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D95D00]">
                {product.category}
              </p>
              <h1 className="text-3xl md:text-[42px] leading-[1.12] font-medium tracking-tight text-[#141414] mt-1">
                {product.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-baseline gap-3 tabular-nums">
                <span className="text-2xl md:text-3xl font-semibold text-[#141414]">
                  {formatPrice(product.price, currency)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-lg text-[#A09C98] line-through">
                    {formatPrice(product.compareAtPrice, currency)}
                  </span>
                )}
                {product.compareAtPrice && (
                  <span className="rounded-full bg-[#D93829]/10 text-[#D93829] px-2.5 py-0.5 text-xs font-semibold">
                    Save {Math.round((1 - product.price / product.compareAtPrice) * 100)}%
                  </span>
                )}
                {product.pricePerDay && (
                  <span className="text-sm font-medium text-[#6E6A66]">
                    ({product.pricePerDay})
                  </span>
                )}
              </div>

              <p
                className={`mt-1.5 text-xs md:text-sm font-medium ${
                  unlocksFreeShipping ? 'text-[#1F8A5B]' : 'text-[#4A4642]'
                }`}
              >
                {product.shippingNote}
                {product.id === 'glow-duo-60-day' && ' · Includes Free Exfoliating Pad ($11 value)'}
              </p>

              <p className="mt-3 text-[15px] md:text-base text-[#4A4642] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* 91% Felt the Benefits Animated Orange Progress Bar */}
            <FeltBenefitsBar />

            {/* Quick Mode Switcher: Starter Kits vs. Refills Only */}
            <div className="pt-1">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]">
                  1. {isRefillMode ? 'Choose Your Refill Option' : 'Choose Your Kit'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectProduct(isRefillMode ? kitOptions[1] : refillOptions[0])
                  }
                  className="text-xs font-semibold text-[#D95D00] hover:underline"
                >
                  {isRefillMode ? 'Need a Starter Tube?' : 'Already have a tube? Shop Refills →'}
                </button>
              </div>

              {/* Hiya-style Selector Cards */}
              <div className="space-y-2.5">
                {activeGroupOptions.map((option) => {
                  const isSelected = option.id === product.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onSelectProduct(option)}
                      className={`w-full text-left rounded-2xl p-3.5 md:p-4 border transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#141414] bg-[#FAF6F0] ring-1 ring-[#141414]'
                          : 'border-black/12 bg-white hover:border-[#D95D00]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'border-[#141414] bg-[#141414] text-white'
                              : 'border-black/30'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm md:text-[15px] font-semibold text-[#141414]">
                              {option.title}
                            </span>
                            {option.badges?.map((b) => (
                              <span
                                key={b.text}
                                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold text-white ${
                                  b.tone === 'sale'
                                    ? 'bg-[#D93829]'
                                    : b.tone === 'fast'
                                    ? 'bg-[#7C6FF6]'
                                    : 'bg-[#1F8A5B]'
                                }`}
                              >
                                {b.text}
                              </span>
                            ))}
                          </div>
                          <p className="text-xs text-[#6E6A66] mt-0.5 truncate">
                            {option.swatches[0].name} · {option.shippingNote}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0 tabular-nums">
                        <div className="flex items-baseline justify-end gap-1.5">
                          {option.compareAtPrice && (
                            <span className="text-xs text-[#A09C98] line-through">
                              {formatPrice(option.compareAtPrice, currency)}
                            </span>
                          )}
                          <span className="text-sm md:text-base font-semibold text-[#141414]">
                            {formatPrice(option.price, currency)}
                          </span>
                        </div>
                        {option.pricePerDay && (
                          <p className="text-[11px] font-medium text-[#D95D00]">
                            {option.pricePerDay}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Hiya-Style "Better Together" Add-On Cards */}
            <div className="pt-1">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#141414]">
                  2. Better Together
                </span>
                <span className="text-xs text-[#1F8A5B] font-medium">
                  Save on shipping &amp; stay stocked
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setBundleIncluded(false)}
                  className={`rounded-2xl p-3.5 border text-left transition-all ${
                    !bundleIncluded
                      ? 'border-[#141414] bg-[#FAF6F0] ring-1 ring-[#141414]'
                      : 'border-black/12 bg-white hover:border-black/30'
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6A66]">
                    Single Selection
                  </p>
                  <p className="text-sm font-semibold text-[#141414] mt-1 truncate">
                    {product.title}
                  </p>
                  <p className="text-sm font-semibold text-[#141414] mt-2 tabular-nums">
                    {formatPrice(product.price, currency)}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setBundleIncluded(true)}
                  className={`relative rounded-2xl p-3.5 border text-left transition-all ${
                    bundleIncluded
                      ? 'border-[#D95D00] bg-[#FFF5EA] ring-1 ring-[#D95D00]'
                      : 'border-black/12 bg-white hover:border-[#D95D00]/60'
                  }`}
                >
                  <span className="absolute -top-2.5 right-3 rounded-full bg-[#D95D00] text-white px-2.5 py-0.5 text-[10px] font-semibold">
                    Free Shipping
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D95D00]">
                    Better Together
                  </p>
                  <p className="text-sm font-semibold text-[#141414] mt-1">
                    + {companionProduct.title}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                    <span className="text-sm font-semibold text-[#141414]">
                      {formatPrice(product.price + companionProduct.price, currency)}
                    </span>
                    <span className="text-xs text-[#6E6A66]">
                      (+{formatPrice(companionProduct.price, currency)})
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Quantity & Primary CTA Row */}
            <div className="pt-1 flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-black/15 bg-white h-13 px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 rounded-full hover:bg-[#F5F1EC] flex items-center justify-center transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 rounded-full hover:bg-[#F5F1EC] flex items-center justify-center transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddOrder}
                className="flex-1 h-13 rounded-full bg-[#141414] hover:bg-[#D95D00] text-white font-semibold text-sm md:text-base transition-colors flex items-center justify-center gap-2 shadow-sm active:scale-[0.99]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <span className="tabular-nums">
                    Add to Bag &middot; {formatPrice(totalUnitPrice, currency)}
                  </span>
                )}
              </button>
            </div>

            {/* Hiya-Style Trust Line */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs font-medium text-[#4A4642] py-2 border-y border-black/[0.08]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#D95D00]" />
                {unlocksFreeShipping ? 'Free US Shipping Unlocked' : 'Free Shipping over $40'}
              </span>
              <span aria-hidden="true">|</span>
              <span>Ships in 1–2 Business Days</span>
              <span aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1F8A5B]" />
                30-Day Unopened Returns
              </span>
            </div>

            {/* Hiya-Style Right Column Expandable Accordions */}
            <div className="divide-y divide-black/[0.08] border-b border-black/[0.08]">
              {[
                {
                  id: 'benefits' as const,
                  title: 'Benefits & Key Actives',
                  body: `Formulated with ${product.keyIngredients.join(
                    ', '
                  )} to visibly brighten stubborn dark spots and even skin tone without harsh bleaching agents or sulfates.`,
                },
                {
                  id: 'use' as const,
                  title: 'How to Use & Fabric Note',
                  body: `${product.usage} Note: Turmeric can leave a faint yellow tint on light fabrics and sinks, so rinse well and keep a darker towel nearby.`,
                },
                {
                  id: 'shipping' as const,
                  title: 'Shipping & 30-Day Guarantee',
                  body: 'The 30-day starter ships for $3.99 and the Single Refill ships for $2.99. The 60-day Glow Duo, 90-day Full Glow Kit, and Duo Glow Refill - Dark Spot Remover all ship free—plus all orders over $40 ship free in the contiguous US. Unopened items can be returned within 30 days.',
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between text-left font-semibold text-sm text-[#141414]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6E6A66] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: SLEEK_EASE }}
                          className="overflow-hidden text-sm text-[#4A4642] leading-relaxed pt-2"
                        >
                          {acc.body}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Pairs Great With Card (Hiya style) */}
            <div className="rounded-2xl bg-[#F5F1EC] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 rounded-xl bg-white p-1.5 shrink-0">
                  <ProductVisual
                    type={companionProduct.visualType}
                    tintHex={companionProduct.swatches[0].hex}
                    image={companionProduct.image}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D95D00]">
                    Pairs Great With
                  </p>
                  <p className="text-sm font-semibold text-[#141414] truncate">
                    {companionProduct.title}
                  </p>
                  <p className="text-xs text-[#6E6A66] tabular-nums">
                    {formatPrice(companionProduct.price, currency)} &middot;{' '}
                    {companionProduct.shippingNote}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddToCart(companionProduct, companionProduct.swatches[0].name)
                }
                className="rounded-full bg-[#141414] hover:bg-[#D95D00] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                + Add
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Active Ingredients Breakdown (Hiya-Style 4-Card Grid) */}
      <section id="pdp-ingredients" className="bg-[#FAF6F0] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D95D00]">
              Clean Formulation
            </p>
            <h2 className="text-3xl md:text-[42px] font-medium tracking-tight text-[#141414] mt-1">
              Four targeted actives. Zero harsh bleaching.
            </h2>
            <p className="text-sm md:text-base text-[#4A4642] mt-2.5 leading-relaxed">
              Every 50 g Golden Ritual refill pairs botanical brighteners with calming oat comfort,
              designed specifically for melanin-rich and sensitive skin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PDP_INGREDIENT_DETAILS.map((ing, idx) => (
              <div
                key={ing.name}
                className="rounded-[24px] bg-white p-6 border border-black/[0.06] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAD6B0] text-[#431F09] text-xs font-semibold tabular-nums mb-4">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-[#141414]">{ing.name}</h3>
                  <p className="text-xs font-medium text-[#D95D00] mt-1">{ing.form}</p>
                  <p className="text-sm text-[#4A4642] mt-3 leading-relaxed">{ing.benefit}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-black/[0.06] text-xs text-[#6E6A66]">
                  Source: <span className="font-medium text-[#141414]">{ing.foundIn}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Side-by-Side Comparison Chart (Hiya Comparison Style) */}
      <section id="pdp-comparison" className="py-14 md:py-20 bg-white">
        <div className="max-w-[960px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D95D00]">
              Why Switch From Bars?
            </p>
            <h2 className="text-3xl md:text-[40px] font-medium tracking-tight text-[#141414] mt-1">
              Golden Ritual Stick vs. Traditional Bar Soap
            </h2>
          </div>

          <div className="rounded-[28px] overflow-hidden border border-black/10 bg-white shadow-xs">
            <div className="grid grid-cols-12 bg-[#FAF6F0] border-b border-black/10 text-xs md:text-sm font-semibold">
              <div className="col-span-6 p-4 md:p-5 text-[#141414]">What Matters Daily</div>
              <div className="col-span-3 p-4 md:p-5 text-center bg-[#FAD6B0]/65 text-[#431F09]">
                Golden Ritual
              </div>
              <div className="col-span-3 p-4 md:p-5 text-center text-[#6E6A66]">
                Ordinary Bar Soap
              </div>
            </div>

            <div className="divide-y divide-black/[0.07]">
              {PDP_COMPARISON_ROWS.map((row) => (
                <div key={row.feature} className="grid grid-cols-12 items-center text-sm">
                  <div className="col-span-6 p-4 md:px-5">
                    <p className="font-medium text-[#141414]">{row.feature}</p>
                    <p className="text-xs text-[#6E6A66] mt-0.5">{row.note}</p>
                  </div>
                  <div className="col-span-3 p-4 flex justify-center bg-[#FAF6F0]/45 h-full items-center">
                    <span className="w-7 h-7 rounded-full bg-[#1F8A5B] text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="col-span-3 p-4 flex justify-center">
                    <span className="w-7 h-7 rounded-full bg-black/8 text-[#6E6A66] flex items-center justify-center">
                      <X className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: How Refills Work (Hiya Refill Bottle + Pouch Visual Section) */}
      <section id="pdp-how-it-works" className="bg-[#F5F1EC] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-square rounded-[28px] overflow-hidden bg-gradient-to-br from-[#EF7A1E] to-[#C84307]">
              <SafeImage
                src="/assets/aistudio/IMG_8226_66ef72a8.jpeg"
                alt="How to Use & Refill your Golden Ritual capsule"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D95D00]">
                Refillable Ritual
              </p>
              <h2 className="text-3xl md:text-[40px] font-medium tracking-tight text-[#141414] mt-1">
                Keep Your Capsule. Snap Fresh Refills.
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Twist & Swipe on Clean Skin',
                  desc: 'Glide the solid Turmeric & Kojic Acid stick onto clean, damp or dry skin—without soggy mush left in your shower.',
                },
                {
                  step: '02',
                  title: 'Lather & Massage 30–60 Seconds',
                  desc: 'Work into rich golden foam, rinse thoroughly, allow skin to absorb, and follow with moisturizer + daytime sunscreen.',
                },
                {
                  step: '03',
                  title: 'Pop & Refill in 3 Seconds',
                  desc: 'Slide out your empty core and drop in a fresh 50 g refill pod ($14.99 single or $25.99 Duo Glow Refill - Dark Spot Remover with free shipping).',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white p-5 border border-black/[0.06] flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FAD6B0] text-[#431F09] text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#141414]">{item.title}</h3>
                    <p className="text-sm text-[#4A4642] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Verified Customer Reviews from shopgoldenritual.com */}
      <section id="pdp-reviews" className="py-14 md:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 text-[#E56A00] mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E56A00] text-[#E56A00]" />
                ))}
                <span className="text-sm font-semibold text-[#141414] ml-1 tabular-nums">
                  4.9 out of 5 &middot; 358 verified reviews
                </span>
              </div>
              <h2 className="text-3xl md:text-[40px] font-medium tracking-tight text-[#141414]">
                Notes from real Golden Ritual customers
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Kits (358)' },
                { id: 'starter-30-day', label: '30 Days Starter (123)' },
                { id: 'glow-duo-60-day', label: '60 Days Glow Duo (142)' },
                { id: 'full-kit-90-day', label: '90 Days Full Kit (93)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                    reviewFilter === tab.id
                      ? 'bg-[#141414] text-white'
                      : 'bg-[#F5F1EC] text-[#4A4642] hover:bg-[#EADFD2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-[24px] bg-[#FAF8F5] border border-black/[0.06] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-[#E56A00]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < review.rating ? 'fill-[#E56A00] text-[#E56A00]' : 'text-black/15'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-[#1F8A5B] inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Verified Buyer
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#141414]">{review.title}</h3>
                  <p className="text-sm text-[#4A4642] mt-2 leading-relaxed">{review.body}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#6E6A66]">
                  <span className="font-semibold text-[#141414]">{review.name}</span>
                  <span>
                    {review.productName} &middot; {review.dateLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Product FAQs */}
      <section id="pdp-faq" className="bg-[#FAF6F0] py-14 md:py-20">
        <div className="max-w-[920px] mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-[38px] font-medium tracking-tight text-[#141414]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#4A4642] mt-2">
              Quick answers about using the Dark Spot remover Stick, refills, and US shipping.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-black/[0.07] divide-y divide-black/[0.08] px-6 md:px-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-semibold text-sm md:text-base text-[#141414]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#6E6A66] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: SLEEK_EASE }}
                        className="overflow-hidden text-sm text-[#4A4642] leading-relaxed pt-2.5 pr-6"
                      >
                        {faq.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Buy Bar (Hiya Pattern) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.22, ease: SLEEK_EASE }}
            className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-black/10 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]"
          >
            <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:block w-11 h-11 rounded-xl bg-[#F7F6F4] p-1 shrink-0">
                  <ProductVisual
                    type={product.visualType}
                    tintHex={product.swatches[0].hex}
                    image={product.image}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#141414] truncate">
                    {product.title}
                    {bundleIncluded ? ` + ${companionProduct.title}` : ''}
                  </p>
                  <p className="text-xs text-[#6E6A66] truncate">
                    {unlocksFreeShipping ? 'Free US Shipping' : product.shippingNote}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddOrder}
                className="rounded-full bg-[#141414] hover:bg-[#D95D00] text-white px-6 py-3 text-xs md:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                {addedFeedback
                  ? 'Added to Bag!'
                  : `Add to Bag · ${formatPrice(totalUnitPrice, currency)}`}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
