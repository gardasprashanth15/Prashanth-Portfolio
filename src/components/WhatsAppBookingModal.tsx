import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_BOOKING_PHONE } from '../data/cafeData';

interface WhatsAppBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const TIME_SLOTS = ['09:00 AM', '11:00 AM', '01:30 PM', '04:00 PM', '06:30 PM'];
const SEATING_AREAS = ['Sunlit Window Booth', 'Quiet Corner Table', 'Dog-Friendly Patio', 'Espresso Bar'];

export function WhatsAppBookingModal({
  isOpen,
  onClose,
  onNotify,
}: WhatsAppBookingModalProps) {
  const [guestName, setGuestName] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');
  const [date, setDate] = useState('2026-11-30');
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [seatingArea, setSeatingArea] = useState('Sunlit Window Booth');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const friendlyMessage = `Hi Kōhi & Skov! I'd love to book a table for ${partySize} on ${date} at ${timeSlot} (${seatingArea}). Name: ${guestName.trim() || 'Guest'}${note.trim() ? `. Note: ${note.trim()}` : ''}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_BOOKING_PHONE}?text=${encodeURIComponent(friendlyMessage)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(friendlyMessage);
      setCopied(true);
      onNotify('Booking message copied — ready to paste in WhatsApp!');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify('Ready to send via WhatsApp!');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-[#2B1B12]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Table on WhatsApp"
    >
      <div className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#FAF4EC] border border-[#E2D3C1] overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#FFFDF9] border-b border-[#E2D3C1] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#256D4A] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A86434]">
                Quick Table Booking
              </p>
              <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#2B1B12]">
                Save a Cozy Table via WhatsApp
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close table booking"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-[#E2D3C1] bg-[#FAF4EC] flex items-center justify-center text-[#5C4332] hover:text-[#2B1B12] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-4">
          <p className="text-sm text-[#5C4332] leading-relaxed">
            Pick your spot below and send a quick WhatsApp message straight to our cafe host desk—we
            usually confirm within two minutes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="wa-guest-name" className="text-xs font-semibold text-[#5C4332]">
                Your Name
              </label>
              <input
                id="wa-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Samira"
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="wa-party-size" className="text-xs font-semibold text-[#5C4332]">
                Party Size
              </label>
              <select
                id="wa-party-size"
                value={partySize}
                onChange={(e) => setPartySize(e.target.value)}
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
              >
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5–6 Guests</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="wa-date" className="text-xs font-semibold text-[#5C4332]">
                Date
              </label>
              <input
                id="wa-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm text-[#2B1B12] focus:outline-none focus:border-[#6B3A1E]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5C4332]">Preferred Time</span>
              <div className="flex flex-wrap gap-1.5">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      timeSlot === slot
                        ? 'bg-[#6B3A1E] border-[#6B3A1E] text-white font-semibold'
                        : 'bg-[#FFFDF9] border-[#E2D3C1] text-[#5C4332] hover:border-[#6B3A1E]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#5C4332]">Seating Preference</span>
            <div className="grid grid-cols-2 gap-2">
              {SEATING_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setSeatingArea(area)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                    seatingArea === area
                      ? 'bg-[#F5E6D3] border-[#6B3A1E] text-[#6B3A1E]'
                      : 'bg-[#FFFDF9] border-[#E2D3C1] text-[#5C4332] hover:border-[#6B3A1E]'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="wa-note" className="text-xs font-semibold text-[#5C4332]">
              Anything extra? (Optional — e.g. stroller space, pastry hold)
            </label>
            <input
              id="wa-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Save two almond croissants for us!"
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-sm text-[#2B1B12] placeholder:text-[#7D614D] focus:outline-none focus:border-[#6B3A1E]"
            />
          </div>

          {/* Preview Message */}
          <div className="p-3.5 rounded-xl bg-[#F2E7D8] border border-[#E2D3C1] text-xs text-[#2B1B12] leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#7D614D] block mb-1">
              Message Preview
            </span>
            {friendlyMessage}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onNotify('Opening WhatsApp with your table details!')}
              className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#256D4A] hover:bg-[#1D573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFFDF9] border border-[#E2D3C1] text-[#2B1B12] text-xs font-semibold hover:border-[#6B3A1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-[#256D4A]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
