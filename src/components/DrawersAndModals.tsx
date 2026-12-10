import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CURRENCIES,
  CurrencyCode,
  INGREDIENTS,
  PRODUCTS,
  Product,
  formatPrice,
} from '../data/storeData';
import { ProductVisual, SafeImage } from './ProductVisual';
import { SLEEK_EASE } from './MotionPrimitives';
import { BrandLogo } from './BrandLogo';

export interface CartItem {
  product: Product;
  swatchName: string;
  quantity: number;
}

/* ---------------- SLIDE-OUT CART DRAWER ---------------- */
interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQty: (productId: string, swatchName: string, delta: number) => void;
  onRemoveItem: (productId: string, swatchName: string) => void;
  onQuickAdd: (product: Product, swatchName: string) => void;
  onClearCart: () => void;
  appliedPromoCode?: string | null;
  onApplyPromoCode?: (code: string | null) => void;
  onOpenCouponModal?: () => void;
}

const FREE_SHIPPING_THRESHOLD_USD = 40;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQty,
  onRemoveItem,
  onQuickAdd,
  onClearCart,
  appliedPromoCode = null,
  onApplyPromoCode,
  onOpenCouponModal,
}) => {
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const isGr15Active = appliedPromoCode?.toUpperCase() === 'GR15';
  const discountUsd = isGr15Active ? Number((subtotalUsd * 0.15).toFixed(2)) : 0;
  const totalUsd = Math.max(0, subtotalUsd - discountUsd);
  const remainingUsd = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - totalUsd);
  const progressPct = Math.min(100, (totalUsd / FREE_SHIPPING_THRESHOLD_USD) * 100);

  const handleClose = () => {
    setOrderConfirmed(false);
    setPromoError(null);
    onClose();
  };

  const handleCheckout = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === 'GR15') {
      setPromoError(null);
      setPromoInput('');
      onApplyPromoCode?.('GR15');
    } else {
      setPromoError('Invalid promo code. Enter GR15 for 15% off.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: SLEEK_EASE }}
            aria-label="Shopping bag"
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-[#141414]">Your Order</h2>
                <span className="text-xs text-[#6E6A66] tabular-nums">
                  ({items.reduce((acc, i) => acc + i.quantity, 0)})
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="w-10 h-10 rounded-full hover:bg-[#F7F6F4] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar ($40 threshold matching shopgoldenritual.com) */}
            <div className="px-6 py-3.5 bg-[#F5F1EC] border-b border-black/[0.06]">
              <p
                className={`text-xs text-center ${
                  remainingUsd === 0 ? 'font-semibold text-[#15803D]' : 'font-medium text-[#141414]'
                }`}
              >
                {remainingUsd === 0
                  ? 'You unlocked free contiguous US shipping!'
                  : `Add ${formatPrice(remainingUsd, currency)} more for free US shipping (60/90-day kits & Duo Glow Refill ship free)`}
              </p>
              <div className="relative mt-2.5 h-2.5 w-full rounded-full bg-[#E6E0D6]">
                {/* Soft Green Glow Halo */}
                <motion.div
                  aria-hidden="true"
                  initial={{ width: '0%', opacity: 0 }}
                  animate={{
                    width: `${progressPct}%`,
                    opacity: progressPct > 0 ? 0.55 : 0,
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#4ADE80] via-[#16A34A] to-[#4ADE80] blur-[6px] pointer-events-none"
                />

                {/* Luminous Green Fill */}
                <motion.div
                  aria-hidden="true"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full rounded-full bg-gradient-to-r from-[#4ADE80] via-[#16A34A] to-[#BBF7D0]"
                >
                  {/* Glowing White-Green Orb at Leading Edge */}
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={
                      progressPct > 0
                        ? { opacity: 1, scale: [1, 1.12, 1] }
                        : { opacity: 0, scale: 0.6 }
                    }
                    transition={{
                      opacity: { duration: 0.35, delay: 0.15 },
                      scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, #FFFFFF 22%, rgba(187,247,208,0.95) 58%, rgba(22,163,74,0.45) 100%)',
                      boxShadow:
                        '0 0 12px rgba(22, 163, 74, 0.7), 0 0 4px rgba(255, 255, 255, 0.9)',
                    }}
                  />
                </motion.div>
              </div>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderConfirmed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-14 h-14 rounded-full bg-[#1F8A5B] text-white flex items-center justify-center mb-4">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#141414]">
                    Order #GR-4092 Confirmed
                  </h3>
                  <p className="text-sm text-[#4A4642] mt-2 max-w-xs leading-relaxed">
                    Orders ship within 1 to 2 business days. Your Golden Ritual confirmation details
                    are saved.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full bg-[#141414] text-white px-7 py-3 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="py-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#F5F1EC] flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#6E6A66]" />
                  </div>
                  {isGr15Active && (
                    <div className="mb-5 mx-auto max-w-xs rounded-full bg-[#E9F5EE] border border-[#1F8A5B]/25 px-4 py-2 text-xs font-medium text-[#1B5E3A]">
                      Code <strong className="font-mono">GR15</strong> (15% off) added to your cart
                    </div>
                  )}
                  <p className="text-base font-medium text-[#141414]">
                    Your cart is ready when you are
                  </p>
                  <p className="text-sm text-[#6E6A66] mt-1">
                    Start with a Dark Spot remover Stick kit or Duo Glow Refill - Dark Spot Remover.
                  </p>

                  <div className="mt-8 text-left space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6A66]">
                      Popular Rituals
                    </p>
                    {PRODUCTS.slice(0, 2).map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F7F6F4]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-xl bg-white p-1 shrink-0">
                            <ProductVisual
                              type={prod.visualType}
                              tintHex={prod.swatches[0].hex}
                              image={prod.image}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#141414] truncate">
                              {prod.title}
                            </p>
                            <p className="text-xs text-[#6E6A66] tabular-nums">
                              {formatPrice(prod.price, currency)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(prod, prod.swatches[0].name)}
                          className="rounded-full bg-[#141414] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#2E2C2A] transition-colors shrink-0"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-black/[0.07]">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const swatch =
                        item.product.swatches.find((s) => s.name === item.swatchName) ??
                        item.product.swatches[0];
                      return (
                        <motion.div
                          key={`${item.product.id}-${item.swatchName}`}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.22 }}
                          className="py-4 flex gap-4 items-center"
                        >
                          <div className="w-20 h-20 rounded-2xl bg-[#F7F6F4] p-1.5 shrink-0">
                            <ProductVisual
                              type={item.product.visualType}
                              tintHex={swatch.hex}
                              image={item.product.image}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-medium text-[#141414] truncate">
                                {item.product.title}
                              </h3>
                              <button
                                type="button"
                                aria-label={`Remove ${item.product.title}`}
                                onClick={() => onRemoveItem(item.product.id, item.swatchName)}
                                className="text-[#A09C98] hover:text-[#141414] p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-[#6E6A66] mt-0.5">{item.swatchName}</p>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-black/15">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  onClick={() =>
                                    onUpdateQty(item.product.id, item.swatchName, -1)
                                  }
                                  className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F6F4] rounded-l-full"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() =>
                                    onUpdateQty(item.product.id, item.swatchName, 1)
                                  }
                                  className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F6F4] rounded-r-full"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="text-sm font-semibold text-[#141414] tabular-nums">
                                {formatPrice(item.product.price * item.quantity, currency)}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {items.length > 0 && !orderConfirmed && (
              <div className="p-6 border-t border-black/[0.08] bg-white space-y-3.5">
                {/* Promo Code Input / Active GR15 Discount */}
                {isGr15Active ? (
                  <div className="flex items-center justify-between rounded-xl bg-[#FAF8F6] border border-[#431F09]/15 px-3.5 py-2 text-xs">
                    <span className="font-medium text-[#1B5E3A]">
                      Code <strong className="font-mono">GR15</strong> applied (15% off)
                    </span>
                    {onApplyPromoCode && (
                      <button
                        type="button"
                        onClick={() => onApplyPromoCode(null)}
                        className="text-[#6E6A66] hover:text-[#141414] underline underline-offset-2"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ) : (
                  <div>
                    <form onSubmit={handlePromoSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. GR15)"
                        aria-label="Promo code"
                        className="flex-1 min-w-0 rounded-full border border-black/15 px-3.5 py-2 text-xs text-[#141414] placeholder:text-[#9A948E] focus:outline-none focus:ring-2 focus:ring-[#141414]"
                      />
                      <button
                        type="submit"
                        className="rounded-full border border-[#141414] px-4 py-2 text-xs font-semibold text-[#141414] hover:bg-[#141414] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        Apply
                      </button>
                    </form>
                    {promoError && (
                      <p className="text-[11px] text-[#B42318] mt-1">{promoError}</p>
                    )}
                    {onOpenCouponModal && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCouponModal();
                        }}
                        className="mt-1.5 text-[11px] font-medium text-[#8C4510] hover:text-[#431F09] underline underline-offset-2"
                      >
                        Unlock 15% off code &rarr;
                      </button>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#4A4642]">Subtotal</span>
                    <span className="text-sm font-medium text-[#141414] tabular-nums">
                      {formatPrice(subtotalUsd, currency)}
                    </span>
                  </div>
                  {isGr15Active && (
                    <div className="flex items-center justify-between text-sm text-[#1B5E3A]">
                      <span>15% Off (GR15)</span>
                      <span className="font-semibold tabular-nums">
                        &minus;{formatPrice(discountUsd, currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-base pt-1 border-t border-black/[0.06]">
                    <span className="font-semibold text-[#141414]">Total</span>
                    <span className="text-lg font-semibold text-[#141414] tabular-nums">
                      {formatPrice(totalUsd, currency)}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#6E6A66]">
                  Standard delivery takes 3&ndash;7 business days in the contiguous US. Unopened
                  returns within 30 days.
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-full bg-[#141414] text-white py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors"
                >
                  Checkout &middot; {formatPrice(totalUsd, currency)}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- MOBILE NAVIGATION DRAWER ---------------- */
interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenQuiz: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  currency,
  onChangeCurrency,
  onNavigateSection,
  onOpenQuiz,
}) => {
  const links = [
    { label: 'Shop All', target: 'catalog' },
    { label: 'Kits & Starters', target: 'collections' },
    { label: 'Duo Glow Refill & Sets', target: 'bundle' },
    { label: 'Our Story', target: 'our-story' },
    { label: 'Customer Reviews', target: 'results' },
    { label: 'FAQs & Shipping', target: 'faq' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: SLEEK_EASE }}
            aria-label="Mobile menu"
            className="relative z-10 w-80 max-w-[85vw] bg-white h-full flex flex-col justify-between shadow-2xl"
          >
            <div className="bg-[#FAD6B0] px-5 py-2 flex items-center justify-between border-b border-[#431F09]/10">
              <BrandLogo variant="brown" size="md" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full text-[#431F09] hover:bg-black/10 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-between p-6">
              <nav className="space-y-1">
                {links.map((link) => (
                  <button
                    key={link.target}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateSection(link.target);
                    }}
                    className="w-full text-left py-3 px-2 text-lg font-medium text-[#141414] hover:bg-[#F7F6F4] rounded-xl transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuiz();
                  }}
                  className="w-full text-left py-3 px-2 text-lg font-medium text-[#141414] hover:bg-[#F7F6F4] rounded-xl transition-colors"
                >
                  Find Your Ritual Quiz
                </button>
              </nav>
            </div>

            <div className="px-6 pb-6 pt-5 border-t border-black/[0.08]">
              <label className="text-xs font-medium text-[#6E6A66] block mb-2">Currency</label>
              <select
                value={currency}
                onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
                className="w-full rounded-xl border border-black/15 px-3 py-2.5 text-sm font-medium text-[#141414]"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {CURRENCIES[code].label}
                  </option>
                ))}
              </select>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- SEARCH MODAL ---------------- */
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, swatchName: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  currency,
  onQuickView,
  onAddToCart,
}) => {
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const results = q
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.keyIngredients.some((ing) => ing.toLowerCase().includes(q))
      )
    : PRODUCTS.slice(0, 6);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SLEEK_EASE }}
            className="relative z-10 w-full max-w-2xl bg-white rounded-[24px] shadow-2xl overflow-hidden"
          >
            <div className="p-4 sm:p-5 border-b border-black/[0.08] flex items-center gap-3">
              <Search className="w-5 h-5 text-[#6E6A66] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dark spot stick, starter kit, refills, turmeric..."
                className="flex-1 text-base text-[#141414] placeholder:text-[#A09C98] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full hover:bg-[#F7F6F4] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5 space-y-2.5">
              {results.length === 0 ? (
                <p className="text-sm text-[#6E6A66] text-center py-8">
                  No results for &ldquo;{query}&rdquo;. Try &ldquo;starter&rdquo;,
                  &ldquo;refill&rdquo;, or &ldquo;turmeric&rdquo;.
                </p>
              ) : (
                results.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-[#F7F6F4] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onQuickView(prod);
                      }}
                      className="flex items-center gap-3.5 min-w-0 flex-1 text-left"
                    >
                      <div className="w-14 h-14 rounded-xl bg-[#F5F1EC] p-1 shrink-0">
                        <ProductVisual
                          type={prod.visualType}
                          tintHex={prod.swatches[0].hex}
                          image={prod.image}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-[#6E6A66]">{prod.category}</p>
                        <p className="text-sm font-medium text-[#141414] truncate">
                          {prod.title}
                        </p>
                        <p className="text-xs font-semibold text-[#141414] tabular-nums mt-0.5">
                          {formatPrice(prod.price, currency)} &middot; {prod.shippingNote}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(prod, prod.swatches[0].name)}
                      className="rounded-full bg-[#141414] text-white px-4 py-2 text-xs font-semibold hover:bg-[#2E2C2A] transition-colors shrink-0"
                    >
                      Quick Add
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- PRODUCT QUICK VIEW MODAL ---------------- */
interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  currency: CurrencyCode;
  onAddToCart: (product: Product, swatchName: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  currency,
  onAddToCart,
}) => {
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const gallery = product?.gallery;
  const hasGallery = Boolean(gallery && gallery.length > 1);
  const activeSrc = gallery?.[activeImageIdx];
  const isOrangeGraphic = Boolean(
    activeSrc && (activeSrc.includes('IMG_8226') || activeSrc.includes('3B0DCB03'))
  );

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: SLEEK_EASE }}
            className="relative z-10 w-full max-w-3xl bg-white rounded-[28px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-[#F5F1EC] flex items-center justify-center shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-5 bg-[#F7F6F4] p-5 flex flex-col items-center justify-between gap-4 min-h-[280px]">
              <div
                className={`relative w-full aspect-square rounded-2xl overflow-hidden flex items-center justify-center ${
                  isOrangeGraphic
                    ? 'bg-gradient-to-br from-[#EF7A1E] to-[#C84307]'
                    : 'bg-white/70'
                }`}
              >
                {hasGallery && activeSrc ? (
                  <SafeImage
                    src={activeSrc}
                    alt={`${product.title} view ${activeImageIdx + 1}`}
                    className={
                      isOrangeGraphic
                        ? 'w-full h-full object-contain'
                        : 'w-full h-full object-contain mix-blend-multiply p-4'
                    }
                  />
                ) : (
                  <div className="w-48 h-56">
                    <ProductVisual
                      type={product.visualType}
                      tintHex={(product.swatches[selectedSwatchIdx] ?? product.swatches[0]).hex}
                      image={product.image}
                    />
                  </div>
                )}

                {hasGallery && gallery && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                      }
                      aria-label="Previous product image"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#141414] shadow-sm flex items-center justify-center"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImageIdx((prev) => (prev + 1) % gallery.length)}
                      aria-label="Next product image"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#141414] shadow-sm flex items-center justify-center"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {hasGallery && gallery && (
                <div className="flex items-center justify-center gap-2 w-full">
                  {gallery.map((thumbSrc, idx) => {
                    const thumbIsGraphic =
                      thumbSrc.includes('IMG_8226') || thumbSrc.includes('3B0DCB03');
                    return (
                      <button
                        key={thumbSrc}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={`w-14 h-14 rounded-xl overflow-hidden transition-all shrink-0 ${
                          thumbIsGraphic
                            ? 'bg-gradient-to-br from-[#EF7A1E] to-[#C84307]'
                            : 'bg-white'
                        } ${
                          idx === activeImageIdx
                            ? 'ring-2 ring-[#141414] scale-105'
                            : 'opacity-70 hover:opacity-100 ring-1 ring-black/10'
                        }`}
                      >
                        <SafeImage
                          src={thumbSrc}
                          alt={`${product.title} thumbnail ${idx + 1}`}
                          className={
                            thumbIsGraphic
                              ? 'w-full h-full object-cover'
                              : 'w-full h-full object-contain mix-blend-multiply p-1'
                          }
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#6E6A66]">
                  {product.category} &middot; {product.size}
                </p>
                <h2 className="text-2xl font-semibold text-[#141414] mt-1">{product.title}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-2.5 text-lg tabular-nums">
                  {product.compareAtPrice && (
                    <span className="text-[#A09C98] line-through">
                      {formatPrice(product.compareAtPrice, currency)}
                    </span>
                  )}
                  <span
                    className={`font-semibold ${
                      product.compareAtPrice ? 'text-[#D93829]' : 'text-[#141414]'
                    }`}
                  >
                    {formatPrice(product.price, currency)}
                  </span>
                  {product.pricePerDay && (
                    <span className="text-xs font-medium text-[#6E6A66]">
                      ({product.pricePerDay})
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-[#1F8A5B] mt-1">{product.shippingNote}</p>

                <p className="text-sm text-[#4A4642] mt-3.5 leading-relaxed">
                  {product.description}
                </p>

                {/* Edition Label */}
                <div className="mt-4">
                  <p className="text-xs font-medium text-[#141414]">
                    Includes:{' '}
                    <span className="text-[#6E6A66]">
                      {(product.swatches[selectedSwatchIdx] ?? product.swatches[0]).name}
                    </span>
                  </p>
                  {product.swatches.length > 1 && (
                    <div className="mt-2 flex items-center gap-2.5">
                      {product.swatches.map((sw, idx) => (
                        <button
                          key={sw.name}
                          type="button"
                          onClick={() => setSelectedSwatchIdx(idx)}
                          aria-label={sw.name}
                          className={`w-6 h-6 rounded-full transition-transform ${
                            idx === selectedSwatchIdx
                              ? 'ring-2 ring-offset-2 ring-[#141414] scale-110'
                              : 'ring-1 ring-black/15'
                          }`}
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* How to Use & Key Ingredients */}
                <div className="mt-4 pt-3.5 border-t border-black/[0.08] space-y-2">
                  <div>
                    <p className="text-xs font-medium text-[#6E6A66]">How to Use</p>
                    <p className="text-xs text-[#4A4642] mt-0.5 leading-relaxed">
                      {product.usage}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6E6A66]">Key Ingredients</p>
                    <p className="text-xs font-medium text-[#141414] mt-0.5">
                      {product.keyIngredients.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const swatch = product.swatches[selectedSwatchIdx] ?? product.swatches[0];
                  onAddToCart(product, swatch.name);
                  onClose();
                }}
                className="mt-6 w-full rounded-full bg-[#141414] text-white py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors"
              >
                Add to Cart &middot; {formatPrice(product.price, currency)}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- 4-STEP RITUAL FINDER QUIZ MODAL ---------------- */
interface RoutineQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onAddBundleToCart: (items: Array<{ product: Product; swatchName: string }>) => void;
}

const QUIZ_QUESTIONS = [
  {
    question: 'Do you already own the reusable Golden Ritual tube?',
    options: [
      'No, starting fresh',
      'Yes, I just need 50 g refills',
      'Buying one for home & travel',
      'Shopping for a full 90-day commitment',
    ],
  },
  {
    question: 'What is your main dark spot goal?',
    options: [
      'Post-blemish marks',
      'Uneven skin tone',
      'Body areas (underarms, knees, elbows)',
      'Gentle sensitive-skin brightening',
    ],
  },
  {
    question: 'Which daily ritual pace fits you best?',
    options: [
      '3-min morning reset + SPF',
      '5-min evening wind-down',
      '10-min weekend slow ritual',
      'Quick shower or gym bag routine',
    ],
  },
  {
    question: 'How long would you like your kit to last?',
    options: [
      '30 days (Starter stick)',
      '60 days (Glow Duo)',
      '90 days (Best-value Full Kit)',
      '8 weeks of refills only',
    ],
  },
];

export const RoutineQuizModal: React.FC<RoutineQuizModalProps> = ({
  isOpen,
  onClose,
  currency,
  onAddBundleToCart,
}) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const isComplete = step >= QUIZ_QUESTIONS.length;

  const recommendedIds =
    answers[0] === 'Yes, I just need 50 g refills' || answers[3] === '8 weeks of refills only'
      ? ['refill-duo-8-week', 'single-refill']
      : answers[3] === '30 days (Starter stick)'
      ? ['starter-30-day', 'single-refill']
      : answers[3] === '60 days (Glow Duo)'
      ? ['glow-duo-60-day', 'refill-duo-8-week']
      : ['full-kit-90-day', 'refill-duo-8-week'];

  const matches = recommendedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const resetAndClose = () => {
    setStep(0);
    setAnswers([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: SLEEK_EASE }}
            className="relative z-10 w-full max-w-lg bg-[#EFE0D4] rounded-[28px] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              {step > 0 && !isComplete ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-xs font-semibold text-[#4A4642]">
                  {isComplete ? 'Your Matched Ritual' : `Step ${step + 1} of 4`}
                </span>
              )}
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close quiz"
                className="w-9 h-9 rounded-full bg-white/70 hover:bg-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.div
                  key={`quiz-step-${step}`}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.24, ease: SLEEK_EASE }}
                >
                  <div className="h-1.5 w-full rounded-full bg-black/10 mb-6 overflow-hidden">
                    <motion.div
                      className="h-full bg-[#141414]"
                      initial={false}
                      animate={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                      transition={{ duration: 0.3, ease: SLEEK_EASE }}
                    />
                  </div>

                  <h3 className="text-2xl font-medium tracking-tight text-[#141414]">
                    {QUIZ_QUESTIONS[step].question}
                  </h3>

                  <div className="mt-6 space-y-2.5">
                    {QUIZ_QUESTIONS[step].options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          const next = [...answers];
                          next[step] = opt;
                          setAnswers(next);
                          setStep((s) => s + 1);
                        }}
                        className="w-full text-left rounded-2xl bg-white/90 hover:bg-white px-5 py-4 text-sm font-medium text-[#141414] shadow-xs transition-all hover:translate-x-0.5"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="quiz-results"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: SLEEK_EASE }}
                >
                  <h3 className="text-2xl font-medium tracking-tight text-[#141414]">
                    Your Golden Ritual recommendation
                  </h3>
                  <p className="text-sm text-[#4A4642] mt-1">
                    Tailored for {answers[1]?.toLowerCase()} with a {answers[2]?.toLowerCase()}.
                  </p>

                  <div className="mt-5 space-y-3">
                    {matches.map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-3 bg-white rounded-2xl p-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-xl bg-[#F7F6F4] p-1 shrink-0">
                            <ProductVisual
                              type={prod.visualType}
                              tintHex={prod.swatches[0].hex}
                              image={prod.image}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#141414] truncate">
                              {prod.title}
                            </p>
                            <p className="text-xs text-[#6E6A66]">{prod.shippingNote}</p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-[#141414] tabular-nums">
                          {formatPrice(prod.price, currency)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddBundleToCart(
                        matches.map((p) => ({ product: p, swatchName: p.swatches[0].name }))
                      );
                      resetAndClose();
                    }}
                    className="mt-6 w-full rounded-full bg-[#141414] text-white py-3.5 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors"
                  >
                    Add Matched Kit to Cart
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- INGREDIENTS & ACCOUNT MODALS ---------------- */
export const IngredientsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: SLEEK_EASE }}
            className="relative z-10 w-full max-w-xl bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-semibold text-[#141414]">
                Golden Ritual Key Ingredients
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ingredients modal"
                className="w-9 h-9 rounded-full hover:bg-[#F7F6F4] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {INGREDIENTS.map((ing) => (
                <div key={ing.name} className="p-4 rounded-2xl bg-[#F7F6F4]">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#141414]">{ing.name}</h4>
                    <span className="text-xs text-[#6E6A66]">{ing.origin}</span>
                  </div>
                  <p className="text-sm text-[#4A4642] mt-1.5">{ing.summary}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6E6A66] mt-4">
              Always refer to the product packaging for the complete ingredient list and patch test
              before first use.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const AccountModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onOpenQuiz: () => void;
}> = ({ isOpen, onClose, onOpenQuiz }) => {
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState('');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: SLEEK_EASE }}
            className="relative z-10 w-full max-w-md bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-semibold text-[#141414]">
                {signedInEmail ? 'Your Golden Ritual Account' : 'Sign in to Golden Ritual'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close account modal"
                className="w-9 h-9 rounded-full hover:bg-[#F7F6F4] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {signedInEmail ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#F5F1EC]">
                  <p className="text-xs text-[#6E6A66]">Signed in as</p>
                  <p className="text-sm font-semibold text-[#141414] mt-0.5">{signedInEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuiz();
                  }}
                  className="w-full rounded-full bg-[#141414] text-white py-3 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors"
                >
                  Find Your Ritual Quiz
                </button>
                <button
                  type="button"
                  onClick={() => setSignedInEmail(null)}
                  className="w-full rounded-full border border-black/15 py-2.5 text-sm font-medium text-[#141414] hover:bg-[#F7F6F4]"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (emailInput.trim()) {
                    setSignedInEmail(emailInput.trim());
                    setEmailInput('');
                  }
                }}
                className="space-y-4"
              >
                <p className="text-sm text-[#4A4642]">
                  Access your saved ritual matches, refill reminders, and order perks.
                </p>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-black/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#141414] text-white py-3 text-sm font-semibold hover:bg-[#2E2C2A] transition-colors"
                >
                  Continue
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
