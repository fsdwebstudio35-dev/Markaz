import React, { useState } from 'react';
import {
  CATEGORIES,
  HERO_PARTICLES,
  OCCASIONS,
  PRODUCTS,
  ProductItem,
} from '../data/markazData';
import { COPY, Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onSearch: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onNavigate,
  onSelectProduct,
  onSearch,
}) => {
  const t = COPY[lang];
  const [searchInput, setSearchInput] = useState('');

  const melaProducts = PRODUCTS.filter((p) => p.section === 'mela');
  const chinaProducts = PRODUCTS.filter((p) => p.section === 'china');
  const featuredProducts = PRODUCTS.filter((p) => p.section === 'featured');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput.trim());
  };

  const renderProductCard = (product: ProductItem, showSold?: boolean) => (
    <a
      key={product.id}
      href={product.source === 'china' ? `/china/${product.slug}/${product.id}` : `/shop/product/${product.slug}/${product.id}`}
      onClick={(e) => {
        e.preventDefault();
        onSelectProduct(product);
      }}
      className="group flex w-[150px] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-[#D0D5DD] bg-white transition-colors hover:border-[#27AE60] sm:w-[185px]"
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
        <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-[#667085]">
          {showSold && product.sold ? (
            <span>
              {product.sold} {t.carousels.sold}
            </span>
          ) : product.rating ? (
            <span className="font-semibold text-[#F59E0B]">★ {product.rating}</span>
          ) : null}
        </div>
      </div>
    </a>
  );

  return (
    <div dir={t.dir} data-home-variant="control" className="home-copy bg-white text-[#101828]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white grain-overlay">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3Ccircle cx='30' cy='30' r='14'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <span
          aria-hidden="true"
          className="hero-blob-1 pointer-events-none absolute hidden md:block right-[4%] -top-16 h-72 w-72 rounded-full bg-[#A855F7] opacity-60 blur-[70px]"
        />
        <span
          aria-hidden="true"
          className="hero-blob-2 pointer-events-none absolute hidden md:block right-[20%] top-6 h-64 w-64 rounded-full bg-[#22D3EE] opacity-50 blur-[70px]"
        />
        <span
          aria-hidden="true"
          className="hero-blob-3 pointer-events-none absolute hidden md:block right-[2%] bottom-[-30px] h-72 w-72 rounded-full bg-[#02BC87] opacity-55 blur-[70px]"
        />
        <span
          aria-hidden="true"
          className="hero-blob-4 pointer-events-none absolute hidden md:block right-[24%] -bottom-12 h-60 w-60 rounded-full bg-[#FF5E9A] opacity-45 blur-[70px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        >
          {HERO_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="hero-particle"
              style={
                {
                  top: p.top,
                  left: p.left,
                  width: p.width,
                  height: p.height,
                  '--p-dur': p.dur,
                  '--p-delay': p.delay,
                  '--p-op': p.op,
                  '--p-glow': p.glow,
                  '--p-spread': p.spread,
                  '--p-dx': p.dx,
                  '--p-dy': p.dy,
                  '--p-blink': p.blink,
                  '--p-blink-delay': p.blinkDelay,
                  '--p-floor': p.floor,
                  '--p-color': p.color,
                } as React.CSSProperties
              }
            />
          ))}
        </span>

        <div className="relative mx-auto grid max-w-[1200px] items-start gap-5 px-5 py-5 md:grid-cols-[1.5fr_1fr] md:gap-7 md:py-5">
          <div>
            <span className="hero-rise mb-3 inline-flex items-center gap-2 rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#D7FFB0]">
              {t.hero.badge}
            </span>
            <h1
              className="hero-rise-lcp text-[25px] font-extrabold leading-[1.1] tracking-tight md:max-w-[24ch] md:text-[34px]"
              style={{ '--rise-delay': '0.06s' } as React.CSSProperties}
            >
              {t.hero.h1}
            </h1>
            <p
              className="hero-rise mt-2 max-w-[44ch] text-[13.5px] leading-relaxed text-[#C7CCEA] md:text-[14.5px]"
              style={{ '--rise-delay': '0.12s' } as React.CSSProperties}
            >
              {t.hero.subtitle}
            </p>

            <form
              data-exp-cta="search"
              style={{ '--rise-delay': '0.18s' } as React.CSSProperties}
              className="hero-rise mt-5 flex max-w-[560px] items-stretch overflow-hidden rounded-full border border-[#D0D5DD] bg-white"
              onSubmit={handleSearchSubmit}
            >
              <span className="flex items-center pl-[18px] pr-1 text-[#98A2B3]">
                <svg
                  aria-hidden="true"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                type="search"
                enterKeyHint="search"
                aria-label="Search products"
                placeholder={t.hero.searchPlaceholder}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="min-w-0 flex-1 px-3 py-3.5 text-[16px] text-[#1D2939] outline-none placeholder:text-[#667085]"
                name="q"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#02BC87] px-6 text-[15px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779] cursor-pointer"
              >
                {t.hero.searchBtn}
              </button>
            </form>

            <p className="mt-3 text-[12.5px] text-[#C7CCEA]">
              {t.hero.trendingLabel}{' '}
              {t.hero.trendingLinks.map((item, idx) => (
                <span key={item.label}>
                  <a
                    className="inline-block py-2 text-white underline decoration-white/30 underline-offset-2"
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                  >
                    {item.label}
                  </a>
                  {idx < t.hero.trendingLinks.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>

            <p className="mt-2.5 text-[12px] text-[#C7CCEA]">
              {t.hero.resellPromptPre}{' '}
              <a
                className="inline-block py-2 font-medium text-[#C7CCEA] underline decoration-white/25 underline-offset-2 hover:text-white"
                href="/reseller-pk"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/reseller-pk');
                }}
              >
                {t.hero.resellLink}
              </a>{' '}
              {t.hero.resellOr}{' '}
              <a
                className="inline-block py-2 font-medium text-[#C7CCEA] underline decoration-white/25 underline-offset-2 hover:text-white"
                href="/dropshipping-portal"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/dropshipping-portal');
                }}
              >
                {t.hero.dropshipLink}
              </a>{' '}
              {t.hero.resellPromptPost}
            </p>
          </div>

          <div
            className="hero-rise grid grid-cols-2 gap-3 md:flex md:flex-col"
            style={{ '--rise-delay': '0.24s' } as React.CSSProperties}
          >
            <a
              data-exp-cta="pk_door"
              className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(2,6,40,0.25)] backdrop-blur-xl transition hover:border-white/35 hover:bg-white/[0.16] md:p-4"
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop');
              }}
            >
              <div className="flex items-start justify-between">
                <span className="text-[10.5px] font-semibold opacity-90 md:text-[11px]">
                  {t.hero.pkFlag}
                </span>
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="opacity-90 transition-transform group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
              <h2 className="mt-1.5 min-h-[2.4em] text-[15px] font-extrabold leading-tight sm:min-h-0 md:mt-2 md:text-[19px]">
                {t.hero.pkTitle}
              </h2>
              <p className="mt-1 hidden max-w-[30ch] text-[12.5px] leading-relaxed text-white/80 md:block">
                {t.hero.pkDesc}
              </p>
              <div className="mt-auto md:pt-3">
                <div className="hidden flex-wrap gap-1.5 md:flex">
                  {t.hero.pkTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="hidden items-center gap-1.5 text-[12px] font-bold md:mt-2.5 md:inline-flex md:text-[13px]">
                  {t.hero.pkCta}
                  <svg
                    aria-hidden="true"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>

            <a
              data-exp-cta="china_door"
              className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(2,6,40,0.25)] backdrop-blur-xl transition hover:border-white/35 hover:bg-white/[0.16] md:p-4"
              href="/china"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/china');
              }}
            >
              <div className="flex items-start justify-between">
                <span className="text-[10.5px] font-semibold opacity-90 md:text-[11px]">
                  {t.hero.cnFlag}
                </span>
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="opacity-90 transition-transform group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
              <h2 className="mt-1.5 min-h-[2.4em] text-[15px] font-extrabold leading-tight sm:min-h-0 md:mt-2 md:text-[19px]">
                {t.hero.cnTitle}
              </h2>
              <p className="mt-1 hidden max-w-[30ch] text-[12.5px] leading-relaxed text-white/80 md:block">
                {t.hero.cnDesc}
              </p>
              <div className="mt-auto md:pt-3">
                <div className="hidden flex-wrap gap-1.5 md:flex">
                  {t.hero.cnTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="hidden items-center gap-1.5 text-[12px] font-bold md:mt-2.5 md:inline-flex md:text-[13px]">
                  {t.hero.cnCta}
                  <svg
                    aria-hidden="true"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <div className="mx-auto max-w-[1200px] px-5">
        {/* 4-COLUMN TRUST STRIP */}
        <div className="grid grid-cols-2 auto-rows-fr gap-2.5 pt-5 md:grid-cols-4">
          <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
            <span className="shrink-0 text-[#02704D]">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
            </span>
            <div className="leading-tight">
              <b className="block text-[14px] text-[#101828]">{t.trust[0].title}</b>
              <span className="text-[12.5px] text-[#667085]">{t.trust[0].desc}</span>
            </div>
          </div>

          <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
            <span className="shrink-0 text-[#02704D]">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
                <circle cx="7" cy="18" r="1.6" />
                <circle cx="17" cy="18" r="1.6" />
              </svg>
            </span>
            <div className="leading-tight">
              <b className="block text-[14px] text-[#101828]">{t.trust[1].title}</b>
              <span className="text-[12.5px] text-[#667085]">{t.trust[1].desc}</span>
            </div>
          </div>

          <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
            <span className="shrink-0 text-[#02704D]">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </span>
            <div className="leading-tight">
              <b className="block text-[14px] text-[#101828]">{t.trust[2].title}</b>
              <span className="text-[12.5px] text-[#667085]">{t.trust[2].desc}</span>
            </div>
          </div>

          <div className="flex h-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white px-3 py-3">
            <span className="shrink-0 text-[#02704D]">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 21V8l5 3V8l5 3V8l5 3v10z" />
              </svg>
            </span>
            <div className="leading-tight">
              <b className="block text-[14px] text-[#101828]">{t.trust[3].title}</b>
              <span className="text-[12.5px] text-[#667085]">{t.trust[3].desc}</span>
            </div>
          </div>
        </div>

        {/* SHOP BY CATEGORY */}
        <section aria-label="Shop by category" className="pt-6">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <h2 className="text-[21px] font-extrabold tracking-tight text-[#070A56]">
                {t.categoriesTitle}
              </h2>
              <p className="text-[13.5px] text-[#667085]">{t.categoriesSub}</p>
            </div>
            <a
              aria-label="See all: Shop by category"
              className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
              href="/shop/categories"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop/categories');
              }}
            >
              {t.seeAll}
            </a>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-9">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.name}
                aria-label={`Shop ${cat.name}`}
                className="group text-center"
                href={`/shop/home-page/${encodeURIComponent(cat.slug)}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/shop/home-page/${cat.slug}`);
                }}
              >
                <span className="flex aspect-square items-center justify-center overflow-hidden rounded-full border border-[#EAECF0] bg-white transition-colors group-hover:border-[#02BC87]">
                  <SafeImage
                    src={cat.image}
                    alt={cat.name}
                    width={220}
                    height={308}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span className="mt-1.5 block text-[11.5px] font-medium leading-tight text-[#475467]">
                  {lang === 'ur' ? cat.nameUr : cat.name}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* SHOP BY OCCASION */}
        <section aria-label="Shop by occasion" className="pt-6">
          <h2 className="text-[21px] font-extrabold tracking-tight text-[#070A56]">
            {t.occasionsTitle}
          </h2>
          <p className="mb-3 text-[13.5px] text-[#667085]">{t.occasionsSub}</p>
          <div className="flex flex-wrap gap-2.5">
            {OCCASIONS.map((occ) => (
              <a
                key={occ.label}
                className={`inline-flex items-center rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-transform hover:-translate-y-0.5 ${occ.bg} ${occ.text} ${occ.border}`}
                href={
                  occ.category === 'Deals'
                    ? '/shop/deals'
                    : `/shop/home-page/${encodeURIComponent(occ.category)}`
                }
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(
                    occ.category === 'Deals'
                      ? '/shop/deals'
                      : `/shop/home-page/${occ.category}`
                  );
                }}
              >
                {lang === 'ur' ? occ.labelUr : occ.label}
              </a>
            ))}
          </div>
        </section>

        {/* PRODUCT CAROUSELS */}
        <div className="mt-2">
          {/* Carousel 1: Markaz Mela Sponsored */}
          <section aria-label="Markaz Mela Sponsored" dir={t.dir} className="mt-6">
            <div className="mb-3 flex items-end justify-between gap-3">
              <h2 className="text-[18px] font-extrabold tracking-tight text-[#070A56] md:text-[21px]">
                {t.carousels.mela}
              </h2>
              <a
                href="/shop"
                aria-label="See all: Markaz Mela Sponsored"
                className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/shop');
                }}
              >
                {t.seeAll}
              </a>
            </div>
            <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {melaProducts.map((p) => renderProductCard(p, false))}
            </div>
          </section>

          {/* Carousel 2: Trending Products — direct from China */}
          <section aria-label="Trending Products — direct from China" dir={t.dir} className="mt-6">
            <div className="mb-3 flex items-end justify-between gap-3">
              <h2 className="text-[18px] font-extrabold tracking-tight text-[#070A56] md:text-[21px]">
                {t.carousels.china}
              </h2>
              <a
                href="/china"
                aria-label="See all: Trending Products — direct from China"
                className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/china');
                }}
              >
                {t.seeAll}
              </a>
            </div>
            <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {chinaProducts.map((p) => renderProductCard(p, true))}
            </div>
          </section>

          {/* Carousel 3: Markaz Featured */}
          <section aria-label="Markaz Featured" dir={t.dir} className="mt-6">
            <div className="mb-3 flex items-end justify-between gap-3">
              <h2 className="text-[18px] font-extrabold tracking-tight text-[#070A56] md:text-[21px]">
                {t.carousels.featured}
              </h2>
              <a
                href="/shop"
                aria-label="See all: Markaz Featured"
                className="shrink-0 text-[13px] font-semibold text-[#02704D] hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/shop');
                }}
              >
                {t.seeAll}
              </a>
            </div>
            <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {featuredProducts.map((p) => renderProductCard(p, false))}
            </div>
          </section>
        </div>

        {/* EARN BANNER */}
        <section className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[#EAECF0] bg-gradient-to-r from-[#F6FAF8] to-white px-5 py-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9F7F0] text-[#02704D]">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <b className="text-[15px] text-[#070A56]">{t.earnBanner.title}</b>
            <p className="text-[13px] text-[#667085]">{t.earnBanner.desc}</p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 md:ml-auto md:w-auto">
            <a
              data-exp-cta="earn_resell"
              className="rounded-full bg-[#070A56] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#10206E]"
              href="/reseller-pk"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/reseller-pk');
              }}
            >
              {t.earnBanner.resellBtn}
            </a>
            <a
              data-exp-cta="earn_dropship"
              className="text-[13px] font-semibold text-[#02704D] hover:underline"
              href="/dropshipping-portal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/dropshipping-portal');
              }}
            >
              {t.earnBanner.portalLink}
            </a>
          </div>
        </section>
      </div>

      {/* ABOUT & FAQ SECTION */}
      <section className="mt-8 border-t border-[#EAECF0] bg-[#F6FAF8]">
        <div className="mx-auto max-w-[1200px] px-5 py-8">
          <h2 className="text-[19px] font-extrabold text-[#070A56]">
            {t.aboutSection.title}
          </h2>
          <p className="mt-3 max-w-[92ch] text-[13.5px] leading-[1.7] text-[#475467]">
            {t.aboutSection.p1}
          </p>
          <p className="mt-2.5 max-w-[92ch] text-[13.5px] leading-[1.7] text-[#475467]">
            {t.aboutSection.p2}
          </p>

          <h2 className="mt-6 text-[18px] font-extrabold text-[#070A56]">
            {t.aboutSection.faqTitle}
          </h2>
          <div className="mt-3 grid gap-x-8 md:grid-cols-2">
            {t.aboutSection.faqs.map((faq) => (
              <details
                key={faq.q}
                open={faq.defaultOpen}
                className="group border-b border-[#EAECF0] py-1.5"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                  <h3 className="m-0 text-[14px] font-bold leading-[1.35] text-[#070A56]">
                    {faq.q}
                  </h3>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="shrink-0 text-[#667085] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="m-0 pb-2.5 text-[13px] leading-relaxed text-[#475467]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-5 text-[13px] text-[#667085]">
            {t.aboutSection.exploreLabel}{' '}
            {t.aboutSection.exploreLinks.map((link, idx) => (
              <span key={link.label}>
                <a
                  className="font-medium text-[#02704D] hover:underline"
                  href={link.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.route);
                  }}
                >
                  {link.label}
                </a>
                {idx < t.aboutSection.exploreLinks.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* BOTTOM DARK CTA */}
      <section className="bg-[radial-gradient(120%_160%_at_50%_0%,#10206E_0%,#070A56_60%)] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-9 text-center md:py-11">
          <h2 className="text-[22px] font-extrabold tracking-tight md:text-[28px]">
            {t.bottomCta.title}
          </h2>
          <p className="mx-auto mt-2 max-w-[52ch] text-[14px] leading-relaxed text-white/80">
            {t.bottomCta.desc}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              data-exp-cta="cta_browse"
              className="inline-flex items-center gap-2 rounded-full bg-[#02BC87] px-7 py-3 text-[14px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779]"
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop');
              }}
            >
              {t.bottomCta.browseBtn}
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              data-exp-cta="cta_china"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-[14px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              href="/china"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/china');
              }}
            >
              {t.bottomCta.chinaBtn}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
