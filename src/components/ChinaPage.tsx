import React, { useState } from 'react';
import { PRODUCTS, ProductItem } from '../data/markazData';
import { Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ChinaPageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const ChinaPage: React.FC<ChinaPageProps> = ({
  lang,
  onNavigate,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const chinaProducts = PRODUCTS.filter((p) => p.source === 'china');

  const chinaCategories = [
    'All',
    'Watches',
    'Jewellery',
    "Women's Clothing",
    'Bags & Wallets',
    'Shoes',
    'Kids Clothing',
    'Office & Stationery',
    'Toys',
    'Sports Outdoor',
    'Perfumes',
  ];

  const filteredChina = activeCategory === 'All'
    ? chinaProducts
    : chinaProducts.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()) || p.title.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="bg-white text-[#101828]">
      {/* China Hero Banner */}
      <section
        aria-label="Markaz China"
        className="mx-auto max-w-[1200px] px-4 pt-4 pb-6"
      >
        <div
          className="relative overflow-hidden rounded-3xl p-6 md:p-10 text-[#3F1F0A] grain-overlay"
          style={{ background: 'linear-gradient(135deg, #FFD4A8 0%, #F39B5F 60%, #D2693B 100%)' }}
        >
          <span
            aria-hidden="true"
            className="absolute -top-20 -right-16 h-72 w-72 rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)', filter: 'blur(60px)' }}
          />
          <div className="relative z-10 max-w-[640px]">
            <span className="mb-3 inline-block rounded-full bg-white/30 px-3.5 py-1 text-[12px] font-bold text-[#3F1F0A] backdrop-blur-sm">
              🇨🇳 Direct from China Factories
            </span>
            <h1 className="text-[24px] md:text-[36px] font-extrabold tracking-tight leading-[1.1]">
              Millions of products at China prices.
            </h1>
            <p className="mt-3 text-[14px] md:text-[15.5px] leading-relaxed text-[#3F1F0A]/90">
              Factory-direct prices, no customs hassle. Buy direct and one-stop it to your door anywhere in Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Trust Feature Badges */}
      <div className="mx-auto max-w-[1200px] px-4 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-[#EAECF0] bg-white p-4 shadow-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#BE123C]">
              🔒
            </span>
            <div>
              <b className="block text-[13.5px] text-[#070A56]">Secure online payment</b>
              <span className="text-[12px] text-[#667085]">COD & bank transfer</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#EAECF0] bg-white p-4 shadow-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
              📦
            </span>
            <div>
              <b className="block text-[13.5px] text-[#070A56]">No minimum order</b>
              <span className="text-[12px] text-[#667085]">Buy 1 item or bulk</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#EAECF0] bg-white p-4 shadow-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
              🚚
            </span>
            <div>
              <b className="block text-[13.5px] text-[#070A56]">Door-to-door</b>
              <span className="text-[12px] text-[#667085]">Customs & freight handled</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#EAECF0] bg-white p-4 shadow-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#6D28D9]">
              🔍
            </span>
            <div>
              <b className="block text-[13.5px] text-[#070A56]">Image search</b>
              <span className="text-[12px] text-[#667085]">Find any item from photo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Browse Catalogue & Categories */}
      <div className="mx-auto max-w-[1200px] px-4 pb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] md:text-[22px] font-extrabold text-[#070A56]">
            Browse the catalogue
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/shop')}
            className="text-[13px] font-semibold text-[#02704D] hover:underline cursor-pointer"
          >
            All categories →
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pb-4 border-b border-[#EAECF0]">
          {chinaCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-[13px] font-bold transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#070A56] text-white'
                  : 'bg-[#F8FAFB] text-[#475467] border border-[#EAECF0] hover:border-[#02BC87]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Popular China categories chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-[#667085]">
          <span className="font-bold text-[#070A56]">Popular China categories:</span>
          {['Watches', 'Jewellery', 'Women’s Handbags', 'Slippers', 'Hats & Caps', 'Hair Accessories', 'Dress', 'Mobile Accessories', 'Perfumes'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setActiveCategory(chip)}
              className="text-[#02704D] hover:underline cursor-pointer bg-[#F6FAF8] px-2.5 py-1 rounded-md border border-[#EAECF0]"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Trending Products Grid */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[18px] md:text-[22px] font-extrabold text-[#070A56]">
              Trending Products 🔥
            </h2>
            <span className="text-[12.5px] text-[#667085]">10–17 days door delivery</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {filteredChina.map((product) => (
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
                  <span className="absolute right-2 top-2 rounded-full bg-[#070A56]/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    🇨🇳 China
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[14.5px] font-extrabold tracking-tight text-[#070A56]">
                      PKR {product.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 min-h-[30px] text-[11.5px] leading-snug text-[#475467]">
                    {product.title}
                  </p>
                  <div className="mt-auto pt-2 flex items-center justify-between text-[10.5px] text-[#667085]">
                    <span>{product.sold || '150+'} sold</span>
                    <span className="font-bold text-[#02704D] group-hover:underline">
                      Buy / Resell →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Green China Prices Banner */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#E6F8F1] via-[#C6EEDD] to-[#A8E2C7] p-6 md:p-10">
          <div className="max-w-[700px]">
            <span className="rounded-full bg-white/80 px-3 py-1 text-[11.5px] font-bold text-[#02704D]">
              Markaz China Logistics
            </span>
            <h2 className="mt-2 text-[22px] md:text-[30px] font-extrabold text-[#024029] leading-tight">
              China prices, paid in rupees.
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#024029]/80">
              Order direct from China and pay in rupees — no need for US dollars or international wire transfers. Markaz manages shipping, air/sea freight, and customs clearance straight to your door anywhere in Pakistan.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/shop')}
              className="mt-5 rounded-full bg-[#02704D] px-6 py-3 text-[13.5px] font-bold text-white hover:bg-[#025a3d] cursor-pointer"
            >
              Shop Markaz Pakistan →
            </button>
          </div>
        </div>

        {/* China FAQs */}
        <div className="mt-12 rounded-3xl bg-white border border-[#EAECF0] p-6 md:p-8">
          <h2 className="text-[20px] md:text-[24px] font-extrabold text-[#070A56]">
            Shopping from China to Pakistan — common questions
          </h2>
          <p className="mt-1 text-[13.5px] text-[#667085]">
            Everything shoppers ask before their first Markaz China order. Tap a question to expand.
          </p>

          <div className="mt-6 space-y-3">
            {[
              {
                q: 'How does sourcing from China work on Markaz?',
                a: 'You browse factory-direct products in rupees. When you place an order, Markaz coordinates manufacturing dispatch, air/sea freight, and Pakistani customs clearance, delivering straight to your doorstep.',
              },
              {
                q: 'Do I need to pay in USD or arrange international shipping myself?',
                a: 'No! You pay securely in Pakistani Rupees (PKR) via Cash on Delivery or bank transfer. Markaz handles all international freight and customs paperwork.',
              },
              {
                q: 'How long does delivery from China to Pakistan take?',
                a: 'Orders typically arrive within 10–17 days, including customs processing and nationwide courier delivery.',
              },
              {
                q: 'Can I pay cash on delivery for China orders?',
                a: 'Yes, Cash on Delivery is supported across major cities for verified Markaz China orders.',
              },
              {
                q: 'Can I resell products from China on Markaz?',
                a: 'Yes! Set your own profit margin and share China catalog items with your customers; Markaz delivers and transfers your profit.',
              },
            ].map((faq) => (
              <details key={faq.q} className="group border-b border-[#EAECF0] pb-3">
                <summary className="flex cursor-pointer items-center justify-between py-2 text-[14.5px] font-bold text-[#070A56]">
                  {faq.q}
                  <span className="text-[18px] text-[#667085] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#475467]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
