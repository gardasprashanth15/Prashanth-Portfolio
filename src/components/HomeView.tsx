import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Plus,
  Search,
  Star,
  Tag,
  X,
} from 'lucide-react';
import {
  CAFE_CATEGORIES,
  CAFE_GALLERY,
  CAFE_PRODUCTS,
  CafeCategory,
  CafeOffer,
  CafeProduct,
  CafeReview,
  GalleryPhoto,
  HERO_COZY_INTERIOR_IMAGE,
  ProductComment,
  TODAY_OFFERS,
  WHATSAPP_BOOKING_PHONE,
} from '../data/cafeData';
import { ProductFeedback } from './ProductFeedback';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  activeFilter: CafeCategory | 'all';
  onFilterChange: (filter: CafeCategory | 'all') => void;
  onAddToBag: (product: CafeProduct) => void;
  onClaimOffer: (offer: CafeOffer) => void;
  onGoToCheckout: (mode?: 'delivery' | 'pickup') => void;
  onOpenWhatsAppBooking: () => void;
  onOpenPassport: () => void;
  onNotify: (msg: string) => void;
  stampsCount: number;
  comments: ProductComment[];
  userRatings: Record<string, number>;
  onRateProduct: (productId: string, productName: string, rating: number) => void;
  onAddComment: (
    productId: string,
    productName: string,
    author: string,
    rating: number,
    comment: string,
  ) => void;
  cafeReviews: CafeReview[];
  onAddCafeReview: (author: string, role: string, favoriteItem: string, rating: number, quote: string) => void;
}

