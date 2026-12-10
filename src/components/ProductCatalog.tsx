import React, { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CurrencyCode,
  PRODUCTS,
  Product,
  formatPrice,
} from '../data/storeData';
import { ProductVisual, SafeImage } from './ProductVisual';
import { SLEEK_EASE } from './MotionPrimitives';

interface ProductCatalogProps {
  currency: CurrencyCode;
  activeCollectionFilter: string | null;
  onClearCollectionFilter: () => void;
  onAddToCart: (product: Product, swatchName: string) => void;
  onQuickView: (product: Product) => void;
}

type CatalogViewFilter = 'all' | 'kits' | 'refills';

const FILTER_TABS: Array<{ id: CatalogViewFilter; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'kits', label: 'Starter & Glow Kits' },
  { id: 'refills', label: 'Refills' },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  currency,
  activeCollectionFilter,
  onClearCollectionFilter,
  onAddToCart,
  onQuickView,
}) => {
  const [activeFilter, setActiveFilter] = useState<CatalogViewFilter>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [galleryIndices, setGalleryIndices] = useState<Record<string, number>>({});
  const cardTouchStartX = useRef<Record<string, number>>({});

  const effectiveFilter = activeCollectionFilter ?? activeFilter;
  const visibleProducts = PRODUCTS.filter((product) => {
    if (effectiveFilter === 'all') return true;
    return product.collection === effectiveFilter;
  });

  const filterKey = activeCollectionFilter ? `col-${activeCollectionFilter}` : activeFilter;

  const handleQuickAdd = (e: React.MouseEvent, product: Product, swatchName: string) => {
    e.stopPropagation();
    onAddToCart(product, swatchName);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const stepCardImage = (productId: string, total: number, delta: number) => {
    setGalleryIndices((prev) => {
      const current = prev[productId] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [productId]: next };
    });
  };

  return (
    <section id="catalog" className="max-w-[1360px] mx-auto px-4 md:px-8 pt-10 md:pt-16 pb-12">
      {/* Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-7 md:mb-10">
        <div
          className="flex items-center gap-6 md:gap-10 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Featured collections"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = !activeCollectionFilter && activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onClearCollectionFilter();
                  setActiveFilter(tab.id);
                }}
                className={`relative pb-1.5 text-2xl md:text-[32px] font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded ${
                  isSelected
                    ? 'text-[#141414]'
                    : 'text-[#A09C98] hover:text-[#57534E]'
                }`}
              >
                {tab.label}
                {isSelected && (
                  <motion.span
                    layoutId="active-catalog-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#141414] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {activeCollectionFilter && (
          <button
            type="button"
            onClick={onClearCollectionFilter}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#141414] bg-[#F5F1EC] hover:bg-[#EAE3DA] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <span className="capitalize">Showing: {activeCollectionFilter}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* All Products Grid — 5 columns on desktop so every product displays side-by-side on the same page */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filterKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: SLEEK_EASE }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5"
        >
          {visibleProducts.map((product, idx) => {
            const activeSwatch = product.swatches[0];
            const isHovered = hoveredCard === product.id;
            const isAdded = justAddedId === product.id;
            const gallery = product.gallery;
            const hasGallery = Boolean(gallery && gallery.length > 1);
            const activeImgIdx = hasGallery ? (galleryIndices[product.id] ?? 0) : 0;
            const currentSrc = gallery?.[activeImgIdx];
            const isOrangeGraphic = Boolean(
              currentSrc && (currentSrc.includes('IMG_8226') || currentSrc.includes('3B0DCB03'))
            );

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: SLEEK_EASE,
                }}
                onMouseEnter={() => setHoveredCard(product.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group flex flex-col"
              >
                {/* Card Image Box */}
                <div
                  onClick={() => onQuickView(product)}
                  onTouchStart={(e) => {
                    if (hasGallery) {
                      cardTouchStartX.current[product.id] = e.touches[0].clientX;
                    }
                  }}
                  onTouchEnd={(e) => {
                    if (!hasGallery || !gallery) return;
                    const startX = cardTouchStartX.current[product.id];
                    if (startX === undefined) return;
                    const dx = e.changedTouches[0].clientX - startX;
                    if (Math.abs(dx) > 35) {
                      e.stopPropagation();
                      stepCardImage(product.id, gallery.length, dx < 0 ? 1 : -1);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onQuickView(product);
                    }
                  }}
                  aria-label={`Quick view ${product.title}`}
                  className={`relative aspect-[4/4.4] rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                    isOrangeGraphic
                      ? 'bg-gradient-to-br from-[#EF7A1E] to-[#C84307]'
                      : 'bg-[#F7F6F4]'
                  }`}
                >
                  {/* Badges (Sale / Selling fast / New) */}
                  {product.badges && product.badges.length > 0 && (
                    <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">
                      {product.badges.map((badge) => {
                        const bgClass =
                          badge.tone === 'sale'
                            ? 'bg-[#D93829] text-white'
                            : badge.tone === 'fast'
                            ? 'bg-[#7C6FF6] text-white'
                            : 'bg-[#1F8A5B] text-white';
                        return (
                          <span
                            key={badge.text}
                            className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-tight ${bgClass}`}
                          >
                            {badge.text}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {hasGallery && currentSrc ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <SafeImage
                        src={currentSrc}
                        alt={`${product.title} view ${activeImgIdx + 1}`}
                        className={
                          isOrangeGraphic
                            ? 'w-full h-full object-contain'
                            : 'w-full h-full object-contain mix-blend-multiply p-4 transition-transform duration-300 group-hover:scale-[1.03]'
                        }
                      />
                    </div>
                  ) : (
                    <ProductVisual
                      type={product.visualType}
                      tintHex={activeSwatch.hex}
                      image={product.image}
                      isHovered={isHovered}
                      className="w-full h-full p-4"
                    />
                  )}

                  {/* Multi-image Card Gallery Arrows & Dots */}
                  {hasGallery && gallery && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepCardImage(product.id, gallery.length, -1);
                        }}
                        aria-label={`Previous image of ${product.title}`}
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/85 hover:bg-white text-[#141414] shadow-sm flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepCardImage(product.id, gallery.length, 1);
                        }}
                        aria-label={`Next image of ${product.title}`}
                        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/85 hover:bg-white text-[#141414] shadow-sm flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-3.5 left-3 z-10 flex items-center gap-1.5 bg-black/25 backdrop-blur-xs px-2 py-1 rounded-full">
                        {gallery.map((imgSrc, dotIdx) => (
                          <button
                            key={imgSrc}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setGalleryIndices((prev) => ({ ...prev, [product.id]: dotIdx }));
                            }}
                            aria-label={`View image ${dotIdx + 1} of ${product.title}`}
                            className={`h-1.5 rounded-full transition-all ${
                              dotIdx === activeImgIdx
                                ? 'w-4 bg-white'
                                : 'w-1.5 bg-white/55 hover:bg-white/85'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Quick Add Floating Bag Button */}
                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(e, product, activeSwatch.name)}
                    aria-label={`Quick add ${product.title} (${activeSwatch.name}) to bag`}
                    className={`absolute bottom-3 right-3 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center shadow-sm border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                      isAdded
                        ? 'bg-[#1F8A5B] text-white border-[#1F8A5B] scale-105'
                        : 'bg-white text-[#141414] border-black/[0.06] hover:bg-[#141414] hover:text-white'
                    }`}
                  >
                    {isAdded ? (
                      <Check className="w-4 h-4" strokeWidth={2.25} />
                    ) : (
                      <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                    )}
                  </button>
                </div>

                {/* Card Body */}
                <div className="pt-3 px-0.5 flex flex-col flex-1">
                  <span className="text-[12px] text-[#6E6A66] font-normal">
                    {product.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    title={product.title}
                    className="text-left text-[11px] sm:text-[12px] xl:text-[12.5px] leading-snug tracking-[-0.02em] font-medium text-[#141414] mt-0.5 whitespace-nowrap truncate hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded"
                  >
                    {product.title}
                  </button>

                  {/* Price */}
                  <div className="mt-1 flex items-center gap-2 text-sm md:text-[15px] tabular-nums">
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

                  {/* Swatch / Kit Info */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#6E6A66]">
                    {product.pricePerDay && (
                      <span className="font-medium text-[#141414]">{product.pricePerDay}</span>
                    )}
                    <span>&middot;</span>
                    <span className="truncate">{product.shippingNote}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Show All Reset Link when filtered */}
      {(activeCollectionFilter || activeFilter !== 'all') && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              onClearCollectionFilter();
              setActiveFilter('all');
            }}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#141414] hover:underline underline-offset-4"
          >
            <span>View All Products</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
