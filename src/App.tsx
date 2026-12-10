/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CurrencyCode, PRODUCTS, Product } from './data/storeData';
import { HeaderAndHero } from './components/HeaderAndHero';
import { ProductCatalog } from './components/ProductCatalog';
import { EditorialSections } from './components/EditorialSections';
import { ClinicalAndFooter } from './components/ClinicalAndFooter';
import { ProductPage } from './components/ProductPage';
import {
  COUPON_CODE,
  CouponLead,
  CouponPopupModal,
} from './components/CouponPopupModal';
import {
  AccountModal,
  CartDrawer,
  CartItem,
  IngredientsModal,
  MobileMenuDrawer,
  RoutineQuizModal,
  SearchModal,
} from './components/DrawersAndModals';

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isIngredientsOpen, setIsIngredientsOpen] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(true);
  const [couponLead, setCouponLead] = useState<CouponLead | null>(null);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [showCodeToast, setShowCodeToast] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeCollectionFilter, setActiveCollectionFilter] = useState<string | null>(null);

  useEffect(() => {
    if (!showCodeToast) return;
    const timer = window.setTimeout(() => {
      setShowCodeToast(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [showCodeToast]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Sync browser Back/Forward buttons with in-app Product Page navigation (no new tab)
  useEffect(() => {
    const onPopState = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product-')) {
        const id = hash.replace('#product-', '');
        const found = PRODUCTS.find((p) => p.id === id) ?? null;
        setActiveProduct(found);
      } else {
        setActiveProduct(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    onPopState();
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenCouponModal = () => {
    setIsCouponOpen(true);
  };

  const handleCouponUnlockSuccess = (lead: CouponLead) => {
    setCouponLead(lead);
    setAppliedPromoCode(COUPON_CODE);
  };

  const handleOpenProductPage = (product: Product) => {
    setActiveProduct(product);
    const nextHash = `#product-${product.id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState({ productId: product.id }, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToShop = () => {
    setActiveProduct(null);
    if (window.location.hash.startsWith('#product-')) {
      window.history.pushState({}, '', '#top');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, swatchName: string) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.swatchName === swatchName
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, swatchName, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleAddBundleToCart = (
    itemsToAdd: Array<{ product: Product; swatchName: string }>
  ) => {
    setCartItems((prev) => {
      const next = [...prev];
      for (const entry of itemsToAdd) {
        const idx = next.findIndex(
          (i) =>
            i.product.id === entry.product.id && i.swatchName === entry.swatchName
        );
        if (idx > -1) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({
            product: entry.product,
            swatchName: entry.swatchName,
            quantity: 1,
          });
        }
      }
      return next;
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (productId: string, swatchName: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.swatchName === swatchName) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, swatchName: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.swatchName === swatchName)
      )
    );
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activeProduct) {
      setActiveProduct(null);
      if (window.location.hash.startsWith('#product-')) {
        window.history.pushState({}, '', `#${sectionId}`);
      }
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCollection = (collectionId: string) => {
    setActiveCollectionFilter(collectionId);
    handleNavigateSection('catalog');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#141414]">
        <HeaderAndHero
          cartCount={cartCount}
          showHero={!activeProduct}
          onLogoClick={handleBackToShop}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenAccount={() => setIsAccountOpen(true)}
          onQuickView={handleOpenProductPage}
          onNavigateSection={handleNavigateSection}
        />

        {activeProduct ? (
          <>
            <ProductPage
              product={activeProduct}
              currency={currency}
              onSelectProduct={handleOpenProductPage}
              onBackToShop={handleBackToShop}
              onAddToCart={handleAddToCart}
              onAddBundleToCart={handleAddBundleToCart}
            />
            <ClinicalAndFooter
              currency={currency}
              onChangeCurrency={setCurrency}
              onQuickView={handleOpenProductPage}
              onAddToCart={handleAddToCart}
              onOpenIngredientsModal={() => setIsIngredientsOpen(true)}
              onNavigateSection={handleNavigateSection}
              footerOnly={true}
              onOpenCouponModal={handleOpenCouponModal}
              couponUnlocked={Boolean(couponLead)}
            />
          </>
        ) : (
          <main>
            <ProductCatalog
              currency={currency}
              activeCollectionFilter={activeCollectionFilter}
              onClearCollectionFilter={() => setActiveCollectionFilter(null)}
              onAddToCart={handleAddToCart}
              onQuickView={handleOpenProductPage}
            />

            <EditorialSections
              currency={currency}
              onQuickView={handleOpenProductPage}
              onAddToCart={handleAddToCart}
              onAddBundleToCart={handleAddBundleToCart}
              onSelectCollection={handleSelectCollection}
              onOpenQuiz={() => setIsQuizOpen(true)}
            />

            <ClinicalAndFooter
              currency={currency}
              onChangeCurrency={setCurrency}
              onQuickView={handleOpenProductPage}
              onAddToCart={handleAddToCart}
              onOpenIngredientsModal={() => setIsIngredientsOpen(true)}
              onNavigateSection={handleNavigateSection}
              onOpenCouponModal={handleOpenCouponModal}
              couponUnlocked={Boolean(couponLead)}
            />
          </main>
        )}

        {/* Interactive Drawers & Utility Modals */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          currency={currency}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onQuickAdd={handleAddToCart}
          onClearCart={() => setCartItems([])}
          appliedPromoCode={appliedPromoCode}
          onApplyPromoCode={setAppliedPromoCode}
          onOpenCouponModal={handleOpenCouponModal}
        />

        <MobileMenuDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          currency={currency}
          onChangeCurrency={setCurrency}
          onNavigateSection={handleNavigateSection}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          currency={currency}
          onQuickView={handleOpenProductPage}
          onAddToCart={handleAddToCart}
        />

        <RoutineQuizModal
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          currency={currency}
          onAddBundleToCart={handleAddBundleToCart}
        />

        <IngredientsModal
          isOpen={isIngredientsOpen}
          onClose={() => setIsIngredientsOpen(false)}
        />

        <AccountModal
          isOpen={isAccountOpen}
          onClose={() => setIsAccountOpen(false)}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        {/* Floating 15% Off Re-open Trigger */}
        {!isCouponOpen && !isCartOpen && !isMenuOpen && (
          <button
            type="button"
            onClick={handleOpenCouponModal}
            className={`fixed left-4 ${
              activeProduct ? 'bottom-20 md:bottom-5' : 'bottom-5'
            } z-30 rounded-full bg-[#141414] text-white px-4 py-2.5 text-xs font-semibold shadow-lg hover:bg-[#2E2C2A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2`}
          >
            {couponLead ? `15% Off: ${COUPON_CODE}` : 'Unlock 15% Off'}
          </button>
        )}

        <CouponPopupModal
          isOpen={isCouponOpen}
          onClose={() => setIsCouponOpen(false)}
          unlockedLead={couponLead}
          onUnlockSuccess={handleCouponUnlockSuccess}
          onApplyAndShop={() => {
            setAppliedPromoCode(COUPON_CODE);
            setIsCouponOpen(false);
            setShowCodeToast(true);
          }}
        />

        {/* Quick 3-Second Toast Notification when Code is Added */}
        <AnimatePresence>
          {showCodeToast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#141414] text-white px-5 py-3 text-sm font-medium shadow-xl border border-white/10 whitespace-nowrap">
                <span className="w-5 h-5 rounded-full bg-[#1F8A5B] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <span>Code added to the cart</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
