import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  FREE_DELIVERY_THRESHOLD_PKR,
  PAKISTAN_CITIES,
  STANDARD_DELIVERY_FEE_PKR,
} from '../data/catalog';
import { CartItem, OrderRecord } from '../types/store';
import { formatPkr } from '../utils/currency';
import { JewelleryImage } from './JewelleryImage';

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, selectedSize: string | undefined, delta: number) => void;
  onRemoveItem: (productId: string, selectedSize: string | undefined) => void;
  onCompleteOrder: (order: OrderRecord) => void;
  onContinueShopping: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
  onContinueShopping,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) {
    return null;
  }

  const subtotalPkr = items.reduce((sum, item) => sum + item.product.pricePkr * item.quantity, 0);
  const qualifiesFreeDelivery = subtotalPkr >= FREE_DELIVERY_THRESHOLD_PKR;
  const shippingPkr = items.length === 0 || qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_PKR;
  const totalPkr = subtotalPkr + shippingPkr;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD_PKR - subtotalPkr);
  const freeProgressPercent = Math.min(100, (subtotalPkr / FREE_DELIVERY_THRESHOLD_PKR) * 100);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your full name, phone number, and delivery address.');
      return;
    }
    setFormError('');

    const orderNumber = `AJ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      postalCode: postalCode.trim() || '—',
      items: items.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        pricePkr: item.product.pricePkr,
        selectedSize: item.selectedSize,
      })),
      subtotalPkr,
      shippingPkr,
      totalPkr,
      placedAt: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onCompleteOrder(newOrder);
    setConfirmedOrder(newOrder);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setPostalCode('');
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1D110A]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#E3D7C7] bg-[#FAF6EF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E3D7C7] px-5">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  setFormError('');
                }}
                aria-label="Back to shopping bag"
                className="flex h-8 w-8 items-center justify-center rounded-sm text-[#4A3326] transition-colors hover:bg-[#F2EAE0]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-serif text-2xl font-medium text-[#2B1B12]">
              {step === 'bag' && 'Your Shopping Bag'}
              {step === 'checkout' && 'Cash on Delivery'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-sm text-[#4A3326] transition-colors hover:bg-[#F2EAE0] hover:text-[#2B1B12]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free delivery meter */}
        {step === 'bag' && items.length > 0 && (
          <div className="border-b border-[#E3D7C7] bg-[#F2EAE0] px-5 py-3">
            <p className="text-xs font-medium text-[#4A3326]">
              {qualifiesFreeDelivery ? (
                <span>You qualify for free nationwide delivery across Pakistan.</span>
              ) : (
                <span>
                  Add <span className="tabular-nums font-semibold text-[#8A682C]">{formatPkr(remainingForFreeDelivery)}</span> more for free delivery.
                </span>
              )}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#DFD2C0]">
              <div
                className="h-full bg-[#B08A45] transition-all duration-300"
                style={{ width: `${freeProgressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'bag' && items.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-[#E3D7C7] bg-[#F2EAE0] text-[#8A682C]">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-2xl text-[#2B1B12]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#6E5445]">
                Explore handcrafted kundan sets, carved kara bangles, royal jhumkas, and statement
                rings.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onContinueShopping();
                }}
                className="mt-6 h-10 rounded-sm bg-[#2B1B12] px-6 text-sm font-medium text-[#FAF6EF] transition-colors hover:bg-[#4A3326]"
              >
                Browse Collection
              </button>
            </div>
          )}

          {step === 'bag' && items.length > 0 && (
            <ul className="divide-y divide-[#E3D7C7]">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedSize || 'default'}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <JewelleryImage
                    src={item.product.image}
                    alt={item.product.name}
                    fallbackTitle={item.product.name}
                    containerClassName="h-20 w-20 shrink-0 rounded-sm border border-[#E3D7C7]"
                    className={item.product.imageClassName || 'object-center'}
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-lg font-medium leading-tight text-[#2B1B12]">
                          {item.product.name}
                        </p>
                        {item.selectedSize && (
                          <p className="mt-0.5 text-xs text-[#6E5445]">Size: {item.selectedSize}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1 text-[#7D6658] transition-colors hover:text-[#2B1B12]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex h-8 items-center rounded-sm border border-[#D8C9B5] bg-[#FAF6EF]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="flex h-full w-7 items-center justify-center text-[#4A3326] hover:bg-[#F2EAE0]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums w-7 text-center text-xs font-medium text-[#2B1B12]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="flex h-full w-7 items-center justify-center text-[#4A3326] hover:bg-[#F2EAE0]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-semibold text-[#2B1B12]">
                        {formatPkr(item.product.pricePkr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {step === 'checkout' && (
            <form id="cod-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <p className="text-xs leading-relaxed text-[#6E5445]">
                Enter your delivery details below. Payment is collected in cash when your parcel
                arrives (2–4 working days across Pakistan).
              </p>

              {formError && (
                <p
                  role="alert"
                  className="rounded-sm border border-[#B06045] bg-[#FAF0EB] px-3 py-2 text-xs font-medium text-[#7C301A]"
                >
                  {formError}
                </p>
              )}

              <div>
                <label htmlFor="cod-name" className="mb-1 block text-xs font-medium text-[#4A3326]">
                  Full Name *
                </label>
                <input
                  id="cod-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ayesha Siddiqui"
                  className="h-10 w-full rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3 text-sm text-[#2B1B12] focus:border-[#B08A45] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cod-phone" className="mb-1 block text-xs font-medium text-[#4A3326]">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={CONTACT_PHONE_DISPLAY}
                  className="h-10 w-full rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3 text-sm text-[#2B1B12] focus:border-[#B08A45] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cod-city"
                    className="mb-1 block text-xs font-medium text-[#4A3326]"
                  >
                    City *
                  </label>
                  <select
                    id="cod-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-10 w-full rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3 text-sm text-[#2B1B12] focus:border-[#B08A45] focus:outline-none"
                  >
                    {PAKISTAN_CITIES.map((cityName) => (
                      <option key={cityName} value={cityName}>
                        {cityName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cod-postal"
                    className="mb-1 block text-xs font-medium text-[#4A3326]"
                  >
                    Postal Code
                  </label>
                  <input
                    id="cod-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="54000"
                    className="h-10 w-full rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3 text-sm text-[#2B1B12] focus:border-[#B08A45] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cod-address"
                  className="mb-1 block text-xs font-medium text-[#4A3326]"
                >
                  Complete Street Address *
                </label>
                <textarea
                  id="cod-address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat #, Street, Block / Sector, Landmark"
                  className="w-full rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3 py-2 text-sm text-[#2B1B12] focus:border-[#B08A45] focus:outline-none"
                />
              </div>

              <div className="rounded-sm border border-[#E3D7C7] bg-[#F2EAE0] p-3 text-xs text-[#4A3326]">
                <p className="font-semibold text-[#2B1B12]">Payment Method: Cash on Delivery</p>
                <p className="mt-1">
                  Pay <span className="tabular-nums font-semibold">{formatPkr(totalPkr)}</span> to
                  the courier upon receiving your parcel.
                </p>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-5 py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm border border-[#DFC99B] bg-[#F2EAE0] text-[#8A682C]">
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.1em] text-[#8A682C] uppercase">
                  Order #{confirmedOrder.orderNumber} Confirmed
                </p>
                <h3 className="mt-1 font-serif text-3xl font-medium text-[#2B1B12]">
                  Preparing Your Shipment
                </h3>
                <p className="mt-2 text-sm text-[#6E5445]">
                  Thank you, {confirmedOrder.customerName}. Our team will confirm dispatch to{' '}
                  {confirmedOrder.city} shortly.
                </p>
              </div>

              <div className="rounded-sm border border-[#E3D7C7] bg-[#F2EAE0]/70 p-4 text-left text-xs">
                <p className="font-semibold text-[#2B1B12]">Order Summary</p>
                <ul className="mt-3 space-y-2 border-b border-[#DFD2C0] pb-3 text-[#4A3326]">
                  {confirmedOrder.items.map((item, idx) => (
                    <li key={`${item.name}-${idx}`} className="flex justify-between gap-2">
                      <span>
                        {item.quantity} × {item.name}
                        {item.selectedSize ? ` (${item.selectedSize})` : ''}
                      </span>
                      <span className="tabular-nums shrink-0 font-medium">
                        {formatPkr(item.pricePkr * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between text-sm font-semibold text-[#2B1B12]">
                  <span>Total (Cash on Delivery)</span>
                  <span className="tabular-nums">{formatPkr(confirmedOrder.totalPkr)}</span>
                </div>
                <p className="mt-3 text-[#6E5445]">
                  Delivering to: {confirmedOrder.address}, {confirmedOrder.city} · Phone:{' '}
                  {confirmedOrder.phone}
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="h-11 w-full rounded-sm bg-[#2B1B12] text-sm font-medium text-[#FAF6EF] transition-colors hover:bg-[#4A3326]"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer Totals & CTA */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-[#E3D7C7] bg-[#F2EAE0]/80 px-5 py-4">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4A3326]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums font-medium text-[#2B1B12]">{formatPkr(subtotalPkr)}</dd>
              </div>
              <div className="flex justify-between text-[#4A3326]">
                <dt>Delivery Charges</dt>
                <dd className="tabular-nums font-medium text-[#2B1B12]">
                  {shippingPkr === 0 ? 'Free' : formatPkr(shippingPkr)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#DFD2C0] pt-2 text-base font-semibold text-[#2B1B12]">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPkr(totalPkr)}</dd>
              </div>
            </dl>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 h-11 w-full rounded-sm bg-[#2B1B12] text-sm font-medium text-[#FAF6EF] transition-colors hover:bg-[#4A3326]"
              >
                Proceed to Cash on Delivery
              </button>
            ) : (
              <button
                type="submit"
                form="cod-checkout-form"
                className="mt-4 h-11 w-full rounded-sm bg-[#B08A45] text-sm font-semibold text-[#1F120A] transition-colors hover:bg-[#C9A45C]"
              >
                Place Order — {formatPkr(totalPkr)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
