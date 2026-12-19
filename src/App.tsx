import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CartDrawer } from './components/CartDrawer';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProductsSection } from './components/FeaturedProductsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { ProductQuickView } from './components/ProductQuickView';
import { ReviewsSection } from './components/ReviewsSection';
import { ScrollReveal } from './components/ScrollReveal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { CartItem, OrderRecord, Product, ProductCategory } from './types/store';

const CART_STORAGE_KEY = 'anaviya_jewellers_cart_v1';
const ORDERS_STORAGE_KEY = 'anaviya_jewellers_orders_v1';

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(ProductCategory.ALL);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (category: ProductCategory) => {
    setSelectedCategory(category);
    scrollToSection('shop');
  };

  const handleAddToCart = (product: Product, quantity = 1, size?: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity, selectedSize: size }];
    });
    setToastMessage(`Added ${product.name} to your cart`);
  };

  const handleUpdateQuantity = (
    productId: string,
    selectedSize: string | undefined,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === selectedSize) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, selectedSize: string | undefined) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === selectedSize))
    );
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing]));
    } catch {
      // Ignore storage quota errors
    }
    setCartItems([]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EF] text-[#2B1B12]">
      <AnnouncementBar
        visible={showAnnouncement}
        onDismiss={() => setShowAnnouncement(false)}
      />

      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <HeroCarousel onShopNow={handleSelectCategoryAndScroll} />

        <ScrollReveal>
          <CategoriesSection
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategoryAndScroll}
          />
        </ScrollReveal>

        <FeaturedProductsSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={(product, size) => handleAddToCart(product, 1, size)}
          onInspectProduct={setActiveProduct}
        />

        <ScrollReveal>
          <WhyChooseUsSection />
        </ScrollReveal>

        <ScrollReveal>
          <ReviewsSection />
        </ScrollReveal>
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectCategory={handleSelectCategoryAndScroll}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
        onContinueShopping={() => scrollToSection('shop')}
      />

      <ProductQuickView
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <WhatsAppButton />

      {/* Subtle cart toast notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-in fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-sm border border-[#B08A45]/60 bg-[#2B1B12] px-5 py-3 text-sm text-[#FAF6EF] shadow-xl"
        >
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="font-medium text-[#E0C181] underline underline-offset-4 hover:text-[#FAF6EF] whitespace-nowrap shrink-0"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
