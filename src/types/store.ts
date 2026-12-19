export enum ProductCategory {
  ALL = 'All',
  NECKLACE_SETS = 'Necklace Sets',
  BANGLES = 'Bangles',
  EARRINGS = 'Earrings',
  RINGS = 'Rings',
  BRIDAL_ACCESSORIES = 'Bridal Accessories',
  PAYAL_HAATH_PHOOL = 'Payal & Haath Phool',
  OXIDISED = 'Oxidised',
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, ProductCategory.ALL>;
  pricePkr: number;
  oldPricePkr: number;
  modelImage: string;
  modelImageClassName?: string;
  image: string;
  imageClassName?: string;
  /** Optional 50/50 exact-match side-by-side diptych (left half model, right half cloth). */
  diptychImage?: string;
  shortTag?: string;
  isTrending?: boolean;
  description: string;
  finish: string;
  material: string;
  includes: string;
  weight: string;
  inStock: boolean;
  sizes?: string[];
}

export interface CategoryShowcase {
  id: Exclude<ProductCategory, ProductCategory.ALL>;
  title: string;
  subtitle: string;
  image: string;
  diptychCropHalf?: 'left' | 'right';
  itemCount: number;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  targetCategory: ProductCategory;
  image: string;
  imageClassName?: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  city: string;
  productPurchased: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  items: {
    name: string;
    quantity: number;
    pricePkr: number;
    selectedSize?: string;
  }[];
  subtotalPkr: number;
  shippingPkr: number;
  totalPkr: number;
  placedAt: string;
}
