import React, { useState } from 'react';
import { ProductItem } from '../data/markazData';
import { Lang } from '../data/translations';

interface ProductModalProps {
  product: ProductItem | null;
  lang: Lang;
  onClose: () => void;
  onAddToCart: (product: ProductItem, quantity: number, resellerProfit: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  lang,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [resellMode, setResellMode] = useState(false);
  const [profitMargin, setProfitMargin] = useState(300);

  if (!product) return null;

  const unitCustomerPrice = product.price + (resellMode ? profitMargin : 0);
  const totalCustomerPrice = unitCustomerPrice * quantity + product.deliveryFee;
  const totalProfit = resellMode ? profitMargin * quantity : 0;

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#EAECF0]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-[#EAECF0] text-[#475467] hover:text-[#070A56] cursor-pointer"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-[1fr_1.15fr] gap-6 p-5 md:p-6">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-[#F5F7FA] border border-[#EAECF0]">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-cover"
            />
            {product.discount && (
              <span className="absolute left-3 top-3 rounded-full border border-[#FECDD3] bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#BE123C]">
                -{product.discount}%
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#02704D]">
              <span>{product.source === 'china' ? '🇨🇳 Markaz China Factory-Direct' : '🇵🇰 Markaz Pakistan Verified'}</span>
              <span>·</span>
              <span>{product.category}</span>
            </div>

            <h2 className="mt-1.5 text-[18px] md:text-[20px] font-extrabold leading-snug text-[#070A56]">
              {product.title}
            </h2>

            <div className="mt-2 flex items-center gap-3 text-[12.5px] text-[#667085]">
              {product.rating && (
                <span className="font-bold text-[#F59E0B]">★ {product.rating}</span>
              )}
              {product.sold && <span>{product.sold} sold</span>}
              <span>Seller: {product.seller}</span>
            </div>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-[24px] font-extrabold text-[#070A56]">
                PKR {product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <span className="text-[14px] text-[#667085] line-through">
                  PKR {product.oldPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-[#475467]">
              {product.description}
            </p>

            {/* Delivery & Trust Info */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-[#F6FAF8] border border-[#EAECF0] p-3 text-[12px]">
              <div>
                <span className="block font-bold text-[#070A56]">Delivery: {product.deliveryDays}</span>
                <span className="text-[#667085]">Fee: PKR {product.deliveryFee} (COD)</span>
              </div>
              <div>
                <span className="block font-bold text-[#070A56]">7-Day Returns</span>
                <span className="text-[#667085]">Markaz Buyer Protection</span>
              </div>
            </div>

            {/* Reseller Margin Toggle */}
            <div className="mt-4 rounded-xl border border-[#EAECF0] p-3 bg-[#F8FAFB]">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-[13px] font-bold text-[#070A56]">
                    Reselling to a customer?
                  </span>
                  <span className="text-[11.5px] text-[#667085]">
                    Set your own profit margin — Markaz delivers & pays you!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setResellMode((v) => !v)}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    resellMode
                      ? 'bg-[#02BC87] text-[#070A56]'
                      : 'bg-white border border-[#D0D5DD] text-[#475467]'
                  }`}
                >
                  {resellMode ? 'Resell ON' : 'Add Margin'}
                </button>
              </div>

              {resellMode && (
                <div className="mt-3 pt-3 border-t border-[#EAECF0]">
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-semibold text-[#475467]">Your Profit per item:</span>
                    <span className="font-extrabold text-[#02704D]">+ PKR {profitMargin.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={2500}
                    step={50}
                    value={profitMargin}
                    onChange={(e) => setProfitMargin(Number(e.target.value))}
                    className="w-full accent-[#02BC87]"
                  />
                  <div className="mt-1.5 flex justify-between text-[12px] text-[#475467]">
                    <span>Customer Pays (incl. delivery): <b className="text-[#070A56]">PKR {totalCustomerPrice.toLocaleString()}</b></span>
                    <span>Your Profit: <b className="text-[#02704D]">PKR {totalProfit.toLocaleString()}</b></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity & Action */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-[#D0D5DD] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-2 text-[15px] font-bold text-[#070A56] cursor-pointer"
                >
                  −
                </button>
                <span className="px-2 text-[14px] font-bold text-[#070A56] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-2 text-[15px] font-bold text-[#070A56] cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity, resellMode ? profitMargin : 0);
                  onClose();
                }}
                className="flex-1 rounded-full bg-[#02BC87] px-6 py-3 text-[14px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779] cursor-pointer"
              >
                {resellMode ? 'Place Reseller Order (COD)' : 'Add to Bag — Cash on Delivery'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
