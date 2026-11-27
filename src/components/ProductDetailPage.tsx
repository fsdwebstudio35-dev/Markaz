import React, { useState } from 'react';
import { PRODUCTS, ProductItem } from '../data/markazData';
import { Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ProductDetailPageProps {
  product: ProductItem;
  lang: Lang;
  onNavigate: (route: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem, quantity: number, resellerProfit: number) => void;
  onBuyNow: (product: ProductItem, quantity: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  lang,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('Height 80-85cm [size 6 can be opened]');
  const [quantity, setQuantity] = useState(1);
  const [resellMode, setResellMode] = useState(false);
  const [profitMargin, setProfitMargin] = useState(300);

  const galleryImages = [
    product.image,
    '/markaz/products/prod_10.webp',
    '/markaz/products/prod_11.webp',
    '/markaz/products/prod_12.webp',
    '/markaz/products/prod_13.webp',
    '/markaz/products/prod_14.webp',
  ];

  const colors = [
    { name: 'Beige Panda', img: product.image },
    { name: 'Blue Sky', img: '/markaz/products/prod_10.webp' },
    { name: 'Navy Cartoon', img: '/markaz/products/prod_11.webp' },
    { name: 'Pink Floral', img: '/markaz/products/prod_12.webp' },
    { name: 'Red Festive', img: '/markaz/products/prod_13.webp' },
    { name: 'Black Velvet', img: '/markaz/products/prod_14.webp' },
  ];

  const sizes = [
    'Height 80-85cm [size 6 can be opened]',
    'Height 85-90cm [size 8]',
    'Height 100cm [size 10]',
    'Height 105cm [size 12]',
  ];

  const recommendedProducts = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="bg-[#FAF8F5] min-h-screen py-6 px-4 md:px-8">
      <div className="mx-auto max-w-[1240px]">
        {/* Breadcrumb back */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="text-[13px] font-semibold text-[#02704D] hover:underline mb-6 inline-flex items-center gap-1 cursor-pointer"
        >
          ← Back to Markaz Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr_360px] gap-8 items-start">
          {/* LEFT: Thumbnail Column + Main Image Viewer */}
          <div className="flex gap-4">
            <div className="hidden sm:flex flex-col gap-2.5 w-[72px] shrink-0">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImgIdx(idx)}
                  className={`relative aspect-[3/4] overflow-hidden rounded-xl border-2 bg-white cursor-pointer transition-all ${
                    selectedImgIdx === idx ? 'border-[#02BC87] ring-2 ring-[#02BC87]/30' : 'border-[#E4E7EC] opacity-80 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <div className="relative flex-1 aspect-[3/4] max-h-[560px] overflow-hidden rounded-2xl border border-[#EAECF0] bg-white shadow-xs">
              <span className="absolute left-3 top-3 z-10 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                🔍 View
              </span>
              <span className="absolute right-3 top-3 z-10 rounded-full bg-black/60 px-3.5 py-1 text-[12px] font-bold text-white backdrop-blur-xs tabular-nums">
                {selectedImgIdx + 1}/38
              </span>

              <SafeImage
                src={galleryImages[selectedImgIdx]}
                alt={product.title}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                onClick={() => setSelectedImgIdx((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md text-[#070A56] hover:bg-white cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setSelectedImgIdx((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0))}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md text-[#070A56] hover:bg-white cursor-pointer"
              >
                ›
              </button>
            </div>
          </div>

          {/* CENTER: Title, Price, Color, Size, Quantity & Buttons */}
          <div className="flex flex-col bg-white rounded-2xl border border-[#EAECF0] p-6 shadow-xs">
            <h1 className="text-[20px] md:text-[24px] font-extrabold leading-[1.3] text-[#070A56]">
              {product.title}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-[28px] font-extrabold text-[#070A56] tabular-nums">
                PKR {product.price.toLocaleString()}
              </span>
            </div>
            <p className="mt-1 text-[12.5px] text-[#667085]">
              PKR {product.price.toLocaleString()} to your door · incl. PKR delivery
            </p>

            <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D0D5DD] bg-[#F8FAFB] px-3 py-1 text-[12px] font-semibold text-[#070A56]">
              <span>📦</span> 10,000+ in stock
            </div>

            {/* Color Selector */}
            <div className="mt-6">
              <span className="block text-[13.5px] font-bold text-[#070A56] mb-2">
                Color: <span className="font-normal text-[#667085]">{colors[selectedColor].name}</span>
              </span>
              <div className="flex flex-wrap gap-2.5">
                {colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setSelectedColor(idx);
                      setSelectedImgIdx(idx % galleryImages.length);
                    }}
                    className={`relative h-14 w-12 overflow-hidden rounded-xl border-2 cursor-pointer transition-all ${
                      selectedColor === idx ? 'border-[#02BC87] ring-2 ring-[#02BC87]/30 scale-105' : 'border-[#D0D5DD] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={c.img} alt={c.name} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Suitable for height / size */}
            <div className="mt-6">
              <span className="block text-[13.5px] font-bold text-[#070A56] mb-2">
                Suitable for height
              </span>
              <div className="flex flex-wrap gap-2">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`rounded-xl border px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'border-[#070A56] bg-[#070A56] text-white'
                        : 'border-[#D0D5DD] bg-white text-[#475467] hover:border-[#02BC87]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="mt-2 text-[12.5px] font-bold text-[#02704D] hover:underline cursor-pointer"
              >
                +More options
              </button>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <span className="block text-[13.5px] font-bold text-[#070A56] mb-2">Quantity</span>
              <div className="flex items-center w-fit rounded-full border border-[#D0D5DD] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 text-[16px] font-bold text-[#070A56] cursor-pointer"
                >
                  −
                </button>
                <span className="px-4 text-[15px] font-extrabold text-[#070A56] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2 text-[16px] font-bold text-[#070A56] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Reseller Profit Option */}
            <div className="mt-6 rounded-xl border border-[#EAECF0] bg-[#F8FAFB] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-[13px] font-bold text-[#070A56]">Reselling this item?</span>
                  <span className="text-[11.5px] text-[#667085]">Add your profit margin for customer delivery</span>
                </div>
                <button
                  type="button"
                  onClick={() => setResellMode((v) => !v)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    resellMode ? 'bg-[#02BC87] text-[#070A56]' : 'bg-white border border-[#D0D5DD] text-[#475467]'
                  }`}
                >
                  {resellMode ? 'Resell ON' : 'Add Margin'}
                </button>
              </div>

              {resellMode && (
                <div className="mt-3 pt-3 border-t border-[#EAECF0]">
                  <div className="flex justify-between text-[12.5px] mb-1">
                    <span>Your Margin per item:</span>
                    <span className="font-bold text-[#02704D]">+ PKR {profitMargin}</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={profitMargin}
                    onChange={(e) => setProfitMargin(Number(e.target.value))}
                    className="w-full accent-[#02BC87]"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(product, quantity, resellMode ? profitMargin : 0)}
                className="flex-1 flex items-center justify-center gap-2 rounded-full border-2 border-[#070A56] bg-white py-3.5 text-[14px] font-extrabold text-[#070A56] hover:bg-[#F8FAFB] cursor-pointer transition-colors"
              >
                🛒 Add to bag
              </button>
              <button
                type="button"
                onClick={() => onBuyNow(product, quantity)}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#00C885] py-3.5 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02b377] cursor-pointer transition-colors shadow-sm"
              >
                ⚡ Buy now
              </button>
            </div>
          </div>

          {/* RIGHT: 5 Trust Cards */}
          <div className="space-y-4">
            {[
              {
                icon: '📦',
                title: 'Arrives 7–14 Dec',
                desc: 'We import it directly from the China supplier, clear customs, and deliver to your door — usually 10-17 days. Track every step.',
              },
              {
                icon: '🏷️',
                title: 'Flat Shipping Fee',
                desc: 'Shipping charges are PKR per order.',
              },
              {
                icon: '✨',
                title: 'Better Imported Products',
                desc: 'Access better variety, unique styles, and imported products from China.',
              },
              {
                icon: '💳',
                title: 'Prepaid Payment Only / COD',
                desc: 'Pay securely online using card, bank transfer, or mobile wallet, or cash on delivery.',
              },
              {
                icon: '📍',
                title: 'Order Tracking',
                desc: 'Track your order from dispatch to delivery.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex items-start gap-3 rounded-2xl border border-[#EAECF0] bg-white p-4.5 shadow-xs"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6FAF8] text-[18px]">
                  {card.icon}
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-[#070A56]">{card.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#667085]">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECOMMENDED PRODUCTS SLIDER / CAROUSEL */}
        <div className="mt-16">
          <h2 className="text-[20px] font-extrabold text-[#070A56] mb-4">
            Recommended for you
          </h2>
          <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {recommendedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="group flex w-[170px] sm:w-[200px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[#D0D5DD] bg-white transition-colors hover:border-[#27AE60] cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden bg-[#F5F7FA]">
                  <SafeImage src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-3">
                  <span className="text-[15px] font-extrabold text-[#070A56]">
                    PKR {p.price.toLocaleString()}
                  </span>
                  <p className="mt-1 line-clamp-2 text-[12px] text-[#475467] leading-snug">
                    {p.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