export function HomeView({
  activeFilter,
  onFilterChange,
  onAddToBag,
  onClaimOffer,
  onGoToCheckout,
  onOpenWhatsAppBooking,
  onOpenPassport,
  onNotify,
  stampsCount,
  comments,
  userRatings,
  onRateProduct,
  onAddComment,
  cafeReviews,
  onAddCafeReview,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [mapMode, setMapMode] = useState<'walk' | 'tram' | 'park'>('walk');
  const [copiedAddress, setCopiedAddress] = useState(false);

  // New guest cafe review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRole, setReviewRole] = useState('');
  const [reviewFavorite, setReviewFavorite] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewQuote, setReviewQuote] = useState('');

  const filteredProducts = CAFE_PRODUCTS.filter((product) => {
    const matchesCategory = activeFilter === 'all' || product.category === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.tastingNotes.some((n) => n.toLowerCase().includes(q)) ||
      product.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const handleAddClick = (product: CafeProduct) => {
    onAddToBag(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyAddress = async () => {
    const addr = '404 Willow & Bean Alley, District 7';
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedAddress(true);
      onNotify('Address copied! See you soon at 404 Willow & Bean Alley.');
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      onNotify(addr);
    }
  };

  const handleCafeReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewQuote.trim()) return;
    onAddCafeReview(
      reviewAuthor.trim() || 'Happy Neighbor',
      reviewRole.trim() || 'Cafe Guest',
      reviewFavorite.trim() || 'House Cortado',
      reviewRating,
      reviewQuote.trim(),
    );
    setReviewAuthor('');
    setReviewRole('');
    setReviewFavorite('');
    setReviewQuote('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  const heroMorningOffer = TODAY_OFFERS[0];

  return (
    <div className="flex flex-col w-full">
      {/* ================= 1. HERO WITH OFFER ================= */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-6 sm:pt-10 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
          {/* Left Column: Friendly Headline + Hero Offer + Primary & WhatsApp CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
            <div className="flex flex-col gap-4 sm:gap-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A86434]">
                Kōhi &amp; Skov · Cozy Corner Cafe &amp; Roastery
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.65rem)] leading-[1.08] tracking-tight font-semibold text-[#2B1B12] text-balance">
                Pull up a chair for{' '}
                <span className="inline-block italic text-[#6B3A1E] bg-[#F5E6D3] px-3 py-0.5 rounded-xl border border-[#6B3A1E]/25">
                  warm mornings
                </span>{' '}
                &amp;{' '}
                <span className="underline decoration-[#A86434]/75 decoration-2 underline-offset-8">
                  fresh coffee.
                </span>
              </h1>

              <p className="text-base leading-relaxed text-[#5C4332] max-w-lg">
                Welcome to your neighborhood living room in District 7. Come by for small-batch
                espresso, hand-whisked Kyoto matcha, warm croissants, and sunny booth seating.
              </p>

              {/* Hero Featured Offer Strip */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F2E7D8] border border-[#E2D3C1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B3A1E] font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{heroMorningOffer.badge} · Save $1.75</span>
                  </div>
                  <p className="font-editorial text-lg font-semibold text-[#2B1B12]">
                    {heroMorningOffer.title} —{' '}
                    <span className="font-mono text-[#6B3A1E] tabular-nums">
                      {heroMorningOffer.offerPrice}
                    </span>{' '}
                    <span className="font-mono text-xs line-through text-[#7D614D] tabular-nums">
                      {heroMorningOffer.originalPrice}
                    </span>
                  </p>
                  <p className="text-xs text-[#5C4332]">
                    Available {heroMorningOffer.timing} · Code{' '}
                    <span className="font-mono font-semibold text-[#2B1B12]">
                      {heroMorningOffer.promoCode}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onClaimOffer(heroMorningOffer)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold hover:bg-[#522B15] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Grab Morning Deal
                </button>
              </div>

              {/* Mobile-First Thumb-Friendly Action Row */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6B3A1E] text-white text-sm font-semibold hover:bg-[#522B15] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>See Menu &amp; Prices</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenWhatsAppBooking}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#256D4A] text-white text-sm font-semibold hover:bg-[#1D573B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Table on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Quiet Proof Line */}
            <div className="pt-4 border-t border-[#E2D3C1] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C4332]">
              <span className="font-mono text-[#2B1B12] font-semibold tabular-nums">
                4.9 / 5 Guest Rating
              </span>
              <span aria-hidden="true">·</span>
              <span>Fresh Pastries at 5:30 AM</span>
              <span aria-hidden="true">·</span>
              <span>Dog-Friendly Sunny Patio</span>
            </div>
          </div>

          {/* Right Column: Warm Inviting Interior Photo */}
          <div className="lg:col-span-6">
            <div className="w-full h-[300px] sm:h-[400px] lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#E2D3C1] bg-[#F2E7D8]">
              <ResilientImage
                src={HERO_COZY_INTERIOR_IMAGE}
                alt="Sunlit Kōhi & Skov dining room with warm walnut tables and cream linen booths"
                className="w-full h-full object-cover"
                fallbackLabel="Kōhi & Skov Cafe Dining Room"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. TODAY'S OFFERS ================= */}
      <section
        id="offers"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-14 border-t border-[#E2D3C1]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#A86434] mb-2">
              Fresh Daily Specials
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#2B1B12] text-balance">
              Today&apos;s Warm Cafe Offers
            </h2>
          </div>
          <p className="text-sm text-[#5C4332] max-w-md">
            Tap any deal below to add the pairing straight to your bag with the special price code
            already applied.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TODAY_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1] overflow-hidden hover:border-[#6B3A1E]/50 transition-colors"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2E7D8] border-b border-[#E2D3C1]">
                  <ResilientImage
                    src={offer.image}
                    alt={offer.imageAlt}
                    fallbackLabel={offer.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#A86434] font-semibold">
                      {offer.badge}
                    </span>
                    <span className="font-mono text-[#7D614D]">{offer.timing}</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-editorial text-xl font-semibold text-[#2B1B12] leading-snug">
                      {offer.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#5C4332] leading-relaxed">{offer.subtitle}</p>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-[#EFE3D4] bg-[#FAF4EC]/70 flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-lg font-semibold text-[#6B3A1E] tabular-nums">
                    {offer.offerPrice}
                  </span>
                  <span className="font-mono text-xs line-through text-[#7D614D] tabular-nums">
                    {offer.originalPrice}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onClaimOffer(offer)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold hover:bg-[#522B15] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Add Offer to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. MENU WITH PRICES ================= */}
      <section
        id="catalog"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-14 border-t border-[#E2D3C1]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#A86434] mb-2">
              All-Day Menu &amp; Prices · {CAFE_PRODUCTS.length} Items
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#2B1B12] text-balance">
              Coffee, Matcha, Pastries &amp; Warm Plates
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#7D614D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lattes, pastries, toast..."
              aria-label="Search cafe menu"
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
            />
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Cafe Menu Categories"
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-[#E2D3C1]"
        >
          {CAFE_CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat.id;
            const count =
              cat.id === 'all'
                ? CAFE_PRODUCTS.length
                : CAFE_PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-[#6B3A1E] text-white'
                    : 'bg-[#F2E7D8] text-[#5C4332] hover:text-[#2B1B12] hover:bg-[#EADBC8]'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-[#E2D3C1] bg-[#FFFDF9] px-4">
            <p className="font-editorial text-xl font-semibold text-[#2B1B12] mb-2">
              Nothing matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#5C4332] mb-5">
              Try clearing your search or checking our full menu list.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onFilterChange('all');
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              const productComments = comments.filter((c) => c.productId === product.id);
              const userRating = userRatings[product.id];
              const baseTotal = parseFloat(product.rating) * product.reviewsCount;
              const userAddedComments = productComments.filter((c) => !c.id.startsWith('seed-'));
              const extraSum =
                userAddedComments.reduce((sum, c) => sum + c.rating, 0) +
                (userRating && userAddedComments.length === 0 ? userRating : 0);
              const extraCount =
                userAddedComments.length +
                (userRating && userAddedComments.length === 0 ? 1 : 0);
              const totalReviews = product.reviewsCount + extraCount;
              const liveRating = ((baseTotal + extraSum) / totalReviews).toFixed(1);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1] overflow-hidden hover:border-[#6B3A1E]/50 transition-colors"
                >
                  <div>
                    {/* 4:3 Media Frame */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2E7D8] border-b border-[#E2D3C1]">
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt || product.name}
                        roastProfile={product.roastProfile}
                        categoryLabel={product.categoryLabel}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7D614D]">
                        <span className="font-mono uppercase tracking-wider">
                          {product.categoryLabel}
                          {product.tag ? ` · ${product.tag}` : ''}
                        </span>
                        <span className="font-mono tabular-nums text-[#5C4332]">
                          ★ {liveRating} ({totalReviews})
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-editorial text-lg font-semibold text-[#2B1B12] leading-snug">
                          {product.name}
                        </h3>
                        <span className="font-mono text-base font-semibold text-[#6B3A1E] shrink-0 tabular-nums">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-sm text-[#5C4332] leading-relaxed">
                        {product.description}
                      </p>

                      <p className="text-xs text-[#7D614D] pt-0.5">
                        {product.tastingNotes.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div>
                    <ProductFeedback
                      productId={product.id}
                      productName={product.name}
                      comments={productComments}
                      userRating={userRating}
                      onRateProduct={onRateProduct}
                      onAddComment={onAddComment}
                    />

                    <div className="px-5 py-3.5 border-t border-[#EFE3D4] flex items-center justify-between gap-3 bg-[#FAF4EC]/60">
                      <span className="font-mono text-[11px] text-[#7D614D] truncate">
                        {product.originOrPrep}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddClick(product)}
                        className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isAdded
                            ? 'bg-[#F5E6D3] text-[#6B3A1E] border border-[#6B3A1E]'
                            : 'bg-[#2B1B12] text-white hover:bg-[#6B3A1E]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ================= 4. PHOTO GALLERY ================= */}
      <section
        id="gallery"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-14 border-t border-[#E2D3C1]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#A86434] mb-2">
              Inside Our Cafe
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#2B1B12] text-balance">
              Morning Light, Warm Wood &amp; Fresh Bakes
            </h2>
          </div>
          <p className="text-sm text-[#5C4332] max-w-md">
            Tap any photo to take a closer look at our sunlit corner booths, espresso counter, and
            morning pastry trays.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAFE_GALLERY.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className={`group text-left rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#E2D3C1] hover:border-[#6B3A1E]/60 transition-colors cursor-pointer flex flex-col ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden bg-[#F2E7D8] border-b border-[#E2D3C1] ${
                  index === 0 ? 'aspect-[16/9] sm:h-72 lg:h-80' : 'aspect-[4/3] lg:h-60'
                }`}
              >
                <ResilientImage
                  src={photo.image}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#A86434]">
                  {photo.tag}
                </span>
                <h3 className="font-editorial text-lg font-semibold text-[#2B1B12]">
                  {photo.title}
                </h3>
                <p className="text-xs text-[#5C4332] leading-relaxed">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ================= 5. CUSTOMER REVIEWS ================= */}
      <section
        id="reviews"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-14 border-t border-[#E2D3C1]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#A86434] mb-2">
              Guest Stories · 4.9 / 5 Average Rating
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#2B1B12] text-balance">
              Kind Words From Our Regulars
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-xs font-semibold text-[#2B1B12] hover:border-[#6B3A1E] transition-colors cursor-pointer"
            >
              {showReviewForm ? 'Close Form' : 'Write a Cafe Review'}
            </button>
            <button
              type="button"
              onClick={onOpenPassport}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F2E7D8] border border-[#E2D3C1] text-xs font-semibold text-[#6B3A1E] hover:bg-[#EADBC8] transition-colors cursor-pointer tabular-nums"
            >
              Stamp Card ({stampsCount}/10)
            </button>
          </div>
        </div>

        {/* Optional Collapsible Cafe Review Composer */}
        {showReviewForm && (
          <form
            onSubmit={handleCafeReviewSubmit}
            className="mb-8 p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#6B3A1E]/40 flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-editorial text-lg font-semibold text-[#2B1B12]">
                Share a Note About Your Visit
              </h3>
              <div className="flex items-center gap-1" role="group" aria-label="Cafe rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="p-1 cursor-pointer"
                    aria-label={`${star} stars`}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= reviewRating ? 'fill-[#A86434] text-[#A86434]' : 'text-[#E2D3C1]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="Your name"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
              />
              <input
                type="text"
                value={reviewRole}
                onChange={(e) => setReviewRole(e.target.value)}
                placeholder="e.g. Morning Regular"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
              />
              <input
                type="text"
                value={reviewFavorite}
                onChange={(e) => setReviewFavorite(e.target.value)}
                placeholder="Favorite drink or pastry"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
              />
            </div>

            <textarea
              value={reviewQuote}
              onChange={(e) => setReviewQuote(e.target.value)}
              placeholder="Tell neighbors what you enjoyed—the coffee, cozy tables, pastries, or vibe!"
              rows={3}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!reviewQuote.trim()}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold hover:bg-[#522B15] disabled:opacity-40 cursor-pointer"
              >
                Post Cafe Review
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cafeReviews.map((review) => (
            <article
              key={review.id}
              className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1] flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < review.rating
                            ? 'fill-[#A86434] text-[#A86434]'
                            : 'text-[#E2D3C1]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#7D614D]">{review.date}</span>
                </div>

                <blockquote className="text-base text-[#2B1B12] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#EFE3D4] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-[#2B1B12]">{review.author}</p>
                  <p className="text-[#7D614D]">{review.role}</p>
                </div>
                <span className="font-mono text-[#6B3A1E]">
                  Ordered: {review.favoriteItem}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 6. LOCATION, HOURS, MAP & WHATSAPP TABLE BOOKING ================= */}
      <section
        id="visit"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-14 border-t border-[#E2D3C1]"
      >
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A86434] mb-2">
            Location, Hours &amp; Map
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#2B1B12] text-balance">
            Come Say Hello — Save a Table in Seconds
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Address, Hours & WhatsApp Table Booking */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              {/* Address */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A86434]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Find Us in District 7</span>
                </div>
                <p className="font-editorial text-xl font-semibold text-[#2B1B12]">
                  404 Willow &amp; Bean Alley
                </p>
                <p className="text-sm text-[#5C4332]">
                  Corner sunny storefront right across from Maple Park &amp; Central Tram Stop.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-xs font-semibold text-[#2B1B12] hover:border-[#6B3A1E] transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#256D4A]" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Street Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="pt-4 border-t border-[#EFE3D4] flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A86434]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Opening Hours</span>
                </div>
                <div className="text-sm space-y-1.5 text-[#5C4332]">
                  <div className="flex justify-between gap-4">
                    <span>Monday – Friday</span>
                    <span className="font-mono font-medium text-[#2B1B12] tabular-nums">
                      06:30 AM – 07:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Saturday – Sunday</span>
                    <span className="font-mono font-medium text-[#2B1B12] tabular-nums">
                      07:30 AM – 09:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>First Pastry Bake</span>
                    <span className="font-mono font-medium text-[#6B3A1E] tabular-nums">
                      05:30 AM Daily
                    </span>
                  </div>
                </div>
              </div>

              {/* Friendly Amenities */}
              <p className="pt-3 border-t border-[#EFE3D4] text-xs text-[#5C4332] leading-relaxed">
                Free high-speed Wi-Fi · Laptop-friendly banquette outlets · Dog-friendly sunny
                courtyard · Oat milk always complimentary
              </p>
            </div>

            {/* WhatsApp Table-Booking CTA Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F2E7D8] border border-[#E2D3C1] flex flex-col gap-3">
              <div>
                <p className="font-editorial text-lg font-semibold text-[#2B1B12]">
                  Book a Cozy Table via WhatsApp
                </p>
                <p className="text-xs text-[#5C4332] mt-0.5 leading-relaxed">
                  Coming with friends or want a sunny window booth? Send us a quick message and
                  we&apos;ll hold your spot!
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onOpenWhatsAppBooking}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#256D4A] hover:bg-[#1D573B] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Table on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => onGoToCheckout('pickup')}
                  className="min-h-[48px] px-4 py-3 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-[#2B1B12] text-xs font-semibold hover:border-[#6B3A1E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Counter Pickup
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Warm Architectural Neighborhood Map */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#6B3A1E]" />
                <span className="font-editorial text-lg font-semibold text-[#2B1B12]">
                  Neighborhood Map · District 7
                </span>
              </div>

              {/* Interactive Map Mode Selector */}
              <div className="flex items-center gap-1.5 bg-[#FAF4EC] p-1 rounded-xl border border-[#E2D3C1]">
                {[
                  { id: 'walk' as const, label: 'Walk' },
                  { id: 'tram' as const, label: 'Tram 4' },
                  { id: 'park' as const, label: 'Parking' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setMapMode(mode.id)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      mapMode === mode.id
                        ? 'bg-[#6B3A1E] text-white'
                        : 'text-[#5C4332] hover:text-[#2B1B12]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Warm Illustrated Architectural Map */}
            <div className="relative w-full flex-1 min-h-[290px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#E2D3C1] bg-[#FAF4EC]">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-full object-cover"
                role="img"
                aria-label="Map showing Kōhi & Skov at 404 Willow & Bean Alley near Maple Park and Central Tram Stop"
              >
                {/* Warm Cream Background */}
                <rect width="640" height="360" fill="#F5ECE0" />

                {/* Maple Park Green Soft Block */}
                <rect x="34" y="34" width="170" height="120" rx="16" fill="#E3E6D5" stroke="#CBD2B8" strokeWidth="1.5" />
                <text x="119" y="96" textAnchor="middle" fill="#4A5A3E" fontSize="13" fontWeight="600" fontFamily="Manrope, sans-serif">
                  Maple Park
                </text>
                <text x="119" y="114" textAnchor="middle" fill="#68785B" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Sunny Lawn
                </text>

                {/* City Blocks */}
                <rect x="240" y="34" width="160" height="110" rx="12" fill="#FFFDF9" stroke="#E2D3C1" strokeWidth="1.5" />
                <rect x="435" y="34" width="170" height="110" rx="12" fill="#FFFDF9" stroke="#E2D3C1" strokeWidth="1.5" />
                <rect x="34" y="195" width="170" height="130" rx="12" fill="#FFFDF9" stroke="#E2D3C1" strokeWidth="1.5" />
                <rect x="435" y="195" width="170" height="130" rx="12" fill="#FFFDF9" stroke="#E2D3C1" strokeWidth="1.5" />

                {/* Roads */}
                <line x1="0" y1="170" x2="640" y2="170" stroke="#E2D3C1" strokeWidth="26" />
                <line x1="0" y1="170" x2="640" y2="170" stroke="#FFFDF9" strokeWidth="20" />
                <line x1="222" y1="0" x2="222" y2="360" stroke="#E2D3C1" strokeWidth="22" />
                <line x1="222" y1="0" x2="222" y2="360" stroke="#FFFDF9" strokeWidth="16" />
                <line x1="418" y1="0" x2="418" y2="360" stroke="#E2D3C1" strokeWidth="22" />
                <line x1="418" y1="0" x2="418" y2="360" stroke="#FFFDF9" strokeWidth="16" />

                {/* Street Labels */}
                <text x="518" y="174" textAnchor="middle" fill="#7D614D" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  WILLOW &amp; BEAN ALLEY
                </text>
                <text x="115" y="174" textAnchor="middle" fill="#7D614D" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  MARKET STREET
                </text>

                {/* Highlighted Route Path based on Map Mode */}
                {mapMode === 'walk' && (
                  <path
                    d="M 119 154 L 119 170 L 320 170 L 320 220"
                    fill="none"
                    stroke="#6B3A1E"
                    strokeWidth="3.5"
                    strokeDasharray="6 5"
                  />
                )}
                {mapMode === 'tram' && (
                  <path
                    d="M 520 170 L 320 170 L 320 220"
                    fill="none"
                    stroke="#256D4A"
                    strokeWidth="3.5"
                    strokeDasharray="6 5"
                  />
                )}
                {mapMode === 'park' && (
                  <path
                    d="M 418 285 L 320 285 L 320 240"
                    fill="none"
                    stroke="#A86434"
                    strokeWidth="3.5"
                    strokeDasharray="6 5"
                  />
                )}

                {/* Tram Stop Pin */}
                <g transform="translate(520, 170)">
                  <circle r="11" fill="#256D4A" />
                  <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Manrope, sans-serif">
                    T
                  </text>
                  <rect x="-46" y="-32" width="92" height="18" rx="6" fill="#2B1B12" />
                  <text y="-20" textAnchor="middle" fill="#FFFDF9" fontSize="9.5" fontFamily="Manrope, sans-serif">
                    Tram 4 · 2m Walk
                  </text>
                </g>

                {/* Parking Lot Pin */}
                <g transform="translate(418, 285)">
                  <circle r="11" fill="#A86434" />
                  <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Manrope, sans-serif">
                    P
                  </text>
                  <rect x="16" y="-10" width="96" height="20" rx="6" fill="#FFFDF9" stroke="#E2D3C1" />
                  <text x="64" y="4" textAnchor="middle" fill="#2B1B12" fontSize="9.5" fontFamily="Manrope, sans-serif">
                    Alley Bike &amp; Lot
                  </text>
                </g>

                {/* Main Cafe Block & Marker */}
                <rect x="240" y="195" width="160" height="130" rx="14" fill="#F2E7D8" stroke="#6B3A1E" strokeWidth="2" />
                <g transform="translate(320, 232)">
                  <circle r="18" fill="#6B3A1E" />
                  <circle r="7" fill="#FAF4EC" />
                </g>
                <text x="320" y="274" textAnchor="middle" fill="#2B1B12" fontSize="15" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
                  Kōhi &amp; Skov
                </text>
                <text x="320" y="294" textAnchor="middle" fill="#5C4332" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                  404 Willow &amp; Bean
                </text>
              </svg>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5C4332]">
              <span>
                {mapMode === 'walk' && '2-minute stroll straight across Maple Park lawn.'}
                {mapMode === 'tram' && 'Step off Tram Line 4 at Central Stop — 90 meters west.'}
                {mapMode === 'park' && 'Covered bicycle racks out front & small visitor lot behind.'}
              </span>
              <a
                href={`https://wa.me/${WHATSAPP_BOOKING_PHONE}?text=${encodeURIComponent('Hi Kōhi & Skov! Could you share quick directions to the cafe?')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#6B3A1E] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Ask Host on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PHOTO LIGHTBOX MODAL ================= */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B12]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#FAF4EC] border border-[#E2D3C1] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full bg-[#F2E7D8]">
              <ResilientImage
                src={lightboxPhoto.image}
                alt={lightboxPhoto.alt}
                fallbackLabel={lightboxPhoto.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex items-start justify-between gap-4 bg-[#FFFDF9] border-t border-[#E2D3C1]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A86434]">
                  {lightboxPhoto.tag}
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#2B1B12] mt-0.5">
                  {lightboxPhoto.title}
                </h3>
                <p className="text-sm text-[#5C4332] mt-1">{lightboxPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E2D3C1] bg-[#FAF4EC] flex items-center justify-center text-[#2B1B12] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
