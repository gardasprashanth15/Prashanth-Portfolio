import { useState, FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { CafeCategory } from '../data/cafeData';

interface FooterProps {
  onNavigateHome: (sectionId?: string, filter?: CafeCategory | 'all') => void;
  onNavigateCheckout: (mode?: 'delivery' | 'pickup') => void;
  onApplyPromoCode: (code: string) => void;
  onOpenWhatsAppBooking: () => void;
  onOpenEvents: () => void;
  onOpenPassport: () => void;
  onNotify: (message: string) => void;
}

export function Footer({
  onNavigateHome,
  onNavigateCheckout,
  onApplyPromoCode,
  onOpenWhatsAppBooking,
  onOpenEvents,
  onOpenPassport,
  onNotify,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onNotify('Please enter a valid email address.');
      return;
    }
    setJoined(true);
    onNotify(`Welcome aboard! Sent our Tuesday roast notes to ${email}.`);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#F2E7D8] border-t border-[#E2D3C1] text-[#2B1B12]">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E2D3C1]">
          {/* Brand Column */}
          <div className="flex flex-col gap-3">
            <span className="font-editorial text-xl font-semibold tracking-tight text-[#2B1B12]">
              Kōhi &amp; Skov
            </span>
            <p className="text-sm text-[#5C4332] leading-relaxed max-w-xs">
              Your warm neighborhood corner for single-origin espresso, hand-whisked Kyoto matcha,
              and morning croissants in District 7.
            </p>
            <button
              type="button"
              onClick={onOpenWhatsAppBooking}
              className="mt-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#256D4A] text-white text-xs font-semibold hover:bg-[#1D573B] transition-colors w-fit cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book a Table on WhatsApp</span>
            </button>
          </div>

          {/* Cafe Location & Hours */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7D614D]">
              Cafe Location &amp; Hours
            </h3>
            <div className="text-sm text-[#5C4332] space-y-1.5">
              <p className="font-medium text-[#2B1B12]">404 Willow &amp; Bean Alley, District 7</p>
              <p>Mon – Fri · 06:30 – 19:00</p>
              <p>Sat – Sun · 07:30 – 21:00</p>
              <p className="text-[#6B3A1E] font-medium pt-1">
                Fresh pastries out of the oven at 5:30 AM
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7D614D]">
              Quick Links
            </h3>
            <ul className="text-sm text-[#5C4332] space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('offers')}
                  className="hover:text-[#2B1B12] transition-colors cursor-pointer"
                >
                  Today&apos;s Special Offers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('catalog', 'all')}
                  className="hover:text-[#2B1B12] transition-colors cursor-pointer"
                >
                  Full Menu &amp; Prices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('gallery')}
                  className="hover:text-[#2B1B12] transition-colors cursor-pointer"
                >
                  Photo Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPassport}
                  className="hover:text-[#2B1B12] transition-colors cursor-pointer"
                >
                  Loyalty Stamp Passport
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenEvents}
                  className="hover:text-[#2B1B12] transition-colors cursor-pointer"
                >
                  Private Gatherings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCheckout('delivery')}
                  className="hover:text-[#2B1B12] transition-colors cursor-pointer"
                >
                  Order Delivery / Pickup
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7D614D]">
              Friendly Roast Letters
            </h3>
            <p className="text-sm text-[#5C4332]">
              Say hi once a week for fresh roast drops and seasonal pastry previews.
            </p>
            <form onSubmit={handleJoinSubmit} className="flex gap-2 pt-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold hover:bg-[#522B15] transition-colors shrink-0 cursor-pointer"
              >
                {joined ? 'Joined' : 'Join'}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7D614D]">
          <p>© 2026 Kōhi &amp; Skov Cafe &amp; Roastery. Made warmly in District 7.</p>
          <button
            type="button"
            onClick={() => {
              onApplyPromoCode('RADICALBEANS');
              onNotify("Applied 15% welcome code 'RADICALBEANS' to your bag!");
            }}
            className="font-mono text-[#5C4332] hover:text-[#6B3A1E] underline underline-offset-4 cursor-pointer min-h-[40px]"
          >
            Welcome code: RADICALBEANS (15% off)
          </button>
        </div>
      </div>
    </footer>
  );
}
