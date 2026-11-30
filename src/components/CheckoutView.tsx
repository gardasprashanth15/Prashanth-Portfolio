import { useState } from 'react';
import { Check, CheckCircle2, Circle, MapPin, Minus, Plus, Store, Truck } from 'lucide-react';
import { CAFE_PRODUCTS, CartItem } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface CheckoutViewProps {
  cartItems: CartItem[];
  fulfillmentMode: 'delivery' | 'pickup';
  promoCode: string;
  stampsCount: number;
  onFulfillmentModeChange: (mode: 'delivery' | 'pickup') => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onApplyPromoCode: (code: string) => void;
  onOpenBagDrawer: () => void;
  onReturnHome: () => void;
  onOrderDispatched: () => void;
  onNotify: (msg: string) => void;
}

type ProtocolOption = 'doorstep' | 'direct' | 'lobby';
type PaymentMethod = 'card' | 'klarna' | 'express';

const PROMO_DISCOUNTS: Record<string, number> = {
  RADICALBEANS: 0.15,
  MORNINGPAIR: 0.18,
  TEATIME15: 0.15,
  NEON10: 0.1,
};

export function CheckoutView({
  cartItems,
  fulfillmentMode,
  promoCode,
  stampsCount,
  onFulfillmentModeChange,
  onUpdateQuantity,
  onApplyPromoCode,
  onOpenBagDrawer,
  onReturnHome,
  onOrderDispatched,
  onNotify,
}: CheckoutViewProps) {
  const [streetAddress, setStreetAddress] = useState(
    '742 Evergreen Way, Floor 4 (Creative Suite)',
  );
  const [buzzerCode, setBuzzerCode] = useState('#9021 · Ring twice');
  const [phone, setPhone] = useState('+1 (555) 019-2849');
  const [protocol, setProtocol] = useState<ProtocolOption>('doorstep');
  const [baristaNote, setBaristaNote] = useState(
    'Extra oat microfoam and light cinnamon dust on the cortado, please.',
  );
  const [cryoPouchEnabled, setCryoPouchEnabled] = useState(true);
  const [ecoPackEnabled, setEcoPackEnabled] = useState(true);

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoStatus, setPromoStatus] = useState<'idle' | 'checking' | 'applied' | 'invalid'>(
    promoCode && PROMO_DISCOUNTS[promoCode.toUpperCase()] ? 'applied' : 'idle',
  );

  const [tipType, setTipType] = useState<'15' | '20' | '25' | 'custom'>('20');
  const [customTipValue, setCustomTipValue] = useState('4.00');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const [cardName, setCardName] = useState('Alex Chen');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 9842');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvc, setCardCvc] = useState('384');

  const [isEditingBag, setIsEditingBag] = useState(false);
  const [dispatchState, setDispatchState] = useState<'idle' | 'dispatching' | 'placed'>('idle');
  const [orderNumber, setOrderNumber] = useState('KS-9042');

  const lineItems = cartItems
    .map((item) => {
      const product = CAFE_PRODUCTS.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((entry): entry is { product: (typeof CAFE_PRODUCTS)[number]; quantity: number } =>
      Boolean(entry),
    );

  const totalItemsCount = lineItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = lineItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const deliveryFee =
    fulfillmentMode === 'pickup' || subtotal === 0 || subtotal >= 30 ? 0 : 2.5;

  const tipAmount =
    subtotal === 0
      ? 0
      : tipType === 'custom'
        ? Math.max(0, parseFloat(customTipValue) || 0)
        : subtotal * (Number(tipType) / 100);

  const activePromoKey = promoCode.trim().toUpperCase();
  const discountRate = PROMO_DISCOUNTS[activePromoKey] ?? 0;
  const discountAmount = subtotal * discountRate;
  const grandTotal = Math.max(0, subtotal + deliveryFee + tipAmount - discountAmount);

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    setPromoStatus('checking');
    window.setTimeout(() => {
      if (!normalized) {
        onApplyPromoCode('');
        setPromoStatus('idle');
        onNotify('Promo code cleared.');
        return;
      }
      if (PROMO_DISCOUNTS[normalized]) {
        onApplyPromoCode(normalized);
        setPromoStatus('applied');
        onNotify(
          `Code '${normalized}' applied (${Math.round(PROMO_DISCOUNTS[normalized] * 100)}% off).`,
        );
      } else {
        setPromoStatus('invalid');
        onNotify("Try 'MORNINGPAIR', 'TEATIME15', or 'RADICALBEANS'.");
      }
    }, 300);
  };

  const handleDispatchOrder = () => {
    if (lineItems.length === 0) {
      onNotify('Your bag is empty. Add an item from the menu first.');
      return;
    }
    if (fulfillmentMode === 'delivery' && !streetAddress.trim()) {
      onNotify('Please enter a delivery street address.');
      return;
    }
    setDispatchState('dispatching');
    const newOrderNum = `KS-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(newOrderNum);
    window.setTimeout(() => {
      setDispatchState('placed');
      onOrderDispatched();
      onNotify(`Order #${newOrderNum} confirmed! Mia & Kai are preparing it now.`);
    }, 800);
  };

  const tipRate15 = (subtotal * 0.15).toFixed(2);
  const tipRate20 = (subtotal * 0.2).toFixed(2);
  const tipRate25 = (subtotal * 0.25).toFixed(2);

  return (
    <div className="flex flex-col w-full">
      {/* Top Bar: Breadcrumb & Mode Switch */}
      <section className="w-full border-b border-[#E2D3C1] bg-[#F2E7D8]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Checkout Progress"
              className="flex items-center gap-2 text-xs font-medium text-[#5C4332]"
            >
              <button
                type="button"
                onClick={onOpenBagDrawer}
                className="hover:text-[#2B1B12] underline underline-offset-4 cursor-pointer tabular-nums min-h-[36px]"
              >
                Bag ({totalItemsCount})
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#2B1B12]">Fulfillment &amp; Payment</span>
              <span aria-hidden="true">/</span>
              <span className={dispatchState === 'placed' ? 'text-[#6B3A1E] font-semibold' : ''}>
                Barista Dispatch
              </span>
            </nav>

            <span className="font-mono text-xs text-[#6B3A1E]">
              {fulfillmentMode === 'delivery'
                ? 'Courier Ready · Est. 18–24 mins'
                : 'Counter Pickup · Ready in 7 mins'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onFulfillmentModeChange('delivery')}
              className={`min-h-[68px] flex items-center justify-between p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                fulfillmentMode === 'delivery'
                  ? 'bg-[#FFFDF9] border-[#6B3A1E]'
                  : 'bg-[#FAF4EC] border-[#E2D3C1] hover:border-[#6B3A1E]/50'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    fulfillmentMode === 'delivery'
                      ? 'bg-[#F5E6D3] text-[#6B3A1E]'
                      : 'bg-[#F2E7D8] text-[#5C4332]'
                  }`}
                >
                  <Truck className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="font-editorial text-base font-semibold text-[#2B1B12]">
                    Warm Local Delivery
                  </p>
                  <p className="text-xs text-[#5C4332]">
                    Est. 18–25 mins · Thermal insulated bags
                  </p>
                </div>
              </div>
              {fulfillmentMode === 'delivery' ? (
                <CheckCircle2 className="w-5 h-5 text-[#6B3A1E] shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-[#E2D3C1] shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onFulfillmentModeChange('pickup')}
              className={`min-h-[68px] flex items-center justify-between p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                fulfillmentMode === 'pickup'
                  ? 'bg-[#FFFDF9] border-[#6B3A1E]'
                  : 'bg-[#FAF4EC] border-[#E2D3C1] hover:border-[#6B3A1E]/50'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    fulfillmentMode === 'pickup'
                      ? 'bg-[#F5E6D3] text-[#6B3A1E]'
                      : 'bg-[#F2E7D8] text-[#5C4332]'
                  }`}
                >
                  <Store className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="font-editorial text-base font-semibold text-[#2B1B12]">
                    Friendly Counter Pickup
                  </p>
                  <p className="text-xs text-[#5C4332]">
                    Ready in 7 mins · 404 Willow &amp; Bean Alley
                  </p>
                </div>
              </div>
              {fulfillmentMode === 'pickup' ? (
                <CheckCircle2 className="w-5 h-5 text-[#6B3A1E] shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-[#E2D3C1] shrink-0" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main 2-Column Checkout Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {dispatchState === 'placed' && (
              <div className="p-6 rounded-2xl bg-[#F5E6D3] border border-[#6B3A1E] flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B3A1E]">
                    Order #{orderNumber} Confirmed
                  </span>
                  <span className="font-mono text-xs text-[#2B1B12]">
                    {fulfillmentMode === 'delivery' ? 'Est. Arrival: 18 mins' : 'Ready in 7 mins'}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[#2B1B12]">
                  Your drinks are on the bar with Mia &amp; Kai!
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1]">
                    <p className="font-semibold text-[#6B3A1E]">01. Dialing &amp; Tamping</p>
                    <p className="text-[#5C4332] mt-0.5">Active now</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1]">
                    <p className="font-semibold text-[#2B1B12]">02. Thermal Wrap</p>
                    <p className="text-[#5C4332] mt-0.5">Up next</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1]">
                    <p className="font-semibold text-[#2B1B12]">
                      03. {fulfillmentMode === 'delivery' ? 'Courier En Route' : 'Pickup Counter'}
                    </p>
                    <p className="text-[#5C4332] mt-0.5">Pending</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setDispatchState('idle')}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-xs font-semibold text-[#2B1B12] cursor-pointer"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={onReturnHome}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold cursor-pointer"
                  >
                    Back to Menu
                  </button>
                </div>
              </div>
            )}

            {/* 1. Location & Barista Note */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#A86434]" />
                  <h2 className="font-editorial text-xl font-semibold text-[#2B1B12]">
                    {fulfillmentMode === 'delivery'
                      ? '1. Where should we deliver?'
                      : '1. Counter Pickup Details'}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#7D614D]">
                  {fulfillmentMode === 'delivery' ? 'Zone 01 · District 7' : 'Counter A'}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {fulfillmentMode === 'delivery' ? (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-[#5C4332]">
                        Street Address &amp; Suite
                      </label>
                      <input
                        type="text"
                        value={streetAddress}
                        onChange={(e) => setStreetAddress(e.target.value)}
                        placeholder="Enter street and unit number..."
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-[#5C4332]">
                          Buzzer / Door Code
                        </label>
                        <input
                          type="text"
                          value={buzzerCode}
                          onChange={(e) => setBuzzerCode(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-[#5C4332]">
                          Mobile Number (Courier SMS)
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <span className="text-xs font-semibold text-[#5C4332]">Drop-off Method</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          { id: 'doorstep' as const, label: 'Leave at Door' },
                          { id: 'direct' as const, label: 'Hand Directly' },
                          { id: 'lobby' as const, label: 'Lobby Reception' },
                        ].map((option) => {
                          const isSelected = protocol === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setProtocol(option.id)}
                              className={`min-h-[44px] px-3 py-2.5 rounded-xl border text-xs font-medium text-center transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#F5E6D3] border-[#6B3A1E] text-[#6B3A1E] font-semibold'
                                  : 'bg-[#FAF4EC] border-[#E2D3C1] text-[#5C4332] hover:border-[#6B3A1E]/50'
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-4 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#2B1B12]">
                        Kōhi &amp; Skov · 404 Willow &amp; Bean Alley
                      </p>
                      <p className="text-xs text-[#5C4332] mt-0.5">
                        Grab your order right at the warm oak pickup shelf by the door.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#6B3A1E] font-semibold">
                      Ready in 7 mins
                    </span>
                  </div>
                )}

                <div className="flex flex-col gap-1.5 pt-1">
                  <label className="text-xs font-semibold text-[#5C4332]">
                    Note for the Barista &amp; Kitchen
                  </label>
                  <input
                    type="text"
                    value={baristaNote}
                    onChange={(e) => setBaristaNote(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Packaging & Utensils */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-editorial text-xl font-semibold text-[#2B1B12]">
                  2. Cozy Packaging &amp; Utensils
                </h2>
                <span className="font-mono text-xs text-[#6B3A1E]">Complimentary</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setCryoPouchEnabled((prev) => !prev)}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    cryoPouchEnabled
                      ? 'bg-[#F5E6D3]/60 border-[#6B3A1E]'
                      : 'bg-[#FAF4EC] border-[#E2D3C1]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#2B1B12]">
                        Thermal Keeps-Warm Sleeve
                      </span>
                      {cryoPouchEnabled && <Check className="w-4 h-4 text-[#6B3A1E]" />}
                    </div>
                    <p className="text-xs text-[#5C4332] leading-relaxed">
                      Keeps hot coffees steamy and iced drinks frosty all the way to your door.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#6B3A1E]">
                    {cryoPouchEnabled ? 'Included · $0.00' : 'Not requested'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setEcoPackEnabled((prev) => !prev)}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    ecoPackEnabled
                      ? 'bg-[#F5E6D3]/60 border-[#6B3A1E]'
                      : 'bg-[#FAF4EC] border-[#E2D3C1]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#2B1B12]">
                        Agave Straw &amp; Napkins
                      </span>
                      {ecoPackEnabled && <Check className="w-4 h-4 text-[#6B3A1E]" />}
                    </div>
                    <p className="text-xs text-[#5C4332] leading-relaxed">
                      Compostable agave fiber straw and unbleached bamboo paper napkins.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#6B3A1E]">
                    {ecoPackEnabled ? 'Included · Earth-Friendly' : 'Skipped'}
                  </span>
                </button>
              </div>
            </div>

            {/* 3. Loyalty & Promo */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-editorial text-xl font-semibold text-[#2B1B12]">
                  3. Cafe Stamp Card &amp; Offer Code
                </h2>
                <span className="font-mono text-xs text-[#5C4332] tabular-nums">
                  {stampsCount} / 10 Stamps
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try RADICALBEANS or MORNINGPAIR"
                    className="w-full min-h-[44px] uppercase font-mono text-xs px-3.5 py-2.5 pr-28 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                  />
                  {promoStatus === 'applied' && discountRate > 0 && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] font-semibold text-[#6B3A1E]">
                      -{Math.round(discountRate * 100)}% Active
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold hover:bg-[#522B15] transition-colors shrink-0 cursor-pointer"
                >
                  {promoStatus === 'checking' ? 'Checking...' : 'Apply Code'}
                </button>
              </div>
              {promoStatus === 'invalid' && (
                <p className="text-xs text-[#A86434] mt-2">
                  Code not recognized. Try MORNINGPAIR, TEATIME15, or RADICALBEANS!
                </p>
              )}
            </div>

            {/* 4. Barista Tip & Payment */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
              <div className="flex items-center justify-between gap-2 mb-5">
                <h2 className="font-editorial text-xl font-semibold text-[#2B1B12]">
                  4. Barista Tip &amp; Payment
                </h2>
                <span className="text-xs text-[#7D614D]">100% goes to our team</span>
              </div>

              <div className="mb-6">
                <p className="text-xs font-semibold text-[#5C4332] mb-2">Say Thanks to the Baristas</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: '15' as const, label: `15% · $${tipRate15}` },
                    { id: '20' as const, label: `20% · $${tipRate20}` },
                    { id: '25' as const, label: `25% · $${tipRate25}` },
                    { id: 'custom' as const, label: 'Custom' },
                  ].map((option) => {
                    const isSelected = tipType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTipType(option.id)}
                        className={`min-h-[44px] py-2.5 px-3 rounded-xl border text-xs font-mono font-medium transition-colors cursor-pointer tabular-nums ${
                          isSelected
                            ? 'bg-[#6B3A1E] border-[#6B3A1E] text-white'
                            : 'bg-[#FAF4EC] border-[#E2D3C1] text-[#2B1B12] hover:border-[#6B3A1E]/50'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                {tipType === 'custom' && (
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs text-[#5C4332]">Amount ($):</span>
                    <input
                      type="number"
                      min="0"
                      step="0.50"
                      value={customTipValue}
                      onChange={(e) => setCustomTipValue(e.target.value)}
                      className="w-24 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] font-mono text-xs"
                    />
                  </div>
                )}
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { id: 'card' as const, label: 'Credit Card' },
                  { id: 'klarna' as const, label: 'Klarna (4x)' },
                  { id: 'express' as const, label: 'Apple / GPay' },
                ].map((tab) => {
                  const isActive = paymentMethod === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPaymentMethod(tab.id)}
                      className={`min-h-[44px] py-2.5 px-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F2E7D8] border-[#6B3A1E] text-[#2B1B12]'
                          : 'bg-[#FFFDF9] border-[#E2D3C1] text-[#5C4332] hover:text-[#2B1B12]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Cardholder Name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] font-mono text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                    />
                  </div>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] font-mono text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                  />
                  <input
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    placeholder="CVC"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] font-mono text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
                  />
                </div>
              )}

              {paymentMethod === 'klarna' && (
                <div className="p-4 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#2B1B12]">4 interest-free payments</p>
                    <p className="text-xs text-[#5C4332]">
                      ${(grandTotal / 4).toFixed(2)} due today, then every two weeks.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#6B3A1E] tabular-nums">
                    ${(grandTotal / 4).toFixed(2)} × 4
                  </span>
                </div>
              )}

              {paymentMethod === 'express' && (
                <div className="p-4 rounded-xl bg-[#FAF4EC] border border-[#E2D3C1] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#2B1B12]">Express Wallet Checkout</p>
                    <p className="text-xs text-[#5C4332]">
                      Instant checkout via Apple Pay or Google Pay upon placing order.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#6B3A1E]">Ready</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Order Summary (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-5">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
              <div className="flex items-center justify-between pb-4 border-b border-[#E2D3C1] mb-4">
                <h3 className="font-editorial text-xl font-semibold text-[#2B1B12]">
                  Order Summary ({totalItemsCount})
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEditingBag((prev) => !prev)}
                  className="text-xs font-semibold text-[#6B3A1E] hover:underline cursor-pointer min-h-[36px]"
                >
                  {isEditingBag ? 'Done' : 'Edit Items'}
                </button>
              </div>

              {lineItems.length === 0 ? (
                <div className="py-8 text-center flex flex-col items-center gap-3">
                  <p className="text-sm font-medium text-[#5C4332]">Your bag is currently empty.</p>
                  <button
                    type="button"
                    onClick={onReturnHome}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold cursor-pointer"
                  >
                    Browse Cafe Menu
                  </button>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-[#EFE3D4] mb-4">
                  {lineItems.map(({ product, quantity }) => (
                    <div key={product.id} className="py-3.5 flex items-start gap-3.5">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F2E7D8] border border-[#E2D3C1] shrink-0">
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt || product.name}
                          roastProfile={product.roastProfile}
                          categoryLabel={product.categoryLabel}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#2B1B12] leading-snug truncate">
                            {product.name}
                          </h4>
                          <span className="font-mono text-sm font-semibold text-[#2B1B12] shrink-0 tabular-nums">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-[#7D614D] mt-0.5 truncate">
                          {product.defaultOptions.join(' · ')}
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          {isEditingBag ? (
                            <div className="inline-flex items-center gap-2 border border-[#E2D3C1] rounded-lg px-2 py-0.5 bg-[#FAF4EC]">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${product.name}`}
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                className="p-1 text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-mono text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${product.name}`}
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                className="p-1 text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <span className="font-mono text-xs text-[#5C4332] tabular-nums">
                              Qty {quantity}
                            </span>
                          )}
                          <span className="font-mono text-[11px] text-[#6B3A1E]">
                            {product.prepStatus}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals */}
              <div className="pt-4 border-t border-[#E2D3C1] flex flex-col gap-2 text-sm">
                <div className="flex justify-between text-[#5C4332]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums text-[#2B1B12]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C4332]">
                  <span>
                    {fulfillmentMode === 'delivery' ? 'Local Courier' : 'Counter Pickup'}
                  </span>
                  <span className="font-mono tabular-nums text-[#6B3A1E]">
                    {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C4332]">
                  <span>Barista Tip ({tipType === 'custom' ? 'Custom' : `${tipType}%`})</span>
                  <span className="font-mono tabular-nums text-[#2B1B12]">
                    ${tipAmount.toFixed(2)}
                  </span>
                </div>
                {discountRate > 0 && (
                  <div className="flex justify-between text-[#A86434]">
                    <span>
                      Code {activePromoKey} (-{Math.round(discountRate * 100)}%)
                    </span>
                    <span className="font-mono tabular-nums">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex items-baseline justify-between pt-3 mt-1 border-t border-[#E2D3C1]">
                  <span className="font-editorial text-lg font-semibold text-[#2B1B12]">
                    Total Due
                  </span>
                  <span className="font-mono text-2xl font-semibold text-[#2B1B12] tabular-nums">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDispatchOrder}
                disabled={dispatchState === 'dispatching'}
                className="w-full min-h-[48px] mt-5 py-3.5 px-5 rounded-xl bg-[#6B3A1E] text-white text-sm font-semibold hover:bg-[#522B15] transition-colors cursor-pointer tabular-nums"
              >
                {dispatchState === 'dispatching'
                  ? 'Sending to Espresso Bar...'
                  : dispatchState === 'placed'
                    ? `Order #${orderNumber} Confirmed`
                    : `Place Order · $${grandTotal.toFixed(2)}`}
              </button>

              <p className="text-[11px] text-[#7D614D] text-center mt-3">
                Insulated spill-proof sleeves · Freshly roasted &amp; baked daily
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F2E7D8] border border-[#E2D3C1]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B3A1E]">
                On Bar Right Now · Mia &amp; Kai
              </p>
              <p className="text-xs text-[#2B1B12] mt-1 leading-relaxed">
                Pulling sweet Ethiopian espresso and pulling warm almond croissants from the oven!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
