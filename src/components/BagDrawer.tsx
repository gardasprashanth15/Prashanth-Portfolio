import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { CAFE_PRODUCTS, CartItem } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onProceedToCheckout: () => void;
}

export function BagDrawer({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onProceedToCheckout,
}: BagDrawerProps) {
  if (!isOpen) return null;

  const lineItems = cartItems
    .map((item) => {
      const product = CAFE_PRODUCTS.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((entry): entry is { product: (typeof CAFE_PRODUCTS)[number]; quantity: number } =>
      Boolean(entry),
    );

  const subtotal = lineItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalCount = lineItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B1B12]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      <div className="w-full max-w-md bg-[#FAF4EC] h-full border-l border-[#E2D3C1] flex flex-col justify-between">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2D3C1] bg-[#FFFDF9] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#6B3A1E]" />
            <h2 className="font-editorial text-lg font-semibold text-[#2B1B12]">
              Your Cafe Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E2D3C1] bg-[#FAF4EC] flex items-center justify-center text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 flex flex-col gap-3">
          {lineItems.length === 0 ? (
            <div className="my-auto text-center p-8 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
              <p className="font-editorial text-lg font-semibold text-[#2B1B12] mb-1">
                Your bag is empty
              </p>
              <p className="text-sm text-[#5C4332]">
                Grab a morning espresso, warm croissant, or today&apos;s cafe deal from the menu.
              </p>
            </div>
          ) : (
            lineItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1] flex items-center gap-3.5"
              >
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
                  <h3 className="text-sm font-semibold text-[#2B1B12] truncate">{product.name}</h3>
                  <p className="font-mono text-xs text-[#5C4332] mt-0.5 tabular-nums">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                  <div className="inline-flex items-center gap-3 mt-2 border border-[#E2D3C1] rounded-xl px-2.5 py-1 bg-[#FAF4EC]">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, -1)}
                      aria-label={`Remove one ${product.name}`}
                      className="min-w-[28px] min-h-[28px] flex items-center justify-center text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-semibold tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, 1)}
                      aria-label={`Add one ${product.name}`}
                      className="min-w-[28px] min-h-[28px] flex items-center justify-center text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 border-t border-[#E2D3C1] bg-[#FFFDF9] flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-[#5C4332]">Subtotal</span>
            <span className="font-mono text-xl font-semibold text-[#2B1B12] tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <p className="text-xs text-[#6B3A1E] font-medium">
            {subtotal >= 30
              ? 'Free neighborhood courier delivery unlocked!'
              : `Add $${Math.max(0, 30 - subtotal).toFixed(2)} more for free courier delivery.`}
          </p>
          <button
            type="button"
            onClick={onProceedToCheckout}
            className="w-full min-h-[48px] py-3 rounded-xl bg-[#6B3A1E] text-white text-sm font-semibold hover:bg-[#522B15] transition-colors cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
