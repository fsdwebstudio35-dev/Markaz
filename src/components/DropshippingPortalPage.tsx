import React, { useState } from 'react';
import { Lang } from '../data/translations';

interface DropshippingPortalProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onOpenDownloadModal: () => void;
}

export const DropshippingPortalPage: React.FC<DropshippingPortalProps> = ({
  lang,
  onNavigate,
  onOpenDownloadModal,
}) => {
  const [dailyOrders, setDailyOrders] = useState(10);
  const [avgProfit, setAvgProfit] = useState(800);

  const monthlyProfit = dailyOrders * avgProfit * 30;

  return (
    <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="bg-white text-[#101828]">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:py-16">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-[12.5px] font-semibold text-[#02704D] hover:underline mb-4 inline-flex items-center gap-1 cursor-pointer"
            >
              ← Back to Markaz Home
            </button>
            <h1 className="text-[32px] md:text-[44px] font-extrabold tracking-tight text-[#070A56] leading-[1.15]">
              Sell More, Earn More. <br />
              <span className="text-[#02BC87]">Hassle-Free Dropshipping</span> with Markaz
            </h1>
            <p className="mt-4 text-[15px] md:text-[16px] text-[#475467] leading-relaxed max-w-[48ch]">
              Join the e-commerce revolution with Markaz Dropshipping. Our user-friendly platform simplifies operations, and boosts your bottom line.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="rounded-full bg-[#02BC87] px-8 py-3.5 text-[14.5px] font-extrabold text-[#070A56] hover:bg-[#02a779] cursor-pointer shadow-sm transition-transform hover:scale-105"
              >
                Start Selling Now
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="rounded-full border border-[#D0D5DD] px-7 py-3.5 text-[14.5px] font-bold text-[#070A56] hover:bg-[#F8FAFB] cursor-pointer"
              >
                Browse Catalog →
              </button>
            </div>
          </div>

          <div className="relative rounded-3xl bg-gradient-to-br from-[#F6FAF8] to-[#EEF8F4] border border-[#EAECF0] p-6 md:p-8 shadow-md">
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#EAECF0] space-y-3">
              <div className="flex items-center justify-between border-b border-[#EAECF0] pb-3">
                <span className="font-extrabold text-[#070A56]">Markaz Seller Dashboard</span>
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">Active</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F8FAFB] p-3 border border-[#EAECF0]">
                  <span className="text-[11px] text-[#667085]">Store Revenue</span>
                  <p className="text-[16px] font-extrabold text-[#070A56] mt-0.5">PKR 482,900</p>
                </div>
                <div className="rounded-xl bg-[#ECFDF5] p-3 border border-[#A7F3D0]">
                  <span className="text-[11px] text-[#047857]">Net Profit (35%)</span>
                  <p className="text-[16px] font-extrabold text-[#047857] mt-0.5">PKR 169,015</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#070A56] p-3.5 text-white flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-white/75">150,000+ Products Synced</span>
                  <p className="text-[13.5px] font-bold text-[#8FF82E]">Shopify & WooCommerce Live</p>
                </div>
                <span className="text-[20px]">⚡</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOCUS ON GROWTH, NOT FORMALITIES */}
      <section className="bg-[#F8FAFB] py-16 border-y border-[#EAECF0]">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#070A56] tracking-tight">
                Focus on Growth, Not Formalities.
              </h2>
              <p className="mt-3 text-[15px] text-[#475467] leading-relaxed">
                Forget the paperwork. Markaz Dropshipping handles the legalities, so you can sell your products internationally without the hassle:
              </p>
              <ul className="mt-6 space-y-3.5 text-[14px] text-[#475467]">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857] font-bold">✓</span>
                  <span>We manage the legalities of international sales, allowing you to focus on marketing and sales.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857] font-bold">✓</span>
                  <span>You can reach new customers worldwide without the burden of setting up shop in each country.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857] font-bold">✓</span>
                  <span>Sell internationally with confidence, knowing Markaz takes care of the compliance side.</span>
                </li>
              </ul>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="rounded-full bg-[#02BC87] px-7 py-3 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02a779] cursor-pointer"
                >
                  Start Selling Now
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-gradient-to-tr from-[#EBF8FF] to-[#D6EBB9] flex items-center justify-center shadow-inner">
                <div className="text-center p-6">
                  <span className="text-[64px]">🌍</span>
                  <h3 className="mt-3 text-[20px] font-extrabold text-[#070A56]">Global Dropshipping Hub</h3>
                  <p className="mt-1 text-[13px] text-[#475467]">Pakistan, UAE, US & International Markets Connected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAXIMIZE PROFIT, MINIMIZE EFFORT */}
      <section className="py-16">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="text-center max-w-[700px] mx-auto">
            <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#070A56] tracking-tight">
              Maximize Profit, Minimize Effort
            </h2>
            <p className="mt-3 text-[15px] text-[#475467] leading-relaxed">
              Elevate your business with Markaz! We manage finances, offer competitive pricing, and provide an extensive product catalog. Build your dropshipping empire with multiple store management.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Shopify Store Integration',
                desc: 'Seamlessly sync your Shopify and WooCommerce storefronts with 150,000+ wholesale items in 1 click.',
              },
              {
                title: 'Real-Time Inventory Sync',
                desc: 'Automatic stock tracking ensures you never sell an out-of-stock item across your sales channels.',
              },
              {
                title: 'Automated Order Fulfillment',
                desc: 'Orders placed on your store route directly to Markaz for packaging and nationwide COD delivery.',
              },
              {
                title: 'Secure Wallet Payouts',
                desc: 'Fast 24-hour payouts transferred directly to your bank account, JazzCash, or EasyPaisa.',
              },
              {
                title: 'Multi-Store Management',
                desc: 'Run multiple storefronts from a single Markaz dashboard with centralized inventory.',
              },
              {
                title: 'Dedicated Support Team',
                desc: '24/7 merchant assistance to help you scale your ad campaigns and customer satisfaction.',
              },
            ].map((feat) => (
              <div key={feat.title} className="rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6 hover:border-[#02BC87] transition-colors">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#070A56] text-[#8FF82E] font-bold text-[16px]">
                  ✦
                </span>
                <h3 className="mt-4 text-[17px] font-bold text-[#070A56]">{feat.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475467]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROFIT CALCULATOR */}
      <section className="bg-[#070A56] text-white py-16">
        <div className="mx-auto max-w-[900px] px-5 text-center">
          <span className="rounded-full bg-white/10 px-3.5 py-1 text-[12px] font-bold text-[#8FF82E]">
            Profit Calculator
          </span>
          <h2 className="mt-3 text-[26px] md:text-[34px] font-extrabold tracking-tight">
            Calculate Your Dropshipping Income
          </h2>
          <p className="mt-2 text-[14.5px] text-white/80 max-w-[50ch] mx-auto">
            See how much you can earn every month with Markaz wholesale pricing and automated fulfillment.
          </p>

          <div className="mt-10 rounded-2xl bg-white text-[#101828] p-6 md:p-8 text-left shadow-xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[14px] font-bold text-[#070A56] mb-2">
                    <span>Daily Orders</span>
                    <span>{dailyOrders} orders / day</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={50}
                    value={dailyOrders}
                    onChange={(e) => setDailyOrders(Number(e.target.value))}
                    className="w-full accent-[#02BC87]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[14px] font-bold text-[#070A56] mb-2">
                    <span>Average Profit per Order</span>
                    <span>PKR {avgProfit.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={2500}
                    step={50}
                    value={avgProfit}
                    onChange={(e) => setAvgProfit(Number(e.target.value))}
                    className="w-full accent-[#02BC87]"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#F6FAF8] border border-[#A7F3D0] p-6 text-center">
                <span className="text-[13px] font-semibold text-[#047857]">Estimated Monthly Earnings</span>
                <p className="mt-2 text-[32px] md:text-[40px] font-extrabold text-[#02704D] tabular-nums">
                  PKR {monthlyProfit.toLocaleString()}
                </p>
                <span className="mt-1 block text-[12px] text-[#667085]">
                  Zero upfront inventory · Paid weekly
                </span>
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="mt-5 w-full rounded-full bg-[#02BC87] py-3 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02a779] cursor-pointer"
                >
                  Start Selling Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING CATEGORIES */}
      <section className="py-16">
        <div className="mx-auto max-w-[1200px] px-5 text-center">
          <h2 className="text-[24px] md:text-[28px] font-extrabold text-[#070A56]">
            🔥 Explore top trending categories on Markaz
          </h2>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { name: 'Mother & Baby', icon: '👶' },
              { name: 'Home Essentials', icon: '🏡' },
              { name: 'Kitchenware', icon: '🍳' },
              { name: 'Cosmetic', icon: '💄' },
              { name: 'Electronics', icon: '🎧' },
              { name: 'Kids Accessories', icon: '🧸' },
            ].map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => onNavigate('/shop')}
                className="flex flex-col items-center justify-center p-5 rounded-2xl border border-[#EAECF0] bg-white hover:border-[#02BC87] hover:shadow-sm transition-all cursor-pointer"
              >
                <span className="text-[32px]">{cat.icon}</span>
                <span className="mt-2.5 text-[13.5px] font-bold text-[#070A56]">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-[#F8FAFB] py-16 border-t border-[#EAECF0]">
        <div className="mx-auto max-w-[900px] px-5">
          <h2 className="text-[26px] font-extrabold text-[#070A56] text-center">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-4">
            {[
              {
                q: 'What is dropshipping?',
                a: 'Dropshipping means selling products you never keep in stock. Your customer orders from you, the supplier ships the parcel directly to them, and your profit is the difference between the supplier price and your selling price.',
              },
              {
                q: 'How much investment do I need to start?',
                a: 'None. Joining Markaz is free and you do not buy stock upfront — you only place an order after your customer has ordered from you.',
              },
              {
                q: 'Do I need a license to dropship in Pakistan?',
                a: 'Dropshipping is legal in Pakistan and you can start without a license. As your business grows, registration and tax rules can apply — see our guide on dropshipping legal requirements in Pakistan.',
              },
              {
                q: 'How do returns and cash on delivery work?',
                a: 'Your customer can pay cash when the parcel arrives. Markaz collects the payment and handles quality-related returns and refunds, and your profit is paid out after delivery.',
              },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-[#EAECF0] bg-white p-5">
                <summary className="flex cursor-pointer items-center justify-between text-[15px] font-bold text-[#070A56]">
                  {faq.q}
                  <span className="text-[18px] text-[#667085] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475467]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
