import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { ActiveView, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PassportModal } from './components/PassportModal';
import { PrivateEventsModal } from './components/PrivateEventsModal';
import { WhatsAppBookingModal } from './components/WhatsAppBookingModal';
import {
  CAFE_PRODUCTS,
  CafeCategory,
  CafeOffer,
  CafeProduct,
  CafeReview,
  CartItem,
  INITIAL_CAFE_REVIEWS,
  INITIAL_CART_ITEMS,
  INITIAL_PRODUCT_COMMENTS,
  ProductComment,
} from './data/cafeData';

const COMMENTS_STORAGE_KEY = 'kohi_skov_comments_v2';
const RATINGS_STORAGE_KEY = 'kohi_skov_ratings_v1';
const CAFE_REVIEWS_STORAGE_KEY = 'kohi_skov_cafe_reviews_v1';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [activeNavSection, setActiveNavSection] = useState<string>('menu');
  const [catalogFilter, setCatalogFilter] = useState<CafeCategory | 'all'>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [fulfillmentMode, setFulfillmentMode] = useState<'delivery' | 'pickup'>('delivery');
  const [promoCode, setPromoCode] = useState<string>('RADICALBEANS');
  const [stampsCount, setStampsCount] = useState<number>(7);

  const [comments, setComments] = useState<ProductComment[]>(() => {
    try {
      const saved = localStorage.getItem(COMMENTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to seed comments if storage unavailable
    }
    return INITIAL_PRODUCT_COMMENTS;
  });

  const [userRatings, setUserRatings] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(RATINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // Fallback to empty ratings
    }
    return {};
  });

  const [cafeReviews, setCafeReviews] = useState<CafeReview[]>(() => {
    try {
      const saved = localStorage.getItem(CAFE_REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial cafe reviews
    }
    return INITIAL_CAFE_REVIEWS;
  });

  const [isBagDrawerOpen, setIsBagDrawerOpen] = useState(false);
  const [isEventsModalOpen, setIsEventsModalOpen] = useState(false);
  const [isPassportModalOpen, setIsPassportModalOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore quota errors
    }
  }, [comments]);

  useEffect(() => {
    try {
      localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(userRatings));
    } catch {
      // Ignore quota errors
    }
  }, [userRatings]);

  useEffect(() => {
    try {
      localStorage.setItem(CAFE_REVIEWS_STORAGE_KEY, JSON.stringify(cafeReviews));
    } catch {
      // Ignore quota errors
    }
  }, [cafeReviews]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleNavigateHome = (sectionId?: string, filter?: CafeCategory | 'all') => {
    setActiveView('home');
    if (filter) {
      setCatalogFilter(filter);
    }
    const navKey =
      sectionId === 'catalog'
        ? 'menu'
        : sectionId && sectionId !== 'top'
          ? sectionId
          : 'menu';
    setActiveNavSection(navKey);

    window.setTimeout(() => {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 60);
  };

  const handleNavigateCheckout = (mode: 'delivery' | 'pickup' = 'delivery') => {
    setFulfillmentMode(mode);
    setActiveView('checkout');
    setIsBagDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (product: CafeProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    showToast(`Added ${product.name} to your bag!`);
  };

  const handleClaimOffer = (offer: CafeOffer) => {
    setCartItems((prev) => {
      const next = [...prev];
      offer.productIds.forEach((productId) => {
        const exists = CAFE_PRODUCTS.some((p) => p.id === productId);
        if (!exists) return;
        const idx = next.findIndex((item) => item.productId === productId);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId, quantity: 1 });
        }
      });
      return next;
    });
    setPromoCode(offer.promoCode);
    setIsBagDrawerOpen(true);
    showToast(`Added "${offer.title}" & applied code ${offer.promoCode}!`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleOrderDispatched = () => {
    setStampsCount((prev) => Math.min(10, prev + 1));
  };

  const handleRateProduct = (productId: string, productName: string, rating: number) => {
    setUserRatings((prev) => ({ ...prev, [productId]: rating }));
    showToast(`Thanks! Rated ${productName} ${rating} out of 5 stars.`);
  };

  const handleAddComment = (
    productId: string,
    productName: string,
    author: string,
    rating: number,
    comment: string,
  ) => {
    const nowLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    const newEntry: ProductComment = {
      id: `user-${Date.now()}`,
      productId,
      author,
      rating,
      comment,
      createdAt: nowLabel,
    };
    setComments((prev) => [newEntry, ...prev]);
    setUserRatings((prev) => ({ ...prev, [productId]: rating }));
    showToast(`Review posted for ${productName}. Thank you!`);
  };

  const handleAddCafeReview = (
    author: string,
    role: string,
    favoriteItem: string,
    rating: number,
    quote: string,
  ) => {
    const nowLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const newReview: CafeReview = {
      id: `guest-${Date.now()}`,
      author,
      role,
      favoriteItem,
      rating,
      quote,
      date: nowLabel,
    };
    setCafeReviews((prev) => [newReview, ...prev]);
    showToast('Thank you for sharing your review with our cafe community!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF4EC] text-[#2B1B12]">
      <Header
        activeView={activeView}
        activeNavSection={activeNavSection}
        cartCount={totalCartCount}
        onNavigateHome={handleNavigateHome}
        onNavigateCheckout={handleNavigateCheckout}
        onOpenBag={() => setIsBagDrawerOpen(true)}
      />

      <main className="w-full flex-1">
        {activeView === 'home' ? (
          <HomeView
            activeFilter={catalogFilter}
            onFilterChange={setCatalogFilter}
            onAddToBag={handleAddToBag}
            onClaimOffer={handleClaimOffer}
            onGoToCheckout={handleNavigateCheckout}
            onOpenWhatsAppBooking={() => setIsWhatsAppModalOpen(true)}
            onOpenPassport={() => setIsPassportModalOpen(true)}
            onNotify={showToast}
            stampsCount={stampsCount}
            comments={comments}
            userRatings={userRatings}
            onRateProduct={handleRateProduct}
            onAddComment={handleAddComment}
            cafeReviews={cafeReviews}
            onAddCafeReview={handleAddCafeReview}
          />
        ) : (
          <CheckoutView
            cartItems={cartItems}
            fulfillmentMode={fulfillmentMode}
            promoCode={promoCode}
            stampsCount={stampsCount}
            onFulfillmentModeChange={setFulfillmentMode}
            onUpdateQuantity={handleUpdateQuantity}
            onApplyPromoCode={setPromoCode}
            onOpenBagDrawer={() => setIsBagDrawerOpen(true)}
            onReturnHome={() => handleNavigateHome('catalog')}
            onOrderDispatched={handleOrderDispatched}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onNavigateCheckout={handleNavigateCheckout}
        onApplyPromoCode={setPromoCode}
        onOpenWhatsAppBooking={() => setIsWhatsAppModalOpen(true)}
        onOpenEvents={() => setIsEventsModalOpen(true)}
        onOpenPassport={() => setIsPassportModalOpen(true)}
        onNotify={showToast}
      />

      <BagDrawer
        isOpen={isBagDrawerOpen}
        cartItems={cartItems}
        onClose={() => setIsBagDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onProceedToCheckout={() => handleNavigateCheckout(fulfillmentMode)}
      />

      <WhatsAppBookingModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        onNotify={showToast}
      />

      <PrivateEventsModal
        isOpen={isEventsModalOpen}
        onClose={() => setIsEventsModalOpen(false)}
        onNotify={showToast}
      />

      <PassportModal
        isOpen={isPassportModalOpen}
        stampsCount={stampsCount}
        onClose={() => setIsPassportModalOpen(false)}
        onNotify={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:max-w-sm px-4 py-3 rounded-xl bg-[#2B1B12] text-[#FAF4EC] text-xs font-medium shadow-lg border border-[#5C4332]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
