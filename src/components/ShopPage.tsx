import React, { useState } from 'react';
import { ALL_SHOP_PRODUCTS, SHOP_CATEGORIES, ShopProduct } from '../data/shopData';
import { Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ShopPageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onSelectProduct: (product: any) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  lang,
  onNavigate,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState('Eid edit');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [selectedRatingFilter, setSelectedRatingFilter] = useState('All');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleProductClick = (p: ShopProduct) => {
    onSelectProduct({
      id: p.id,
      title: p.title,
      price: parseInt(p.price.replace(/[^\d]/g, ''), 10) || 1499,
      wholesalePrice: Math.round((parseInt(p.price.replace(/[^\d]/g, ''), 10) || 1499) * 0.8),
      image: p.image,
      rating: parseFloat(p.rating) || 5.0,
      category: 'Shop',
      description: p.title + ' — High quality item delivered across Pakistan with Cash on Delivery.',
    });
  };

  const occasions = [
    { id: 'Eid edit', label: 'Eid edit' },
    { id: 'Wedding ready', label: 'Wedding ready' },
    { id: 'Daily wear', label: 'Daily wear' },
    { id: 'Office looks', label: 'Office looks' },
    { id: 'Glow up', label: 'Glow up' },
    { id: 'Gift mode', label: 'Gift mode' },
  ];

  const subnavItems = [
    'All',
    'Kids & Mother',
    'China',
    'Urdu Bazaar',
    'Beauty & Care',
    "Men's Fashion",
    'Home & Living',
    'Tech & Tools',
  ];

  const faqs = [
    {
      q: 'What is Markaz and how does it work?',
      a: 'Markaz is Pakistan’s leading social commerce and wholesale platform. You can buy products for personal use at wholesale prices, or start your own zero-investment online business by sharing product catalogs with your customers on WhatsApp, Facebook, and Instagram.',
    },
    {
      q: 'Is cash on delivery available on Markaz?',
      a: 'Yes! 100% Cash on Delivery (COD) is available across Pakistan. Pay only when your order arrives at your doorstep.',
    },
    {
      q: 'How long does delivery take on Markaz?',
      a: 'Standard nationwide delivery takes 3 to 5 business days depending on your city.',
    },
    {
      q: 'What is the return policy on Markaz orders?',
      a: 'We offer a hassle-free 7-day return and exchange policy on all defective or incorrect items received.',
    },
    {
      q: 'Can I become a reseller on Markaz?',
      a: 'Absolutely! Anyone can become a reseller with zero investment. Simply share products, set your own profit margin, and Markaz handles packaging and delivery while transferring your profit directly to your account.',
    },
  ];

  const chunkProducts = (start: number, size: number) => ALL_SHOP_PRODUCTS.slice(start, start + size);

  const melaSponsored = chunkProducts(0, 6);
  const featured = chunkProducts(6, 6);
  const latestBrands = chunkProducts(12, 6);
  const recent = chunkProducts(18, 6);
  const trending = chunkProducts(24, 6);
  const editorsPicks = chunkProducts(30, 6);
  const books = chunkProducts(36, 6);
  const newProducts = chunkProducts(42, 6);
  const favs = chunkProducts(48, 6);
  const weeklyWinners = chunkProducts(54, 6);
  const newDeals = chunkProducts(60, 6);
  const bestDeals = chunkProducts(66, 6);
  const fastMovers = chunkProducts(72, 6);
  const popularCity = chunkProducts(78, 6);
  const weThink = chunkProducts(84, 6);
  const moreProductsGrid = ALL_SHOP_PRODUCTS.slice(90, 120);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1D2939]" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
      {/* Shop Header Bar with Gradient */}
      <div className="sticky top-0 z-[900] bg-gradient-to-r from-[#4A5568] to-[#3A8B38] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 shrink-0">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="flex items-center gap-2 cursor-pointer">
              <span className="text-xl font-extrabold tracking-tight text-white bg-[#070A56] px-3 py-1 rounded-lg">Markaz</span>
            </a>
            <div className="hidden lg:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-white/90">
              <span className="h-2 w-2 rounded-full bg-[#8FF82E] animate-pulse" />
              <span>Pakistan online marketplace</span>
            </div>
          </div>

          <div className="flex-1 max-w-xl relative">
            <div className="relative flex items-center bg-white rounded-lg shadow-sm border border-white/20 overflow-hidden">
              <span className="pl-3.5 text-gray-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands and stores"
                className="w-full py-2.5 px-3 text-sm text-[#1D2939] placeholder:text-gray-400 focus:outline-none bg-transparent"
              />
              <button type="button" aria-label="Visual camera search" className="px-2 text-gray-400 hover:text-[#02704D] transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              </button>
              <button type="button" className="bg-[#02BC87] hover:bg-[#029E71] text-white px-5 py-2.5 text-sm font-semibold transition">
                Search
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-5 text-sm font-medium">
            <button type="button" onClick={() => onNavigate('/orders')} className="hover:text-[#8FF82E] transition flex items-center gap-1.5 cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span>Orders</span>
            </button>
            <button type="button" onClick={() => onNavigate('/wishlist')} className="hover:text-[#8FF82E] transition flex items-center gap-1.5 cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span>Wishlist</span>
            </button>
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-cart'))} className="hover:text-[#8FF82E] transition flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span>Cart</span>
            </button>
          </div>
        </div>

        {/* Subnav bar */}
        <div className="bg-white border-t border-gray-200 shadow-sm overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-8 py-2.5 whitespace-nowrap text-sm font-medium text-[#475467]">
            {subnavItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  if (item === 'China') onNavigate('/china');
                  else setSelectedCategoryFilter(item);
                }}
                className={`hover:text-[#02704D] transition cursor-pointer ${
                  selectedCategoryFilter === item ? 'text-[#02704D] font-bold border-b-2 border-[#02704D] pb-0.5' : ''
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        {/* Hero Banner & Split Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#070A56] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden flex flex-col justify-between shadow-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#02BC87]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="z-10 space-y-4 max-w-lg">
              <span className="inline-flex items-center gap-1.5 bg-[#02BC87]/20 border border-[#02BC87]/40 text-[#8FF82E] text-xs font-bold px-3 py-1 rounded-full">
                ✨ Pakistan online marketplace
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Thousands of products, best prices.
              </h1>
              <p className="text-gray-300 text-sm sm:text-base">
                Shop trusted Pakistani sellers — cash on delivery, easy returns on every order.
              </p>
            </div>
            <div className="z-10 mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}
                className="bg-[#02BC87] hover:bg-[#029E71] text-white px-6 py-3 rounded-xl font-bold shadow-lg transition transform hover:scale-105 cursor-pointer"
              >
                Explore Catalogue →
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div
              onClick={() => onNavigate('/shop')}
              className="bg-gradient-to-r from-emerald-900 to-green-700 rounded-2xl p-6 text-white relative overflow-hidden shadow-md cursor-pointer group"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8FF82E]">You're in here</span>
                  <h3 className="text-xl font-bold">Shop from Pakistan</h3>
                </div>
                <span className="text-2xl">🇵🇰</span>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-white group-hover:underline">
                <span>Browse catalog</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </div>

            <div
              onClick={() => onNavigate('/china')}
              className="bg-gradient-to-r from-red-900 to-red-700 rounded-2xl p-6 text-white relative overflow-hidden shadow-md cursor-pointer group"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">Direct import</span>
                  <h3 className="text-xl font-bold">Shop from China</h3>
                </div>
                <span className="text-2xl">🇨🇳</span>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-white group-hover:underline">
                <span>Explore factory prices</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Shop by Category */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101828]">Shop by category</h2>
            <button type="button" className="text-sm font-semibold text-[#02704D] hover:underline">See all →</button>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
            {SHOP_CATEGORIES.slice(0, 12).map((cat, i) => (
              <div
                key={i}
                onClick={() => setSelectedCategoryFilter(cat.name)}
                className="group flex flex-col items-center text-center cursor-pointer"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center p-2 group-hover:border-[#02BC87] group-hover:shadow-md transition-all">
                  <SafeImage src={cat.image} alt={cat.name} className="w-12 h-12 object-contain group-hover:scale-110 transition-transform" />
                </div>
                <span className="mt-2 text-xs font-medium text-[#344054] line-clamp-1">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Shop by Occasion & Bento Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#101828]">Shop by occasion</h2>
              <p className="text-xs sm:text-sm text-gray-500">Pick a vibe, we'll do the curating.</p>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {occasions.map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => setSelectedOccasion(occ.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    selectedOccasion === occ.id
                      ? 'bg-[#070A56] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-[#344054] hover:bg-gray-50'
                  }`}
                >
                  ✨ {occ.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-[#FDE8E8] rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between shadow-sm">
              <div className="space-y-2 max-w-md">
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-white/80 px-2.5 py-1 rounded-full text-rose-700">
                  🏷️ Editor's pick
                </span>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1D2939]">Unstitched, unmatched.</h3>
                <p className="text-xs sm:text-sm text-gray-600">Lawn, khaddar and chiffon from trusted sellers.</p>
              </div>
              <div className="mt-6">
                <button type="button" className="bg-[#1D2939] text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-black transition">
                  Browse suits →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm">Cosmetics</h4>
                  <span className="text-xs text-[#02704D] font-semibold">Shop now</span>
                </div>
                <div className="h-20 bg-gray-50 rounded-xl flex items-center justify-center font-bold text-gray-400">💄</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm">Jewellery</h4>
                  <span className="text-xs text-[#02704D] font-semibold">Shop now</span>
                </div>
                <div className="h-20 bg-gray-50 rounded-xl flex items-center justify-center font-bold text-gray-400">💍</div>
              </div>
            </div>
          </div>
        </div>

        {/* Snap it. Find it. Visual Search Banner */}
        <div className="bg-[#070A56] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <span className="bg-[#8FF82E] text-[#070A56] font-extrabold text-xs px-3 py-1 rounded-full uppercase">Snap it. Find it.</span>
            <h3 className="text-xl sm:text-2xl font-bold">Search the catalogue with your camera — AI visual search.</h3>
          </div>
          <button type="button" className="bg-[#02BC87] hover:bg-[#029E71] text-white px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shrink-0 cursor-pointer shadow-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            <span>Upload Photo</span>
          </button>
        </div>

        {/* Product Carousel Section Generator */}
        {[
          { title: 'Markaz Mela Sponsored', items: melaSponsored },
          { title: 'Markaz Featured 🌟', items: featured },
          { title: 'Latest Onboarded Brands!!', items: latestBrands },
          { title: 'Recent', items: recent },
          { title: 'Trending Products 🔥', items: trending },
          { title: "EDITOR'S PICK: The looks everyone's reaching for", items: editorsPicks },
          { title: 'Bestselling Books', items: books },
          { title: 'New Products Today 🎁', items: newProducts },
          { title: 'Favs', items: favs },
          { title: 'Weekly Winners', items: weeklyWinners },
          { title: 'New Deals For You', items: newDeals },
          { title: 'Best Deals For You', items: bestDeals },
          { title: 'Fast Movers For You', items: fastMovers },
          { title: 'Popular In Your City', items: popularCity },
          { title: 'We Think You Might Like!', items: weThink },
        ].map((sec, idx) => (
          <div key={idx} className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl sm:text-2xl font-bold text-[#101828]">{sec.title}</h2>
              <button type="button" className="text-sm font-semibold text-[#02704D] hover:underline flex items-center gap-1">
                <span>See all</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {sec.items.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleProductClick(p)}
                  className="group relative bg-white border border-gray-200 rounded-2xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden mb-2">
                    {p.badge && (
                      <span className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100">
                        {p.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => toggleWishlist(p.id, e)}
                      className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/95 shadow flex items-center justify-center text-gray-500 hover:text-rose-600 transition"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill={wishlist[p.id] ? '#E11D48' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                    <SafeImage src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-[#1D2939] line-clamp-2 h-8">{p.title}</h3>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-sm font-extrabold text-[#070A56]">{p.price}</span>
                      <span className="text-[11px] font-semibold text-amber-600 flex items-center gap-0.5">
                        ⭐ {p.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* More products Filterable Grid */}
        <div className="space-y-6 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-2xl font-bold text-[#101828]">More products</h2>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-gray-500">Filter:</span>
              {['Category', 'Rating', 'Price', 'Supplier Qty', 'Color'].map((f) => (
                <button key={f} type="button" className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#344054] hover:bg-gray-50">
                  {f} ▾
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {moreProductsGrid.map((p) => (
              <div
                key={p.id}
                onClick={() => handleProductClick(p)}
                className="group relative bg-white border border-gray-200 rounded-2xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden mb-2">
                  <SafeImage src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div>
                  <h3 className="text-xs font-medium text-[#1D2939] line-clamp-2 h-8">{p.title}</h3>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-sm font-extrabold text-[#070A56]">{p.price}</span>
                    <span className="text-[11px] font-semibold text-amber-600">⭐ {p.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 pt-6">
            <button type="button" onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} className="px-4 py-2 rounded-lg border bg-white text-xs font-bold">Previous</button>
            {[1, 2, 3, 4, 5].map((pg) => (
              <button
                key={pg}
                type="button"
                onClick={() => setCurrentPage(pg)}
                className={`w-9 h-9 rounded-lg text-xs font-bold ${currentPage === pg ? 'bg-[#02704D] text-white' : 'bg-white border text-gray-700 hover:bg-gray-50'}`}
              >
                {pg}
              </button>
            ))}
            <span className="px-2 text-gray-400">...</span>
            <button type="button" onClick={() => setCurrentPage(currentPage + 1)} className="px-4 py-2 rounded-lg border bg-white text-xs font-bold">Next →</button>
          </div>
        </div>

        {/* Built for Pakistan */}
        <div className="bg-[#070A56] text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Built for Pakistan. Trusted nationwide.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10 space-y-2">
              <span className="text-2xl">💵</span>
              <h4 className="font-bold text-base">Cash on delivery</h4>
              <p className="text-xs text-gray-300">Pay when it arrives — every day in Pakistan.</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10 space-y-2">
              <span className="text-2xl">⚡</span>
              <h4 className="font-bold text-base">Fast delivery</h4>
              <p className="text-xs text-gray-300">3–5 day shipping nationwide.</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10 space-y-2">
              <span className="text-2xl">🔒</span>
              <h4 className="font-bold text-base">Secure payment</h4>
              <p className="text-xs text-gray-300">Your data protected on every order.</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10 space-y-2">
              <span className="text-2xl">🔄</span>
              <h4 className="font-bold text-base">7-day returns</h4>
              <p className="text-xs text-gray-300">Easy returns on every order.</p>
            </div>
          </div>
        </div>

        {/* Markaz Common Questions FAQ */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#101828]">Markaz — common questions</h2>
            <p className="text-sm text-gray-500">Everything you should know before the first Markaz order. Tap a question to expand.</p>
          </div>
          <div className="divide-y divide-gray-200">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center text-left font-bold text-sm sm:text-base text-[#101828] hover:text-[#02704D] transition cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-xl font-normal">{activeFaq === idx ? '−' : '+'}</span>
                </button>
                {activeFaq === idx && (
                  <p className="mt-3 text-sm text-[#475467] leading-relaxed pr-6 animate-fadeIn">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
