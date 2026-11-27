import React, { useState } from 'react';
import { Lang } from '../data/translations';

interface InfoPagesProps {
  route: string;
  lang: Lang;
  onNavigate: (route: string) => void;
  onOpenDownloadModal: () => void;
}

export const InfoPages: React.FC<InfoPagesProps> = ({
  route,
  lang,
  onNavigate,
  onOpenDownloadModal,
}) => {
  const [dailyOrders, setDailyOrders] = useState(5);
  const [avgProfit, setAvgProfit] = useState(400);
  const [supplierSubmitted, setSupplierSubmitted] = useState(false);

  const monthlyEarnings = dailyOrders * avgProfit * 30;

  // Reseller / Dropshipping / Shopify / WooCommerce / Export pages
  if (
    route === '/reseller-pk' ||
    route === '/dropshipping-portal' ||
    route === '/sell-on-shopify' ||
    route === '/sell-on-woocommerce' ||
    route === '/export-product-data' ||
    route === '/export-to-store'
  ) {
    const isPortal = route !== '/reseller-pk';
    const titleMap: Record<string, string> = {
      '/reseller-pk': 'Markaz Reseller App — Earn from Home with Zero Investment',
      '/dropshipping-portal': 'Markaz Dropshipping Portal — Scale Your Online Store',
      '/sell-on-shopify': 'Sell Markaz Products on Shopify — 1-Click Sync',
      '/sell-on-woocommerce': 'Sell Markaz Products on WooCommerce',
      '/export-product-data': 'Export Product Data — CSV & Catalog Feeds',
      '/export-to-store': 'Export Markaz Catalog to Your Store',
    };

    return (
      <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="bg-white">
        <section className="bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white py-10 px-5">
          <div className="mx-auto max-w-[1200px]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-[12.5px] font-semibold text-[#C7CCEA] hover:text-white mb-3 inline-flex items-center gap-1 cursor-pointer"
            >
              ← Back to Markaz Home
            </button>
            <span className="mb-3 block w-fit rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1 text-[12px] font-semibold text-[#D7FFB0]">
              ✦ Zero Investment · No Inventory · 24h Profit Payouts
            </span>
            <h1 className="text-[26px] md:text-[36px] font-extrabold leading-tight max-w-[26ch]">
              {titleMap[route] || 'Earn with Markaz'}
            </h1>
            <p className="mt-2.5 max-w-[56ch] text-[14.5px] text-[#C7CCEA] leading-relaxed">
              {isPortal
                ? 'Sync 150,000+ wholesale Pakistani and factory-direct China products straight to your Shopify or WooCommerce store. Markaz handles packaging, nationwide COD delivery, and payouts.'
                : 'Share catalog products on WhatsApp, Facebook, and Instagram, set your own profit margin, and receive payouts directly to JazzCash, EasyPaisa, or your bank account.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="rounded-full bg-[#92d951] px-6 py-3 text-[14px] font-bold text-[#070A56] hover:bg-[#aae571] cursor-pointer"
              >
                Download Markaz App
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[14px] font-bold text-white hover:bg-white/20 cursor-pointer"
              >
                Browse Wholesale Catalog →
              </button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-5 py-10 grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h2 className="text-[22px] font-extrabold text-[#070A56]">How Markaz Reselling Works</h2>
            {[
              { step: '01', title: 'Pick from 150,000+ products', desc: 'Browse local Pakistani wholesalers and China factory-direct items at wholesale prices.' },
              { step: '02', title: 'Set your own profit margin', desc: 'Share images on WhatsApp, Facebook, or sync to Shopify/WooCommerce with your custom selling price.' },
              { step: '03', title: 'Markaz packs & delivers via COD', desc: 'Place the order in Markaz with your customer address. Delivery takes 3–5 days across Pakistan.' },
              { step: '04', title: 'Get paid within 24–72 hours', desc: 'Once delivered, your profit margin is transferred directly to JazzCash, EasyPaisa, or bank.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 rounded-xl border border-[#EAECF0] p-4 bg-[#F6FAF8]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#070A56] text-[13px] font-extrabold text-[#8FF82E]">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-[15px] font-bold text-[#070A56]">{item.title}</h3>
                  <p className="mt-1 text-[13px] text-[#475467]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Monthly Profit Calculator */}
          <div className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm">
            <h3 className="text-[19px] font-extrabold text-[#070A56]">
              Monthly Earnings Calculator
            </h3>
            <p className="mt-1 text-[13px] text-[#667085]">
              Estimate how much you can earn per month with zero upfront capital.
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex justify-between text-[13.5px] font-bold text-[#070A56] mb-1.5">
                  <span>Orders per day</span>
                  <span>{dailyOrders} orders/day</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={dailyOrders}
                  onChange={(e) => setDailyOrders(Number(e.target.value))}
                  className="w-full accent-[#02BC87]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[13.5px] font-bold text-[#070A56] mb-1.5">
                  <span>Average profit per order</span>
                  <span>PKR {avgProfit.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={1500}
                  step={50}
                  value={avgProfit}
                  onChange={(e) => setAvgProfit(Number(e.target.value))}
                  className="w-full accent-[#02BC87]"
                />
              </div>

              <div className="rounded-xl bg-[#070A56] p-5 text-white text-center">
                <span className="text-[12.5px] text-[#C7CCEA]">Estimated Monthly Profit</span>
                <p className="mt-1 text-[30px] font-extrabold text-[#8FF82E] tabular-nums">
                  PKR {monthlyEarnings.toLocaleString()}
                </p>
                <span className="text-[12px] text-white/75">
                  Zero investment · Paid via JazzCash / EasyPaisa / Bank
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Become a Supplier
  if (route === '/supplier') {
    return (
      <div className="bg-white py-10 px-5">
        <div className="mx-auto max-w-[720px]">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-[12.5px] font-semibold text-[#02704D] hover:underline mb-4 inline-flex cursor-pointer"
          >
            ← Back to Markaz Home
          </button>
          <h1 className="text-[28px] font-extrabold text-[#070A56]">
            Become a Markaz Supplier
          </h1>
          <p className="mt-2 text-[14.5px] text-[#475467]">
            Reach hundreds of thousands of resellers and everyday shoppers across Pakistan. Fast 24-hour supplier payouts after delivery.
          </p>

          {supplierSubmitted ? (
            <div className="mt-6 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-6">
              <h2 className="text-[18px] font-extrabold text-[#070A56]">Application Received!</h2>
              <p className="mt-1.5 text-[13.5px] text-[#475467]">
                Our Supplier Operations team in Islamabad will reach out on WhatsApp within 24 hours to onboard your catalog.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSupplierSubmitted(true);
              }}
              className="mt-6 space-y-4 rounded-2xl border border-[#EAECF0] bg-[#F8FAFB] p-6"
            >
              <input required type="text" placeholder="Business / Brand Name" className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-[14px]" />
              <input required type="tel" placeholder="WhatsApp / Contact Number (+92 3XX XXXXXXX)" className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-[14px]" />
              <input required type="text" placeholder="City (e.g. Karachi, Lahore, Faisalabad, Sialkot)" className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-[14px]" />
              <input required type="text" placeholder="Primary Category (e.g. Women's Unstitched, Electronics, Cosmetics)" className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-[14px]" />
              <button
                type="submit"
                className="rounded-full bg-[#02BC87] px-7 py-3 text-[14px] font-extrabold text-[#070A56] hover:bg-[#02a779] cursor-pointer"
              >
                Submit Supplier Application
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // About / Affiliate / Blog / Legal
  const isBlog = route.startsWith('/blog-post');
  return (
    <div className="bg-white py-10 px-5">
      <div className="mx-auto max-w-[900px]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="text-[12.5px] font-semibold text-[#02704D] hover:underline mb-4 inline-flex cursor-pointer"
        >
          ← Back to Markaz Home
        </button>

        {isBlog ? (
          <div>
            <h1 className="text-[28px] font-extrabold text-[#070A56]">
              Markaz Guides & Blog
            </h1>
            <p className="mt-2 text-[14.5px] text-[#475467]">
              Practical guides on Cash on Delivery shopping from China, zero-investment reselling, and dropshipping in Pakistan.
            </p>
            <div className="mt-6 grid md:grid-cols-2 gap-4">
              {[
                {
                  title: 'How to Start Dropshipping in Pakistan Without Investment',
                  desc: 'Learn how thousands of students and home-based entrepreneurs use Markaz to earn monthly income without buying stock.',
                  tag: 'Reselling Guide',
                },
                {
                  title: 'Order from China to Pakistan with Cash on Delivery',
                  desc: 'Factory-direct pricing with Markaz handling freight, air/sea shipping, and customs clearance right to your doorstep.',
                  tag: 'Markaz China',
                },
                {
                  title: 'China to Pakistan Delivery Time & Tracking Explained',
                  desc: 'Understand 10–17 day transit timelines, order verification, and 7-day buyer protection.',
                  tag: 'Logistics',
                },
                {
                  title: 'Best Local Dropshipping Apps in Pakistan (2026)',
                  desc: 'Why Markaz leads with 150,000+ products, Shopify/WooCommerce export, and 24-hour COD profit payouts.',
                  tag: 'Dropshipping',
                },
              ].map((post) => (
                <div key={post.title} className="rounded-xl border border-[#EAECF0] p-5 bg-[#F6FAF8]">
                  <span className="text-[11.5px] font-bold text-[#02704D]">{post.tag}</span>
                  <h2 className="mt-1 text-[16px] font-extrabold text-[#070A56]">{post.title}</h2>
                  <p className="mt-2 text-[13px] text-[#475467] leading-relaxed">{post.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h1 className="text-[28px] font-extrabold text-[#070A56]">
              {route === '/about'
                ? 'About Markaz'
                : route === '/affiliate'
                ? 'Markaz Affiliate Program'
                : route === '/markaz-app-for-pc'
                ? 'Markaz App for PC & Web Portal'
                : route === '/terms-and-conditions'
                ? 'Terms & Conditions'
                : 'Privacy & Confidentiality'}
            </h1>
            <p className="text-[14.5px] leading-relaxed text-[#475467]">
              Markaz is Pakistan's social commerce and wholesale marketplace connecting everyday shoppers and micro-entrepreneurs with trusted Pakistani manufacturers and factory-direct suppliers from China. Every order is backed by Cash on Delivery across 100+ cities in Pakistan and a 7-day return guarantee.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-3">
              <div className="rounded-xl border border-[#EAECF0] p-4 bg-[#F8FAFB]">
                <h3 className="text-[14px] font-extrabold text-[#070A56]">Pakistan Headquarters</h3>
                <p className="mt-1 text-[13px] text-[#475467]">Street No. 34, Sector G-9/1, Islamabad, Pakistan</p>
                <p className="mt-1 text-[13px] text-[#02704D] font-semibold">+92 302 2222277 · hello@markaz.app</p>
              </div>
              <div className="rounded-xl border border-[#EAECF0] p-4 bg-[#F8FAFB]">
                <h3 className="text-[14px] font-extrabold text-[#070A56]">US Office</h3>
                <p className="mt-1 text-[13px] text-[#475467]">2810 North Church Street, Wilmington, DE, 19802</p>
                <p className="mt-1 text-[13px] text-[#02704D] font-semibold">+1 302 8303060 · hello@markaz.app</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
