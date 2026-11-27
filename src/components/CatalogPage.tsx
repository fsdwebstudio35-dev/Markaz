import React, { useState, useMemo } from 'react';
import { CATEGORIES, PRODUCTS, ProductItem } from '../data/markazData';
import { Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface CatalogPageProps {
  lang: Lang;
  initialSource?: 'all' | 'pakistan' | 'china';
  initialCategory?: string;
  initialSearch?: string;
  dealsOnly?: boolean;
  showAllCategories?: boolean;
  onNavigate: (route: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  lang,
  initialSource = 'all',
  initialCategory = 'All',
  initialSearch = '',
  dealsOnly = false,
  showAllCategories = false,
  onNavigate,
  onSelectProduct,
}) => {
  const [sourceFilter, setSourceFilter] = useState<'all' | 'pakistan' | 'china'>(initialSource);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const allCategoryNames = [
    'All',
    ...CATEGORIES.map((c) => c.name),
    'Kitchenware',
    "Men's Stitched",
    'Bedding',
  ];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (dealsOnly) {
      list = list.filter((p) => p.discount || p.price <= 1500);
    }
    if (sourceFilter !== 'all') {
      list = list.filter((p) => p.source === sourceFilter);
    }
    if (selectedCategory && selectedCategory !== 'All') {
      list = list.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [dealsOnly, sourceFilter, selectedCategory, query, sortBy]);

  const pageTitle = dealsOnly
    ? lang === 'ur'
      ? 'آج کی بہترین ڈیلز'
      : "Today's Deals & Discounts"
    : sourceFilter === 'china'
    ? lang === 'ur'
      ? 'مرکز چین — فیکٹری سے براہِ راست'
      : 'Markaz China — Factory-Direct Prices'
    : showAllCategories
    ? lang === 'ur'
      ? 'تمام کیٹیگریز'
      : 'All Product Categories'
    : selectedCategory !== 'All'
    ? selectedCategory
    : lang === 'ur'
    ? 'مرکز شاپ — پاکستان کا آن لائن بازار'
    : 'Markaz Shop — Pakistan Marketplace';

  return (
    <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="bg-white min-h-[70vh]">
      {/* Header Banner */}
      <section className="bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white py-7 px-5">
        <div className="mx-auto max-w-[1200px]">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-[12.5px] font-semibold text-[#C7CCEA] hover:text-white mb-2 inline-flex items-center gap-1 cursor-pointer"
          >
            ← {lang === 'ur' ? 'ہوم پر واپس جائیں' : 'Back to Markaz Home'}
          </button>
          <h1 className="text-[24px] md:text-[30px] font-extrabold tracking-tight">
            {pageTitle}
          </h1>
          <p className="mt-1 text-[13.5px] text-[#C7CCEA]">
            {sourceFilter === 'china'
              ? 'Direct from verified Chinese factories · Customs & freight handled · ~10–17 days COD'
              : 'Cash on delivery across Pakistan · 7-day easy returns · No minimum order'}
          </p>

          {/* Search & Source Filter Bar */}
          <div className="mt-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
            <div className="flex flex-1 items-stretch overflow-hidden rounded-full border border-[#D0D5DD] bg-white">
              <span className="flex items-center pl-4 text-[#98A2B3]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'ur' ? 'پروڈکٹس تلاش کریں...' : 'Search products, watches, bags, suits...'}
                className="min-w-0 flex-1 px-3 py-2.5 text-[14.5px] text-[#1D2939] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="px-4 text-[12px] font-semibold text-[#667085] hover:text-[#101828] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {(['all', 'pakistan', 'china'] as const).map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSourceFilter(src)}
                  className={`rounded-full px-4 py-2 text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    sourceFilter === src
                      ? 'bg-[#02BC87] text-[#070A56]'
                      : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                  }`}
                >
                  {src === 'all' ? 'All Sources' : src === 'pakistan' ? '🇵🇰 Pakistan' : '🇨🇳 China'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 py-7">
        {/* Category Icons Row when viewing categories or shop */}
        {showAllCategories && (
          <div className="mb-8">
            <h2 className="text-[18px] font-extrabold text-[#070A56] mb-3">
              Browse Categories
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className="group text-center cursor-pointer"
                >
                  <span
                    className={`flex aspect-square items-center justify-center overflow-hidden rounded-full border bg-white transition-colors ${
                      selectedCategory === cat.name
                        ? 'border-[#02BC87] ring-2 ring-[#02BC87]/30'
                        : 'border-[#EAECF0] group-hover:border-[#02BC87]'
                    }`}
                  >
                    <SafeImage
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                  <span className="mt-1.5 block text-[11.5px] font-medium text-[#475467]">
                    {lang === 'ur' ? cat.nameUr : cat.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter Chips & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAECF0]">
          <div className="flex flex-wrap gap-2">
            {allCategoryNames.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#070A56] text-white border-[#070A56]'
                    : 'bg-white text-[#475467] border-[#E4E7EC] hover:border-[#02BC87] hover:text-[#02704D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[13px] text-[#475467]">
            <span className="font-semibold">{filteredProducts.length} items</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              className="rounded-lg border border-[#D0D5DD] bg-white px-2.5 py-1.5 text-[13px] text-[#101828] outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[16px] font-bold text-[#070A56]">No matching products found</p>
            <p className="mt-1 text-[13.5px] text-[#667085]">
              Try clearing your search or switching to All Categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
                setSourceFilter('all');
              }}
              className="mt-4 rounded-full bg-[#02BC87] px-5 py-2 text-[13px] font-bold text-[#070A56] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group flex flex-col overflow-hidden rounded-md border border-[#D0D5DD] bg-white transition-colors hover:border-[#27AE60] cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden bg-[#F5F7FA]">
                  <SafeImage
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {product.discount && (
                    <span className="absolute left-2 top-2 rounded-full border border-[#FECDD3] bg-white/90 px-2 py-0.5 text-[10.5px] font-bold text-[#BE123C] backdrop-blur-sm">
                      -{product.discount}%
                    </span>
                  )}
                  <span className="absolute right-2 top-2 rounded-full bg-[#070A56]/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {product.source === 'china' ? '🇨🇳 China' : '🇵🇰 PK'}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[14.5px] font-extrabold tracking-tight text-[#070A56]">
                      PKR {product.price.toLocaleString()}
                    </span>
                    {product.oldPrice && (
                      <span className="text-[11px] text-[#667085] line-through">
                        {product.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 min-h-[30px] text-[11.5px] leading-snug text-[#475467]">
                    {product.title}
                  </p>
                  <div className="mt-auto pt-2 flex items-center justify-between text-[10.5px] text-[#667085]">
                    {product.sold ? (
                      <span>{product.sold} sold</span>
                    ) : (
                      <span className="font-semibold text-[#F59E0B]">★ {product.rating || '5.0'}</span>
                    )}
                    <span className="font-bold text-[#02704D] group-hover:underline">
                      Buy / Resell →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
