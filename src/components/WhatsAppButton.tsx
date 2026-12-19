import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, WHATSAPP_NUMBER_HREF } from '../data/catalog';

export function WhatsAppButton() {
  const [showCard, setShowCard] = useState(false);

  const chatHref = `${WHATSAPP_NUMBER_HREF}?text=${encodeURIComponent(
    'Assalam-o-Alaikum Anaviya Jewellers, I would like to inquire about your jewellery collection.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showCard && (
        <div
          role="dialog"
          aria-label="WhatsApp customer support"
          className="animate-modal-in w-64 overflow-hidden rounded-sm border border-[#E3D7C7] bg-[#FAF6EF] shadow-xl"
        >
          <div className="flex items-center justify-between bg-[#1DA851] px-4 py-2.5 text-white">
            <span className="text-sm font-semibold">WhatsApp Orders</span>
            <button
              type="button"
              onClick={() => setShowCard(false)}
              aria-label="Close WhatsApp popup"
              className="rounded-sm p-0.5 text-white/90 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="p-4 text-xs leading-relaxed text-[#4A3326]">
            <p className="font-medium text-[#2B1B12]">Need help choosing a bridal set or size?</p>
            <p className="mt-1 tabular-nums text-[#6E5445]">Call / WhatsApp: {CONTACT_PHONE_DISPLAY}</p>
            <a
              href={chatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-sm bg-[#25D366] text-xs font-semibold text-[#112A1A] transition-colors hover:bg-[#20BD5A]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Chat</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowCard((prev) => !prev)}
        aria-label="Chat with Anaviya Jewellers on WhatsApp"
        aria-expanded={showCard}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#20BD5A] focus-visible:ring-2 focus-visible:ring-[#2B1B12] sm:h-14 sm:w-14"
      >
        <svg
          className="h-7 w-7 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.38-.14-.2-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
      </button>
    </div>
  );
}
