import { useMemo, useState } from 'react';
import { Check, Search, ShoppingBag, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product, ProductCategory } from '../types/store';
import { formatPkr, getDiscountPercent } from '../utils/currency';
import { JewelleryImage } from './JewelleryImage';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface FeaturedProductsSectionProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onAddToCart: (product: Product, size?: string) => void;
  onInspectProduct: (product: Product) => void;
}

const FILTER_OPTIONS: ProductCategory[] = [
  ProductCategory.ALL,
  ProductCategory.NECKLACE_SETS,
  ProductCategory.BANGLES,
  ProductCategory.EARRINGS,
  ProductCategory.RINGS,
  ProductCategory.BRIDAL_ACCESSORIES,
  ProductCategory.PAYAL_HAATH_PHOOL,
  ProductCategory.OXIDISED,
];

export function FeaturedProductsSection({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onInspectProduct,
}: FeaturedProductsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === ProductCategory.ALL || product.category === selectedCategory;
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes ? product.sizes[0] : undefined;
    onAddToCart(product, defaultSize);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1400);
  };

  return (
    <section
      id="shop"
      aria-labelledby="featured-products-heading"
      className="border-t border-[#E3D7C7] bg-[#F2EAE0]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#8A682C] uppercase">
              Signature Collection
            </p>
            <h2
              id="featured-products-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-[-0.01em] text-[#2B1B12] sm:text-4xl"
            >
              Featured Products
            </h2>
            <p className="mt-1.5 text-sm text-[#6E5445]">
              Explore bridal classics and trending Pakistani artificial jewellery in PKR.
            </p>
          </div>
          <p className="text-sm text-[#6E5445] whitespace-nowrap shrink-0">
            Showing{' '}
            <span className="tabular-nums font-medium text-[#2B1B12]">
              {filteredProducts.length}
            </span>{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        {/* Filter, Search, and Sort Toolbar */}
        <div className="mb-10 flex flex-col gap-4 border-y border-[#E3D7C7] py-4 xl:flex-row xl:items-center xl:justify-between">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter products by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(option)}
                  className={`h-9 rounded-sm px-3 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 sm:px-3.5 sm:text-[13px] ${
                    isActive
                      ? 'bg-[#2B1B12] text-[#FAF6EF]'
                      : 'bg-transparent text-[#4A3326] hover:bg-[#E8DCCB]/70 hover:text-[#2B1B12]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <div className="relative flex-1 sm:w-52">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5445]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jewellery..."
                aria-label="Search products"
                className="h-9 w-full rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] pl-9 pr-8 text-sm text-[#2B1B12] placeholder:text-[#8A7466] focus:border-[#B08A45] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#6E5445] hover:text-[#2B1B12]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-9 rounded-sm border border-[#D8C9B5] bg-[#FAF6EF] px-3 text-sm text-[#2B1B12] focus:border-[#B08A45] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-sm border border-[#E3D7C7] bg-[#FAF6EF] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#2B1B12]">No matching jewellery found</p>
            <p className="mt-2 max-w-md text-sm text-[#6E5445]">
              Try clearing your search or choosing another category to view our latest arrivals.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory(ProductCategory.ALL);
              }}
              className="mt-6 h-10 rounded-sm bg-[#2B1B12] px-6 text-sm font-medium text-[#FAF6EF] transition-colors hover:bg-[#3D281B]"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {filteredProducts.map((product) => {
              const discount = getDiscountPercent(product.pricePkr, product.oldPricePkr);
              const isAdded = recentlyAddedId === product.id;
              const hasDualSeparatePhotos =
                !product.diptychImage && product.modelImage !== product.image;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#E3D7C7] bg-[#FAF6EF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A45C] hover:shadow-md"
                >
                  {/* Uniform aspect-[16/9] image frame across all 18 cards — zero text overlaid on photos */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label={`View details and zoom photos of ${product.name}`}
                    className="block aspect-[16/9] w-full overflow-hidden bg-[#E3D7C7] text-left"
                  >
                    {product.diptychImage ? (
                      <div className="h-full w-full overflow-hidden bg-[#F2EAE0]">
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <JewelleryImage
                            src={product.diptychImage}
                            alt={`Model wearing and studio view of ${product.name}`}
                            fallbackTitle={product.name}
                            containerClassName="h-full w-full"
                            className="object-center"
                          />
                        </div>
                      </div>
                    ) : hasDualSeparatePhotos ? (
                      <div className="grid h-full w-full grid-cols-2 gap-[2px] bg-[#E3D7C7]">
                        <div className="h-full overflow-hidden bg-[#F2EAE0]">
                          <div className="h-full transition-transform duration-500 ease-out hover:scale-110">
                            <JewelleryImage
                              src={product.modelImage}
                              alt={`Model wearing ${product.name}`}
                              fallbackTitle={product.name}
                              containerClassName="h-full w-full"
                              className={product.modelImageClassName || 'object-center'}
                            />
                          </div>
                        </div>

                        <div className="h-full overflow-hidden bg-[#F2EAE0]">
                          <div className="h-full transition-transform duration-500 ease-out hover:scale-110">
                            <JewelleryImage
                              src={product.image}
                              alt={`${product.name} on silk cloth`}
                              fallbackTitle={product.name}
                              containerClassName="h-full w-full"
                              className={product.imageClassName || 'object-center'}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full w-full overflow-hidden bg-[#F2EAE0]">
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <JewelleryImage
                            src={product.image}
                            alt={product.name}
                            fallbackTitle={product.name}
                            containerClassName="h-full w-full"
                            className={product.imageClassName || 'object-center'}
                          />
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Product Details cleanly below the image */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.06em] text-[#6E5445] uppercase">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>{product.category}</span>
                        {product.isTrending && (
                          <span className="rounded-[2px] bg-[#2B1B12] px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#E6C98C]">
                            TRENDING
                          </span>
                        )}
                        {!product.isTrending && product.shortTag && (
                          <>
                            <span aria-hidden="true" className="text-[#B08A45]">
                              ·
                            </span>
                            <span className="text-[#8A682C]">{product.shortTag}</span>
                          </>
                        )}
                      </div>
                      {(product.diptychImage || hasDualSeparatePhotos) && (
                        <span className="normal-case tracking-normal text-[11px] text-[#7D6658]">
                          Model · Product
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h3 className="font-serif text-[23px] font-medium leading-snug text-[#2B1B12]">
                          <button
                            type="button"
                            onClick={() => onInspectProduct(product)}
                            className="text-left transition-colors hover:text-[#8A682C]"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span className="tabular-nums text-base font-semibold text-[#2B1B12]">
                            {formatPkr(product.pricePkr)}
                          </span>
                          <span className="tabular-nums text-xs text-[#7D6658] line-through">
                            {formatPkr(product.oldPricePkr)}
                          </span>
                          {discount > 0 && (
                            <span className="tabular-nums text-xs font-medium text-[#8A682C]">
                              Save {discount}%
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`inline-flex h-10 items-center justify-center gap-2 rounded-sm px-5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-[#8A682C] text-[#FAF6EF]'
                            : 'bg-[#2B1B12] text-[#FAF6EF] hover:bg-[#4A3326]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
