import { MouseEvent, useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { WHATSAPP_NUMBER_HREF } from '../data/catalog';
import { Product } from '../types/store';
import { formatPkr, getDiscountPercent } from '../utils/currency';
import { JewelleryImage } from './JewelleryImage';

type ActiveView = 'model' | 'product';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size?: string) => void;
}

export function ProductQuickView({ product, onClose, onAddToCart }: ProductQuickViewProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [added, setAdded] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>('model');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedSize(product.sizes ? product.sizes[0] : undefined);
      setAdded(false);
      setActiveView('model');
      setIsZoomed(false);
      setZoomOrigin({ x: 50, y: 50 });
    }
  }, [product]);

  useEffect(() => {
    if (!product) {
      return undefined;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const isDiptych = Boolean(product.diptychImage);
  const hasTwoViews = isDiptych || product.modelImage !== product.image;
  const discount = getDiscountPercent(product.pricePkr, product.oldPricePkr);
  const whatsappHref = `${WHATSAPP_NUMBER_HREF}?text=${encodeURIComponent(
    `Assalam-o-Alaikum, I would like to inquire about "${product.name}" (${formatPkr(product.pricePkr)})${
      selectedSize ? `, size ${selectedSize}` : ''
    }.`
  )}`;

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedSize);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 650);
  };

  const handleImageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const shownSrc =
    isDiptych && product.diptychImage
      ? product.diptychImage
      : activeView === 'model'
        ? product.modelImage
        : product.image;
  const shownClass =
    activeView === 'model'
      ? product.modelImageClassName || 'object-center'
      : product.imageClassName || 'object-center';
  const shownAlt =
    activeView === 'model'
      ? `Model wearing ${product.name}`
      : `${product.name} studio photo on silk`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D110A]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-sm border border-[#E3D7C7] bg-[#FAF6EF] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-sm border border-[#E3D7C7] bg-[#FAF6EF] text-[#2B1B12] transition-colors hover:border-[#B08A45] hover:text-[#8A682C]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left Image Column — Supports 50/50 Diptych slicing & Dual photo switcher */}
        <div className="flex flex-col bg-[#F2EAE0]">
          <div
            className={`relative aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0] md:flex-1 ${
              isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
            onClick={() => setIsZoomed((prev) => !prev)}
            onMouseMove={handleImageMove}
            onMouseLeave={() => setIsZoomed(false)}
            role="button"
            tabIndex={0}
            aria-label={isZoomed ? 'Zoom out product photo' : 'Zoom in product photo'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsZoomed((prev) => !prev);
              }
            }}
          >
            <div
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                transform: isZoomed ? 'scale(1.85)' : 'scale(1)',
              }}
              className="h-full w-full transition-transform duration-300 ease-out"
            >
              {isDiptych ? (
                <div className="h-full w-full overflow-hidden bg-[#F2EAE0]">
                  <img
                    src={shownSrc}
                    alt={shownAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-[200%] max-w-none object-cover ${
                      activeView === 'product' ? '-translate-x-1/2' : 'translate-x-0'
                    }`}
                  />
                </div>
              ) : (
                <JewelleryImage
                  src={shownSrc}
                  alt={shownAlt}
                  fallbackTitle={product.name}
                  containerClassName="h-full w-full"
                  className={shownClass}
                  loading="eager"
                />
              )}
            </div>
          </div>

          {/* Switcher + Zoom Hint cleanly BELOW the image */}
          <div className="flex items-center justify-between gap-2 border-t border-[#E3D7C7] bg-[#FAF6EF] p-3">
            {hasTwoViews ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('model');
                    setIsZoomed(false);
                  }}
                  className={`h-8 rounded-sm border px-3 text-xs font-medium transition-colors ${
                    activeView === 'model'
                      ? 'border-[#2B1B12] bg-[#2B1B12] text-[#FAF6EF]'
                      : 'border-[#D8C9B5] bg-[#FAF6EF] text-[#4A3326] hover:border-[#B08A45]'
                  }`}
                >
                  Worn on Model
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('product');
                    setIsZoomed(false);
                  }}
                  className={`h-8 rounded-sm border px-3 text-xs font-medium transition-colors ${
                    activeView === 'product'
                      ? 'border-[#2B1B12] bg-[#2B1B12] text-[#FAF6EF]'
                      : 'border-[#D8C9B5] bg-[#FAF6EF] text-[#4A3326] hover:border-[#B08A45]'
                  }`}
                >
                  Silk Product Photo
                </button>
              </div>
            ) : (
              <span className="text-xs font-medium text-[#4A3326]">Studio View</span>
            )}
            <span className="text-[11px] text-[#6E5445] whitespace-nowrap shrink-0">
              {isZoomed ? 'Tap photo to reset' : 'Tap photo to zoom'}
            </span>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.1em] text-[#8A682C] uppercase">
            <span>{product.category}</span>
            {product.isTrending && (
              <span className="rounded-[2px] bg-[#2B1B12] px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#E6C98C]">
                TRENDING
              </span>
            )}
            <span className="text-[#6E5445]">
              {product.inStock ? '· In Stock' : '· Out of Stock'}
            </span>
          </div>

          <h2
            id="quick-view-title"
            className="mt-2 font-serif text-3xl font-medium leading-tight text-[#2B1B12]"
          >
            {product.name}
          </h2>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="tabular-nums text-xl font-semibold text-[#2B1B12]">
              {formatPkr(product.pricePkr)}
            </span>
            <span className="tabular-nums text-sm text-[#7D6658] line-through">
              {formatPkr(product.oldPricePkr)}
            </span>
            {discount > 0 && (
              <span className="tabular-nums text-xs font-medium text-[#8A682C]">
                Save {discount}%
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#4A3326]">{product.description}</p>

          {/* Specs */}
          <dl className="mt-5 grid grid-cols-1 gap-2 border-y border-[#E3D7C7] py-4 text-xs sm:text-[13px]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#6E5445]">Finish</dt>
              <dd className="text-right font-medium text-[#2B1B12]">{product.finish}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6E5445]">Material</dt>
              <dd className="text-right font-medium text-[#2B1B12]">{product.material}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6E5445]">Includes</dt>
              <dd className="text-right font-medium text-[#2B1B12]">{product.includes}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6E5445]">Weight</dt>
              <dd className="tabular-nums text-right font-medium text-[#2B1B12]">
                {product.weight}
              </dd>
            </div>
          </dl>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-medium text-[#4A3326]">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isActive = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-9 min-w-[56px] rounded-sm border px-3 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-[#2B1B12] bg-[#2B1B12] text-[#FAF6EF]'
                          : 'border-[#D8C9B5] bg-[#FAF6EF] text-[#2B1B12] hover:border-[#B08A45]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-sm border border-[#D8C9B5] bg-[#FAF6EF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#4A3326] transition-colors hover:bg-[#F2EAE0]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="tabular-nums w-9 text-center text-sm font-medium text-[#2B1B12]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#4A3326] transition-colors hover:bg-[#F2EAE0]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-sm text-sm font-medium transition-colors ${
                  added
                    ? 'bg-[#8A682C] text-[#FAF6EF]'
                    : 'bg-[#2B1B12] text-[#FAF6EF] hover:bg-[#4A3326]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-sm border border-[#D8C9B5] text-sm font-medium text-[#2B1B12] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
            >
              <MessageCircle className="h-4 w-4 text-[#1DA851]" aria-hidden="true" />
              <span>Order / Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
