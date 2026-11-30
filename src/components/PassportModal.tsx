import { X } from 'lucide-react';

interface PassportModalProps {
  isOpen: boolean;
  stampsCount: number;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function PassportModal({
  isOpen,
  stampsCount,
  onClose,
  onNotify,
}: PassportModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B12]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Roastery Passport"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FAF4EC] border border-[#E2D3C1] overflow-hidden">
        <div className="px-6 py-4 bg-[#FFFDF9] border-b border-[#E2D3C1] flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A86434]">
              Friendly Regulars Card
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#2B1B12]">
              Cafe Stamp Passport
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close passport modal"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E2D3C1] bg-[#FAF4EC] flex items-center justify-center text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#E2D3C1]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-[#2B1B12]">Alex Chen · District 7</span>
              <span className="font-mono text-xs font-semibold text-[#6B3A1E] tabular-nums">
                {stampsCount} / 10 Stamps
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-4">
              {Array.from({ length: 10 }, (_, idx) => {
                const num = idx + 1;
                const isStamped = num <= stampsCount;
                const isFree = num === 10;
                return (
                  <div
                    key={num}
                    className={`h-10 rounded-xl border flex items-center justify-center font-mono text-xs ${
                      isFree
                        ? 'border-[#A86434] bg-[#F9EFE2] text-[#A86434] font-semibold'
                        : isStamped
                          ? 'border-[#6B3A1E] bg-[#6B3A1E] text-white font-semibold'
                          : 'border-dashed border-[#E2D3C1] bg-[#FAF4EC] text-[#7D614D]'
                    }`}
                  >
                    {isFree ? 'Free' : isStamped ? '✓' : num}
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-[#5C4332] leading-relaxed">
              {stampsCount >= 10
                ? 'Your 10th coffee or matcha is on the house! Show this card on your next order.'
                : `Just ${10 - stampsCount} more coffees until your free treat on the house.`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onNotify('Cafe Stamp Passport saved to your digital wallet!');
              onClose();
            }}
            className="w-full min-h-[48px] py-3 rounded-xl bg-[#6B3A1E] text-white text-sm font-semibold hover:bg-[#522B15] transition-colors cursor-pointer"
          >
            Save to Digital Wallet
          </button>
        </div>
      </div>
    </div>
  );
}
