import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BUNDLE_ITEMS,
  COLLECTIONS,
  CurrencyCode,
  PRESS_QUOTES,
  PRODUCTS,
  Product,
  formatPrice,
} from '../data/storeData';
import { ProductVisual, SafeImage } from './ProductVisual';
import { HandDrawnOval, RevealOnScroll, SLEEK_EASE } from './MotionPrimitives';

interface EditorialSectionsProps {
  currency: CurrencyCode;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, swatchName: string) => void;
  onAddBundleToCart: (items: Array<{ product: Product; swatchName: string }>) => void;
  onSelectCollection: (collectionId: string) => void;
  onOpenQuiz: () => void;
}

export const EditorialSections: React.FC<EditorialSectionsProps> = ({
  currency,
  onQuickView,
  onAddToCart,
  onAddBundleToCart,
  onSelectCollection,
  onOpenQuiz,
}) => {
  const [activeHotspot, setActiveHotspot] = useState<number>(1);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [pressIdx, setPressIdx] = useState(0);
  const [saleStripPage, setSaleStripPage] = useState(0);

  const starterProduct = PRODUCTS.find((p) => p.id === 'starter-30-day') ?? PRODUCTS[0];
  const fullKitProduct = PRODUCTS.find((p) => p.id === 'full-kit-90-day') ?? PRODUCTS[0];
  const refillDuoProduct = PRODUCTS.find((p) => p.id === 'refill-duo-8-week') ?? PRODUCTS[0];

  const saleStripItems = PRODUCTS.filter((p) => p.compareAtPrice || p.price <= 30);
  const salePageItems = saleStripItems.slice(saleStripPage * 2, saleStripPage * 2 + 4);
  const totalSalePages = Math.max(1, Math.ceil(saleStripItems.length / 2) - 1);

  const handleBundleSubmit = () => {
    const itemsToAdd = BUNDLE_ITEMS.map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId) ?? PRODUCTS[0];
      return { product, swatchName: product.swatches[0].name };
    });
    onAddBundleToCart(itemsToAdd);
    setBundleAdded(true);
    window.setTimeout(() => setBundleAdded(false), 1600);
  };

  return (
    <>
      {/* Editorial Statement Banner with Handwritten Orange Oval */}
      <RevealOnScroll className="max-w-[1360px] mx-auto px-4 md:px-8 pt-10 pb-10 md:py-16 text-center">
        <h2 className="text-[28px] sm:text-[36px] md:text-[46px] leading-[1.22] font-medium tracking-[-0.02em] text-[#141414] max-w-3xl mx-auto">
          Turmeric, Kojic Acid &amp; Vitamin C that brighten dark spots without soggy bar soap,{' '}
          <span className="relative inline-block ml-2.5 px-8 sm:px-9 py-3 font-sans font-semibold italic text-[1.04em] leading-none text-[#D95D00] align-baseline">
            only better
            <HandDrawnOval />
          </span>
        </h2>
      </RevealOnScroll>

      {/* 01 / 02 / 03 The Golden Ritual Difference Pillars */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 space-y-14 md:space-y-20 pb-16">
        {/* 01. Built for Melanin-Rich Skin */}
        <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-sm text-[#6E6A66] font-medium tabular-nums">01.</span>
              <h3 className="text-2xl md:text-[28px] font-medium tracking-tight text-[#141414]">
                Built for Melanin-Rich Skin
              </h3>
            </div>
            <div className="relative rounded-[24px] overflow-hidden aspect-[4/4.3] md:aspect-[4/3.6] bg-[#EFE3DB] group">
              <SafeImage
                src="/src/assets/images/hero_turmeric_freckles_open_1796440767538.jpg"
                alt="Model applying uncapped Golden Ritual Turmeric Dark Spot Stick"
                className="w-full h-full object-cover object-[72%_center] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.14, ease: SLEEK_EASE }}
                onClick={() => onQuickView(fullKitProduct)}
                className="absolute bottom-4 left-4 right-4 sm:right-auto sm:min-w-[300px] bg-white/95 backdrop-blur-md rounded-2xl p-2 pr-3 flex items-center justify-between gap-3 shadow-md hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#F7F6F4] p-1 shrink-0">
                    <ProductVisual
                      type={fullKitProduct.visualType}
                      tintHex={fullKitProduct.swatches[0].hex}
                      image={fullKitProduct.image}
                    />
                  </div>
                  <span className="text-sm font-medium text-[#141414] truncate">
                    {fullKitProduct.title}
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#F5F1EC] flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#141414]" />
                </span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8 max-w-lg">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6E6A66]">
              The Golden Ritual Difference
            </p>
            <h4 className="text-3xl md:text-[40px] font-medium tracking-tight text-[#141414] mt-2">
              No Bleaching. 100% Natural.
            </h4>
            <p className="text-[15px] md:text-base text-[#4A4642] leading-relaxed mt-3">
              Formulated with Turmeric, Kojic Acid, Vitamin C, and Colloidal Oat to help visibly
              brighten the look of dark spots and uneven skin tone without harsh bleaching agents.
            </p>
            <button
              type="button"
              onClick={() => onQuickView(fullKitProduct)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              Shop 90 Days Kit
            </button>
          </div>
        </RevealOnScroll>

        {/* 02. Zero Shower Mess */}
        <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 lg:order-2">
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-sm text-[#6E6A66] font-medium tabular-nums">02.</span>
              <h3 className="text-2xl md:text-[28px] font-medium tracking-tight text-[#141414]">
                Zero Shower Mess
              </h3>
            </div>
            <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] bg-[#F5F1EC] group">
              <SafeImage
                src="/assets/aistudio/C99AF82D-9EAE-4311-A797-DD0CAA0EAC14_80059055.jpg"
                alt="No more soggy soap — Golden Ritual Dark Spot Remover stick vs soggy turmeric bar soap"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.14, ease: SLEEK_EASE }}
              onClick={() => onQuickView(starterProduct)}
              className="mt-3.5 w-full sm:w-auto sm:min-w-[320px] bg-white border border-black/[0.08] rounded-2xl p-2 pr-3 flex items-center justify-between gap-3 shadow-sm hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-[#F7F6F4] p-1 shrink-0">
                  <ProductVisual
                    type={starterProduct.visualType}
                    tintHex={starterProduct.swatches[0].hex}
                    image={starterProduct.image}
                  />
                </div>
                <span className="text-sm font-medium text-[#141414] truncate">
                  {starterProduct.title}
                </span>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#F5F1EC] flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 text-[#141414]" />
              </span>
            </motion.button>
          </div>

          <div className="lg:col-span-6 lg:order-1 lg:pr-8 max-w-lg">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6E6A66]">
              Twist-Up Capsule
            </p>
            <h4 className="text-3xl md:text-[40px] font-medium tracking-tight text-[#141414] mt-2">
              Rich Foam, No Soggy Bars
            </h4>
            <p className="text-[15px] md:text-base text-[#4A4642] leading-relaxed mt-3">
              The twist-up solid formula glides onto damp skin, whips into soothing golden foam,
              and snaps shut cleanly—no soggy orange mush and easy to pack anywhere.
            </p>
            <button
              type="button"
              onClick={() => onQuickView(starterProduct)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              Shop 30 Days Starter
            </button>
          </div>
        </RevealOnScroll>

        {/* 03. Refillable by Design */}
        <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-sm text-[#6E6A66] font-medium tabular-nums">03.</span>
              <h3 className="text-2xl md:text-[28px] font-medium tracking-tight text-[#141414]">
                Refillable by Design
              </h3>
            </div>
            <div className="relative rounded-[24px] overflow-hidden aspect-[4/4.3] md:aspect-[4/3.6] bg-gradient-to-br from-[#FDE8D1] via-[#FAD6B0] to-[#F6C592] group">
              <div className="w-full h-full flex items-center justify-center p-6 pb-22 md:p-8 md:pb-24">
                <SafeImage
                  src="/assets/aistudio/5393C5A2-5F26-4C0B-943A-920BE21E8035_874311ce.png"
                  alt="Uncapped refillable Golden Ritual Turmeric Dark Spot Remover stick"
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.14, ease: SLEEK_EASE }}
                onClick={() => onQuickView(refillDuoProduct)}
                className="absolute bottom-4 left-4 right-4 sm:right-auto sm:min-w-[300px] bg-white/95 backdrop-blur-md rounded-2xl p-2 pr-3 flex items-center justify-between gap-3 shadow-md hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#F7F6F4] p-1 shrink-0">
                    <ProductVisual
                      type={refillDuoProduct.visualType}
                      tintHex={refillDuoProduct.swatches[0].hex}
                    />
                  </div>
                  <span className="text-sm font-medium text-[#141414] truncate">
                    {refillDuoProduct.title}
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#F5F1EC] flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#141414]" />
                </span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8 max-w-lg">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6E6A66]">
              Refill Your Ritual
            </p>
            <h4 className="text-3xl md:text-[40px] font-medium tracking-tight text-[#141414] mt-2">
              Keep Your Tube Forever
            </h4>
            <p className="text-[15px] md:text-base text-[#4A4642] leading-relaxed mt-3">
              Keep your reusable terracotta capsule forever and snap in fresh 50 g refills in 3
              seconds. The Duo Glow Refill - Dark Spot Remover is {formatPrice(25.99, currency)} with
              free shipping.
            </p>
            <button
              type="button"
              onClick={() => onQuickView(refillDuoProduct)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              Shop Duo Glow Refill
            </button>
          </div>
        </RevealOnScroll>
      </section>

      {/* Collection Carousel ("THE GOLDEN RITUAL") */}
      <section id="collections" className="bg-[#F5F1EC] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <RevealOnScroll className="text-center max-w-xl mx-auto mb-10 md:mb-12">
            <p className="text-xs font-medium tracking-wide text-[#4A4642]">THE GOLDEN RITUAL</p>
            <h2 className="text-[30px] md:text-[42px] font-medium tracking-tight text-[#141414] mt-2">
              Simple by design
            </h2>
            <p className="text-sm md:text-[15px] text-[#4A4642] mt-2.5 leading-relaxed">
              Choose the 30 Days Starter, 60 Days Glow Duo, 90 Days Full Glow Kit, or Duo Glow Refill
              built for your daily routine.
            </p>
          </RevealOnScroll>

          <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {COLLECTIONS.map((col, idx) => {
              const targetProduct = PRODUCTS.find((p) => p.id === col.id);
              return (
                <motion.div
                  key={col.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: SLEEK_EASE }}
                  onClick={() =>
                    targetProduct
                      ? onQuickView(targetProduct)
                      : onSelectCollection(col.collectionFilter)
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (targetProduct) onQuickView(targetProduct);
                      else onSelectCollection(col.collectionFilter);
                    }
                  }}
                  className="group min-w-[74%] sm:min-w-[46%] md:min-w-0 snap-start rounded-[20px] bg-white overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                >
                  <div
                    className={`aspect-square overflow-hidden ${
                      col.id === 'starter-30-day' ? 'bg-white' : 'bg-[#EFE3DB]'
                    }`}
                  >
                    <SafeImage
                      src={col.image}
                      alt={col.alt}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                        col.id === 'starter-30-day' ? 'object-center' : 'object-[74%_center]'
                      }`}
                    />
                  </div>
                  <div className="p-4 md:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15px] md:text-base font-medium text-[#141414] truncate">
                        {col.title}
                      </h3>
                      <p className="text-xs text-[#6E6A66] mt-0.5">{col.count}</p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-[#F5F1EC] group-hover:bg-[#141414] group-hover:text-white text-[#141414] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Build a Set & Refill Builder ("Refill your ritual / Keep your routine going") */}
      <section id="bundle" className="max-w-[1360px] mx-auto px-4 md:px-8 py-14 md:py-20">
        <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Interactive Product Hotspot Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden aspect-square bg-[#FAF0E6] p-8 flex items-center justify-center">
              <SafeImage
                src="/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png"
                alt="Golden Ritual Dark Spot remover Stick reusable twist-up tube"
                className="w-4/5 h-4/5 object-contain mix-blend-multiply"
              />
              {BUNDLE_ITEMS.map((item) => {
                const isSelected = activeHotspot === item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveHotspot(item.step)}
                    aria-label={`Highlight bundle item ${item.step}`}
                    style={{ top: item.hotspot.top, left: item.hotspot.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full text-xs font-semibold flex items-center justify-center shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                      isSelected
                        ? 'bg-[#141414] text-white scale-110 ring-4 ring-white/75'
                        : 'bg-white text-[#141414] hover:scale-105'
                    }`}
                  >
                    {!isSelected && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.45, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-0 rounded-full border border-[#141414]/40 pointer-events-none"
                      />
                    )}
                    {item.step}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Kit & Refill Bundle Checklist */}
          <div className="lg:col-span-6">
            <div className="text-center lg:text-left">
              <p className="text-xs font-medium text-[#4A4642]">Refill your ritual</p>
              <h2 className="text-[28px] md:text-[38px] leading-[1.15] font-medium tracking-tight text-[#141414] mt-2">
                Keep your routine going with refills
              </h2>
            </div>

            <div className="mt-7 divide-y divide-black/[0.08] border-b border-black/[0.08]">
              {BUNDLE_ITEMS.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId) ?? PRODUCTS[0];
                const isHighlighted = activeHotspot === item.step;

                return (
                  <div
                    key={product.id}
                    onClick={() => setActiveHotspot(item.step)}
                    className={`py-4 px-2 flex items-center gap-4 transition-colors rounded-xl cursor-pointer ${
                      isHighlighted ? 'bg-[#FAF7F4]' : 'hover:bg-[#FAF7F4]/60'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full border text-xs font-medium flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                        isHighlighted
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'border-black/15 text-[#6E6A66]'
                      }`}
                    >
                      {item.step}
                    </span>

                    <div className="w-16 h-16 rounded-xl bg-[#F7F6F4] p-1.5 shrink-0">
                      <ProductVisual
                        type={product.visualType}
                        tintHex={product.swatches[0].hex}
                        image={product.image}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="text-base font-medium text-[#141414] hover:underline text-left truncate block"
                      >
                        {product.title}
                      </button>

                      <div className="mt-0.5 flex items-center gap-2 text-sm tabular-nums">
                        {product.compareAtPrice && (
                          <span className="text-[#A09C98] line-through">
                            {formatPrice(product.compareAtPrice, currency)}
                          </span>
                        )}
                        <span
                          className={`font-medium ${
                            product.compareAtPrice ? 'text-[#D93829]' : 'text-[#141414]'
                          }`}
                        >
                          {formatPrice(product.price, currency)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#6E6A66] truncate">
                        {product.size} &middot; {product.shippingNote}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={handleBundleSubmit}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-8 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >
                {bundleAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Ritual Set Added</span>
                  </>
                ) : (
                  <span>Add Complete Set to Cart</span>
                )}
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Verified Customer Reviews Carousel ("See Why Thousands Love Golden Ritual") */}
      <RevealOnScroll className="max-w-[920px] mx-auto px-4 md:px-8 py-12 md:py-16 text-center">
        <p className="text-xs font-medium text-[#4A4642]">
          Notes from the ritual &middot; Verified Buyers
        </p>

        <div className="min-h-[160px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={pressIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: SLEEK_EASE }}
            >
              <blockquote className="mt-6 text-[22px] sm:text-[26px] md:text-[32px] leading-[1.3] font-medium tracking-[-0.015em] text-[#141414]">
                {PRESS_QUOTES[pressIdx].quote}
              </blockquote>

              <p className="mt-7 text-sm md:text-base font-semibold tracking-wider text-[#6E6A66]">
                {PRESS_QUOTES[pressIdx].publication}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              setPressIdx((prev) => (prev - 1 + PRESS_QUOTES.length) % PRESS_QUOTES.length)
            }
            aria-label="Previous customer quote"
            className="w-11 h-11 rounded-full border border-black/15 flex items-center justify-center hover:bg-[#F5F1EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPressIdx((prev) => (prev + 1) % PRESS_QUOTES.length)}
            aria-label="Next customer quote"
            className="w-11 h-11 rounded-full border border-black/15 flex items-center justify-center hover:bg-[#F5F1EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </RevealOnScroll>

      {/* Four-Step Ritual Kit Finder + Trust Strip */}
      <section id="quiz-banner" className="max-w-[1360px] mx-auto px-4 md:px-8 pt-4 pb-12">
        <RevealOnScroll className="rounded-[28px] bg-[#EFE0D4] px-6 py-10 md:px-14 md:py-16 text-center">
          <p className="text-xs font-medium text-[#4A4642]">Find Your Fit</p>
          <h2 className="text-[30px] md:text-[44px] leading-[1.12] font-medium tracking-tight text-[#141414] mt-2.5 max-w-md mx-auto">
            Which Golden Ritual fits you best?
          </h2>
          <p className="text-sm md:text-[15px] text-[#4A4642] max-w-md mx-auto mt-3 leading-relaxed">
            Answer four quick questions about your dark spot goals, sensitivity, and routine time to
            match your ideal kit.
          </p>
          <button
            type="button"
            onClick={onOpenQuiz}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-8 py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
          >
            Find Your Ritual
          </button>

          <div className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-5 max-w-3xl mx-auto">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white/60">
              <SafeImage
                src="/src/assets/images/hero_turmeric_apply_1796440333221.jpg"
                alt="Applying Golden Ritual Dark Spot Stick"
                className="w-full h-full object-cover object-[72%_center]"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#FAF0E6] p-3 flex items-center justify-center">
              <SafeImage
                src="/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png"
                alt="Golden Ritual Turmeric Dark Spot Remover stick"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-white/60">
              <SafeImage
                src="/src/assets/images/hero_turmeric_wink_1796440336053.jpg"
                alt="Radiant glowing skin with Golden Ritual"
                className="w-full h-full object-cover object-[72%_center]"
              />
            </div>
          </div>
        </RevealOnScroll>

        {/* Trust Pills Strip matching shopgoldenritual.com badges */}
        <div className="mt-7 flex items-center justify-start md:justify-center gap-3 overflow-x-auto no-scrollbar pb-2">
          {[
            'No Bleaching',
            '100% Natural',
            'Sulfate Free',
            'For Melanin-Rich Skin',
          ].map((item) => (
            <div
              key={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs md:text-sm font-medium text-[#141414] whitespace-nowrap shrink-0"
            >
              <span className="w-5 h-5 rounded-full bg-[#F5F1EC] flex items-center justify-center">
                <Check className="w-3 h-3 text-[#141414]" strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Confidence Callout */}
        <RevealOnScroll className="text-center max-w-xl mx-auto mt-10 mb-12">
          <h3 className="text-[26px] md:text-[34px] leading-[1.2] font-medium tracking-tight text-[#141414]">
            Simple skincare rituals made for melanin-rich skin, without soggy bars.
          </h3>
          <button
            type="button"
            onClick={() => onSelectCollection('kits')}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#141414] hover:underline underline-offset-4"
          >
            <span>Shop All Kits</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </RevealOnScroll>

        {/* Founder Story Banner ("Why I Built Golden Ritual" — Our Story • Dallas, Texas) */}
        <RevealOnScroll
          id="our-story"
          className="rounded-[28px] overflow-hidden bg-gradient-to-br from-[#6B2D0B] via-[#B44D12] to-[#E57A25] text-white grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          <div className="lg:col-span-7 p-8 md:p-14 text-center lg:text-left">
            <span className="inline-flex items-center rounded-full border border-white/50 px-4 py-1.5 text-xs font-medium text-white">
              Our Story &bull; Dallas, Texas
            </span>
            <h3 className="text-[32px] md:text-[44px] leading-[1.08] font-medium tracking-tight mt-5">
              Why I Built Golden Ritual
            </h3>
            <p className="text-sm md:text-base text-white/90 mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0">
              I struggled with stubborn dark spots myself for years&mdash;and while traditional
              turmeric soap helped my skin, every bar turned into soggy orange mush that stained my
              shower. I founded Golden Ritual to put Turmeric, Kojic Acid, and Vitamin C into a
              clean, mess-free, refillable twist-up capsule you keep forever.
            </p>
            <p className="text-xs md:text-sm font-medium text-white/75 mt-3">
              Allan R. &mdash; Founder, Golden Ritual &bull; Dallas, TX
            </p>
            <button
              type="button"
              onClick={() => onQuickView(fullKitProduct)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-8 py-3.5 text-sm font-semibold hover:bg-[#F5F1EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Shop 90 Days Full Glow Kit
            </button>
          </div>

          <div className="lg:col-span-5 h-72 sm:h-80 lg:h-[440px]">
            <SafeImage
              src="/src/assets/images/hero_turmeric_freckles_open_1796440767538.jpg"
              alt="Golden Ritual Dark Spot Stick founder story showcase"
              className="w-full h-full object-cover object-[72%_center]"
            />
          </div>
        </RevealOnScroll>

        {/* Mini Paginated Strip ("Starters & Refills") */}
        <div className="mt-10 pt-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg md:text-xl font-medium text-[#141414]">Starters &amp; Refills</h3>
            <div className="flex items-center gap-2 text-xs text-[#6E6A66] tabular-nums">
              <button
                type="button"
                aria-label="Previous deals"
                onClick={() => setSaleStripPage((p) => Math.max(0, p - 1))}
                disabled={saleStripPage === 0}
                className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center hover:bg-[#F5F1EC] disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4 text-[#141414]" />
              </button>
              <span>
                {saleStripPage + 1} / {totalSalePages + 1}
              </span>
              <button
                type="button"
                aria-label="Next deals"
                onClick={() => setSaleStripPage((p) => Math.min(totalSalePages, p + 1))}
                disabled={saleStripPage >= totalSalePages}
                className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center hover:bg-[#F5F1EC] disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4 text-[#141414]" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={saleStripPage}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.25, ease: SLEEK_EASE }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-5"
            >
              {salePageItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onQuickView(item)}
                  className="rounded-2xl bg-[#F7F6F4] p-3 flex flex-col justify-between cursor-pointer hover:bg-[#F1EEEA] transition-colors"
                >
                  <div className="relative aspect-[4/3.5] flex items-center justify-center">
                    <ProductVisual
                      type={item.visualType}
                      tintHex={item.swatches[0].hex}
                      image={item.image}
                      className="w-full h-full"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item, item.swatches[0].name);
                      }}
                      aria-label={`Quick add ${item.title}`}
                      className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-white shadow-xs flex items-center justify-center hover:bg-[#141414] hover:text-white transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="mt-2">
                    <p className="text-[11px] text-[#6E6A66]">{item.category}</p>
                    <p className="text-sm font-medium text-[#141414] truncate">{item.title}</p>
                    <div className="flex items-center gap-2 text-xs tabular-nums mt-0.5">
                      {item.compareAtPrice && (
                        <span className="text-[#A09C98] line-through">
                          {formatPrice(item.compareAtPrice, currency)}
                        </span>
                      )}
                      <span
                        className={`font-semibold ${
                          item.compareAtPrice ? 'text-[#D93829]' : 'text-[#141414]'
                        }`}
                      >
                        {formatPrice(item.price, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};
