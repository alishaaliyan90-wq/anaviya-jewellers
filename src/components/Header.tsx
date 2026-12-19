import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Shop', target: 'shop' },
  { label: 'Categories', target: 'categories' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export function Header({ cartCount, onOpenCart, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3D7C7] bg-[#FAF6EF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[88px] lg:gap-8 lg:px-8">
        {/* Zone 1: Luxury Jewellery Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="Anaviya Jewellers — Artificial Jewellery"
          className="group flex flex-col items-center leading-none whitespace-nowrap shrink-0"
        >
          {/* Golden Crown / Diamond Crest Icon */}
          <svg
            width="28"
            height="14"
            viewBox="0 0 36 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mb-0.5 text-[#B08A45] transition-transform duration-300 group-hover:scale-105"
          >
            <path
              d="M18 1.5L22.5 8.5L31 5.5L27.5 14.5H8.5L5 5.5L13.5 8.5L18 1.5Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
              fill="rgba(201,164,92,0.18)"
            />
            <path d="M18 1.5L16.2 8.8L18 12.6L19.8 8.8L18 1.5Z" fill="currentColor" />
            <circle cx="5" cy="4.2" r="1.2" fill="currentColor" />
            <circle cx="18" cy="1.2" r="1.15" fill="currentColor" />
            <circle cx="31" cy="4.2" r="1.2" fill="currentColor" />
            <path d="M9.5 16.5H26.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>

          {/* Script Display Brand Name */}
          <span className="font-logo gold-logo-text px-1 text-[28px] leading-[1.05] tracking-[0.01em] sm:text-[34px]">
            Anaviya Jewellers
          </span>

          {/* Fine Tracked Subtitle */}
          <span className="mt-0.5 text-[8.5px] font-semibold tracking-[0.28em] text-[#7A5920] uppercase sm:text-[9.5px]">
            Artificial Jewellery
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="group relative py-1 text-sm font-medium text-[#4A3326] transition-colors duration-200 hover:text-[#2B1B12] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#B08A45] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart Action (+ mobile hamburger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
            className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3.5 text-sm font-medium text-[#2B1B12] transition-colors duration-200 hover:border-[#B08A45] hover:bg-[#F2EAE0] whitespace-nowrap shrink-0 sm:px-4"
          >
            <ShoppingBag className="h-4 w-4 text-[#8A682C]" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums text-xs font-semibold text-[#8A682C]">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D8C9B5] text-[#2B1B12] transition-colors hover:bg-[#F2EAE0] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E3D7C7] bg-[#FAF6EF] px-4 py-4 shadow-sm lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EDE3D5]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className="flex h-11 items-center text-[15px] font-medium text-[#2B1B12] transition-colors hover:text-[#8A682C]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
