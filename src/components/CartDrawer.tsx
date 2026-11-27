import React, { useState } from 'react';
import { ProductItem } from '../data/markazData';
import { Lang } from '../data/translations';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
  resellerProfit: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  lang: Lang;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  lang,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price + item.resellerProfit) * item.quantity,
    0
  );
  const totalProfit = items.reduce(
    (sum, item) => sum + item.resellerProfit * item.quantity,
    0
  );
  const deliveryFee = items.length === 0 ? 0 : items.some((i) => i.product.source === 'china') ? 150 : 90;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number, and delivery address.');
      return;
    }
    setError('');
    const newId = `MZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(newId);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-[1200] flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        className="flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECF0] px-5 py-4">
          <div>
            <h2 className="text-[17px] font-extrabold text-[#070A56]">
              Your Markaz Order Bag
            </h2>
            <p className="text-[12px] text-[#667085]">
              Cash on Delivery · 7-Day Returns
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderId(null);
              onClose();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAECF0] text-[#475467] hover:text-[#070A56] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {orderId ? (
            <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#02BC87] text-[#070A56] text-[20px] font-extrabold">
                ✓
              </div>
              <h3 className="text-[18px] font-extrabold text-[#070A56]">
                Order Confirmed!
              </h3>
              <p className="mt-1 text-[13px] font-semibold text-[#047857]">
                Order #{orderId} · Cash on Delivery
              </p>
              <p className="mt-2 text-[13px] text-[#475467]">
                Delivering to <b>{name}</b> ({phone}) in <b>{city}</b>. Our courier partner will call before delivery.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderId(null);
                  onClose();
                }}
                className="mt-4 rounded-full bg-[#070A56] px-6 py-2.5 text-[13px] font-bold text-white cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[15px] font-bold text-[#070A56]">Your bag is empty</p>
              <p className="mt-1 text-[13px] text-[#667085]">
                Tap any product to order for yourself or resell with your profit margin.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 rounded-xl border border-[#EAECF0] p-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover bg-[#F5F7FA]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[12.5px] font-bold text-[#070A56]">
                      {item.product.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-extrabold text-[#02704D]">
                      PKR {(item.product.price + item.resellerProfit).toLocaleString()}
                      {item.resellerProfit > 0 && (
                        <span className="ml-1.5 text-[11px] font-semibold text-[#667085]">
                          (incl. +{item.resellerProfit} margin)
                        </span>
                      )}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#D0D5DD]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          className="px-2.5 py-0.5 text-[13px] font-bold cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-[12px] font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          className="px-2.5 py-0.5 text-[13px] font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.product.id)}
                        className="text-[11.5px] text-[#BE123C] hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Summary */}
              <div className="rounded-xl bg-[#F6FAF8] border border-[#EAECF0] p-3.5 text-[13px] space-y-1.5">
                <div className="flex justify-between text-[#475467]">
                  <span>Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#475467]">
                  <span>Nationwide Delivery (COD)</span>
                  <span>PKR {deliveryFee.toLocaleString()}</span>
                </div>
                {totalProfit > 0 && (
                  <div className="flex justify-between font-bold text-[#02704D]">
                    <span>Your Reseller Profit</span>
                    <span>PKR {totalProfit.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#EAECF0] pt-2 text-[15px] font-extrabold text-[#070A56]">
                  <span>Total Cash on Delivery</span>
                  <span>PKR {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* COD Address Form */}
              <form onSubmit={handleCheckout} className="space-y-3 pt-2">
                <h3 className="text-[14px] font-extrabold text-[#070A56]">
                  Delivery Details (Cash on Delivery)
                </h3>
                {error && (
                  <p className="rounded-lg bg-[#FFF1F2] border border-[#FECDD3] px-3 py-2 text-[12px] text-[#BE123C]">
                    {error}
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Customer / Recipient Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[13.5px] outline-none focus:border-[#02BC87]"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number (e.g. 0300 1234567)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[13.5px] outline-none focus:border-[#02BC87]"
                />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-[13.5px] outline-none focus:border-[#02BC87]"
                >
                  {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  placeholder="Complete House / Street / Sector Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-[13.5px] outline-none focus:border-[#02BC87]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#02BC87] py-3 text-[14px] font-extrabold text-[#070A56] transition-colors hover:bg-[#02a779] cursor-pointer"
                >
                  Confirm COD Order · PKR {grandTotal.toLocaleString()}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
