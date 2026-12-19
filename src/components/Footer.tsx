import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, WHATSAPP_NUMBER_HREF } from '../data/catalog';
import { ProductCategory } from '../types/store';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-[#3E2A1E] bg-[#2B1B12] text-[#EFE5D6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* About */}
          <div>
            <p className="font-serif text-2xl font-semibold tracking-[0.02em] text-[#FAF6EF]">
              Anaviya Jewellers
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#D8C5A8]">
              An independent Pakistani artificial jewellery house curating antique gold-plated
              kundan sets, bridal bangles, jhumka earrings, and statement rings crafted for weddings
              and timeless festive wear.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-medium text-[#E0C181]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8C5A8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory(ProductCategory.ALL)}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory(ProductCategory.NECKLACE_SETS)}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  Necklace Sets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory(ProductCategory.BANGLES)}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  Bangles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory(ProductCategory.EARRINGS)}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  Earrings &amp; Rings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-xl font-medium text-[#E0C181]">Contact Details</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8C5A8]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <div>
                  <a
                    href={WHATSAPP_NUMBER_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-[#FAF6EF] transition-colors hover:text-[#E0C181]"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                  <p className="text-xs text-[#C2AE92]">Call &amp; WhatsApp Orders</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition-colors hover:text-[#FAF6EF]"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span>Gulberg III, Lahore, Pakistan · Nationwide Dispatch</span>
              </li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h3 className="font-serif text-xl font-medium text-[#E0C181]">Store Timings</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8C5A8]">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p>
                    <span className="text-[#FAF6EF]">Monday – Saturday</span>
                    <br />
                    <span className="tabular-nums text-xs text-[#C2AE92]">11:00 AM – 9:00 PM PKT</span>
                  </p>
                  <p>
                    <span className="text-[#FAF6EF]">Sunday</span>
                    <br />
                    <span className="tabular-nums text-xs text-[#C2AE92]">2:00 PM – 8:00 PM PKT</span>
                  </p>
                </div>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[#C2AE92]">
              Cash on Delivery orders are dispatched daily at 4:00 PM PKT.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#432E20] pt-6 text-xs text-[#C2AE92] sm:flex-row">
          <p>© {new Date().getFullYear()} Anaviya Jewellers. All rights reserved.</p>
          <p>Handcrafted Artificial Jewellery · Delivered Across Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
