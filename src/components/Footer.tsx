import { MessageCircle } from 'lucide-react';
import {
  BRAND_INFO,
  buildOrderSummaryText,
  buildWhatsAppUrl,
  type CartItem,
} from '../data/catalog';

interface FooterProps {
  cartItems: CartItem[];
}

export function Footer({ cartItems }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(buildOrderSummaryText(cartItems, '', ''));

  return (
    <footer
      id="contacto"
      className="border-t border-[#E4DFDA] bg-[#EFECE8]/55 mt-10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-col items-center text-center">
        <img
          src={BRAND_INFO.logoUrl}
          alt={BRAND_INFO.name}
          referrerPolicy="no-referrer"
          className="h-20 sm:h-24 w-auto object-contain mix-blend-multiply mb-5"
        />

        <p className="text-sm text-[#261D22] font-medium">
          {BRAND_INFO.schedule}
        </p>
        <p className="text-xs sm:text-sm text-[#665B61] mt-1 max-w-md">
          {BRAND_INFO.leadTimeNote}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp {BRAND_INFO.whatsappDisplay}</span>
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E4DFDA] w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#665B61]">
          <p>
            © {year} {BRAND_INFO.name} · {BRAND_INFO.locationNote}
          </p>
          <p>{BRAND_INFO.seasonLabel}</p>
        </div>
      </div>
    </footer>
  );
}
