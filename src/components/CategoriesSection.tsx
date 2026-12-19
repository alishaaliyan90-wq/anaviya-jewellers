import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { ProductCategory } from '../types/store';
import { JewelleryImage } from './JewelleryImage';

interface CategoriesSectionProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

export function CategoriesSection({
  selectedCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E3D7C7] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-[#8A682C] uppercase">
            Curated Collections
          </p>
          <h2
            id="categories-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-[-0.01em] text-[#2B1B12] sm:text-4xl"
          >
            Shop by Category
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onSelectCategory(ProductCategory.ALL)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A3326] transition-colors hover:text-[#8A682C] whitespace-nowrap shrink-0"
        >
          <span>View all 18 pieces</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`group flex flex-col overflow-hidden rounded-sm border bg-[#FAF6EF] text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                isSelected ? 'border-[#B08A45]' : 'border-[#E3D7C7]'
              }`}
            >
              {category.diptychCropHalf ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0]">
                  <img
                    src={category.image}
                    alt={`${category.title} — ${category.subtitle}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-[200%] max-w-none object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                      category.diptychCropHalf === 'right' ? '-translate-x-1/2' : 'translate-x-0'
                    }`}
                  />
                </div>
              ) : (
                <JewelleryImage
                  src={category.image}
                  alt={`${category.title} — ${category.subtitle}`}
                  fallbackTitle={category.title}
                  containerClassName="aspect-[4/3] w-full"
                  className="group-hover:scale-105"
                />
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#2B1B12] transition-colors group-hover:text-[#8A682C]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6E5445]">{category.subtitle}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#EDE3D5] pt-3 text-xs font-medium text-[#6E5445]">
                  <span className="tabular-nums">
                    {category.itemCount} {category.itemCount === 1 ? 'design' : 'designs'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#8A682C]">
                    Explore
                    <ArrowRight
                      className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
