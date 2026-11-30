import { useState, FormEvent } from 'react';
import { X } from 'lucide-react';

interface PrivateEventsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function PrivateEventsModal({ isOpen, onClose, onNotify }: PrivateEventsModalProps) {
  const [eventType, setEventType] = useState<'cupping' | 'gathering' | 'popup'>('cupping');
  const [guestCount, setGuestCount] = useState('25');
  const [date, setDate] = useState('2026-12-12');
  const [contactEmail, setContactEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactEmail.includes('@')) {
      onNotify('Please enter a valid organizer email address.');
      return;
    }
    setSubmitted(true);
    onNotify('Thanks! Our cafe team got your gathering note and will reply soon.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B12]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Private Gatherings and Coffee Tastings"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#FAF4EC] border border-[#E2D3C1] overflow-hidden">
        <div className="px-6 py-4 bg-[#FFFDF9] border-b border-[#E2D3C1] flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A86434]">
              After Hours · Kōhi &amp; Skov
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#2B1B12]">
              Cozy Evening Gatherings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E2D3C1] bg-[#FAF4EC] flex items-center justify-center text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#6B3A1E] text-center flex flex-col items-center gap-3">
              <h3 className="font-editorial text-xl font-semibold text-[#2B1B12]">
                We&apos;ve Got Your Request!
              </h3>
              <p className="text-sm text-[#5C4332]">
                We noted a spot for {guestCount} friends on {date}. We&apos;ll send a friendly
                note back to {contactEmail} within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B3A1E] text-white text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <p className="text-sm text-[#5C4332] leading-relaxed">
                Host warm coffee tastings, birthday brunches, or creative nights in our dining room
                after 19:00.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'cupping' as const, label: 'Coffee Tasting' },
                  { id: 'gathering' as const, label: 'Evening Social' },
                  { id: 'popup' as const, label: 'Creative Meetup' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEventType(opt.id)}
                    className={`min-h-[44px] py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                      eventType === opt.id
                        ? 'bg-[#F5E6D3] border-[#6B3A1E] text-[#6B3A1E]'
                        : 'bg-[#FFFDF9] border-[#E2D3C1] text-[#5C4332]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#5C4332]">Estimated Guests</label>
                  <input
                    type="number"
                    min="8"
                    max="120"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#5C4332]">Preferred Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#5C4332]">Your Email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3 rounded-xl bg-[#6B3A1E] text-white text-sm font-semibold hover:bg-[#522B15] transition-colors cursor-pointer"
              >
                Send Event Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
