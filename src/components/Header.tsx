import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CafeCategory } from '../data/cafeData';

export type ActiveView = 'home' | 'checkout';

interface HeaderProps {
  activeView: ActiveView;
  activeNavSection: string;
  cartCount: number;
  onNavigateHome: (sectionId?: string, filter?: CafeCategory | 'all') => void;
  onNavigateCheckout: (mode?: 'delivery' | 'pickup') => void;
  onOpenBag: () => void;
}

export function Header({
  activeView,
  activeNavSection,
  cartCount,
  onNavigateHome,
  onNavigateCheckout,
  onOpenBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    onClick: () => void;
  }[] = [
    {
      id: 'offers',
      label: "Today's Offers",
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateHome('offers');
      },
    },
    {
      id: 'menu',
      label: 'Menu',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateHome('catalog', 'all');
      },
    },
    {
      id: 'gallery',
      label: 'Gallery',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateHome('gallery');
      },
    },
    {
      id: 'reviews',
      label: 'Reviews',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateHome('reviews');
      },
    },
    {
      id: 'visit',
      label: 'Visit & Map',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateHome('visit');
      },
    },
  ];

  return (
    <header className="sticky top-0 w-full z-40 bg-[#FAF4EC]/95 backdrop-blur-sm border-b border-[#E2D3C1]">
      <div className="max-w-7xl mx-auto h-14 sm:h-16 px-4 sm:px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHome('top', 'all');
          }}
          className="font-editorial text-xl font-semibold tracking-tight text-[#2B1B12] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#6B3A1E] transition-colors min-h-[44px] flex items-center"
        >
          Kōhi &amp; Skov
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#5C4332]"
        >
          {navItems.map((item) => {
            const isActive = activeView === 'home' && activeNavSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={item.onClick}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#2B1B12] border-[#6B3A1E] font-semibold'
                    : 'border-transparent hover:text-[#2B1B12] hover:border-[#E2D3C1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="min-h-[40px] sm:min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold tracking-wide hover:bg-[#522B15] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            <span>Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-[#E2D3C1] bg-[#FFFDF9] text-[#2B1B12] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2D3C1] bg-[#FAF4EC] px-4 py-3 flex flex-col gap-1.5">
          {navItems.map((item) => {
            const isActive = activeView === 'home' && activeNavSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F5E6D3] text-[#6B3A1E] font-semibold'
                    : 'text-[#5C4332] hover:bg-[#F2E7D8] hover:text-[#2B1B12]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateCheckout('delivery');
            }}
            className="w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#6B3A1E] bg-[#F2E7D8] cursor-pointer mt-1"
          >
            Delivery &amp; Pickup Checkout
          </button>
        </div>
      )}
    </header>
  );
}
