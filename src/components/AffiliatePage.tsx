import React, { useState } from 'react';
import { Lang } from '../data/translations';

interface AffiliatePageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onOpenDownloadModal: () => void;
}

export const AffiliatePage: React.FC<AffiliatePageProps> = ({
  lang,
  onNavigate,
  onOpenDownloadModal,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const whoItFor = [
    {
      title: 'Creators & influencers',
      desc: 'Turn followers into income with your code and content — no 100k following required.',
      icon: '✨',
    },
    {
      title: 'Resellers & shopkeepers',
      desc: 'Already sell to customers? Earn extra by referring them to Markaz deals.',
      icon: '🛍️',
    },
    {
      title: 'Students & home earners',
      desc: 'Earn from your phone in your spare time — free to join, no investment.',
      icon: '📱',
    },
    {
      title: 'WhatsApp & Facebook sellers',
      desc: 'Share products in your groups and chats and earn on every order.',
      icon: '💬',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Apply',
      desc: 'Fill out the quick application form. Tell us about your platform and audience.',
    },
    {
      step: '2',
      title: 'Get approved',
      desc: 'Our team reviews within 2–3 business days and sends your unique discount code.',
    },
    {
      step: '3',
      title: 'Start earning',
      desc: 'Complete tasks, share your code, earn cash and points — withdraw anytime.',
    },
  ];

  const waysToEarn = [
    {
      title: 'Cash Rewards',
      desc: 'Earn cash for every approved content submission — unboxing videos, reviews, story shoutouts, and more.',
      badge: 'Up to Rs. 500 per task',
      color: 'bg-[#ECFDF3] border-[#D1FADF] text-[#02704D]',
    },
    {
      title: 'Discount Code Commission',
      desc: 'Your personal discount code earns you a commission every time a customer uses it at checkout.',
      badge: 'Passive income on every order',
      color: 'bg-[#EFF8FF] border-[#B9E6FE] text-[#175CD3]',
    },
    {
      title: 'Product Vouchers',
      desc: 'Accumulate points from approved posts and redeem them for free product vouchers on the Markaz app.',
      badge: '200 pts = Rs. 1,000 voucher',
      color: 'bg-[#FDF2F8] border-[#FCCDE8] text-[#BE185D]',
    },
  ];

  const whyConvert = [
    { title: 'Cash on delivery', desc: 'Pay on arrival in PKR — the payment method Pakistan trusts most.', icon: '💵' },
    { title: '7-day returns', desc: 'Buyer protection on every order builds instant confidence.', icon: '🔄' },
    { title: 'Factory & best prices', desc: 'Direct-from-source pricing your audience won’t find cheaper.', icon: '🏷️' },
    { title: 'No minimum order', desc: 'Followers can buy a single product — no bulk needed.', icon: '📦' },
    { title: 'Trusted Pakistani sellers', desc: 'A curated marketplace, not random shops.', icon: '🇵🇰' },
    { title: 'China, handled', desc: 'Factory-direct from China in 10–17 days — freight & customs door-to-door.', icon: '🇨🇳' },
  ];

  const testimonials = [
    {
      name: 'Sara A.',
      handle: '@sara_pk',
      text: 'I made Rs. 8,000 in my first month just sharing products I already use. Super easy!',
      stars: 5,
    },
    {
      name: 'Ali K.',
      handle: '@ali_creates',
      text: 'The discount code commission is amazing. My followers love the deals and I earn every time.',
      stars: 5,
    },
    {
      name: 'Hira M.',
      handle: '@hira.lifestyle',
      text: 'Markaz affiliate is the most transparent program I’ve joined. Payments are always on time.',
      stars: 5,
    },
    {
      name: 'Usman T.',
      handle: '@usman_tech',
      text: 'Really good for micro-influencers. You don’t need 100k followers to start earning.',
      stars: 5,
    },
  ];

  const gettingStartedSteps = [
    { title: 'Create your account', desc: 'Sign up with your email and Pakistani mobile number.' },
    { title: 'Fill out the application', desc: 'Tell us about your platform, follower count, and content style.' },
    { title: 'Wait for approval', desc: 'Our team reviews within 2–3 business days.' },
    { title: 'Get your dashboard', desc: 'Access tasks, your discount code, and track earnings.' },
    { title: 'Submit content and earn', desc: 'Post, submit the link, and get paid on approval.' },
  ];

  const faqs = [
    {
      q: 'Is it free to join the Markaz Affiliate Program?',
      a: 'Yes, joining the Markaz Affiliate Program is 100% free with no joining fees or hidden charges.',
    },
    {
      q: 'Do I need a website or a big following?',
      a: 'No website or massive following is required! Micro-influencers, students, and WhatsApp group admins with even a small audience can start earning immediately.',
    },
    {
      q: 'How do I earn as a Markaz affiliate?',
      a: 'You earn through three channels: cash rewards for submitting content (like videos/reels), commission on orders placed using your unique discount code, and points redeemable for free vouchers.',
    },
    {
      q: 'How and when do I get paid?',
      a: 'Earnings are securely transferred directly to your Easypaisa, JazzCash, or bank account upon request.',
    },
    {
      q: 'What’s the difference between the affiliate and reseller programs?',
      a: 'The affiliate program pays you for content and discount code referrals without buying stock. The reseller program allows you to sell products at your own margin.',
    },
    {
      q: 'Why will my audience actually buy from Markaz?',
      a: 'Your audience gets Cash on Delivery across Pakistan, factory-best prices, 7-day easy returns, and a massive catalog of trusted products.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1D2939]" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <div className="bg-[#070A56] text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#02BC87]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 bg-[#02BC87]/20 border border-[#02BC87]/40 text-[#8FF82E] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              + MARKAZ AFFILIATE PROGRAM
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
              Earn in PKR by sharing products Pakistan loves
            </h1>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              Pakistan’s cash-on-delivery marketplace pays you to refer shoppers. Share your code and content, earn cash, commission and product vouchers — no website, no inventory, no investment.
            </p>
            <ul className="space-y-3 text-sm font-medium text-gray-200">
              <li className="flex items-center gap-2">
                <span className="text-[#8FF82E]">✔</span> Cash rewards for every approved task
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#8FF82E]">✔</span> Commission on every order via your discount code
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#8FF82E]">✔</span> Redeem points for free product vouchers
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#8FF82E]">✔</span> No inventory, no delivery hassle — Markaz handles it
              </li>
            </ul>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="bg-[#02BC87] hover:bg-[#029E71] text-white px-8 py-4 rounded-xl font-extrabold text-base shadow-xl transition transform hover:scale-105 cursor-pointer"
              >
                Start earning — it’s free →
              </button>
              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-base transition cursor-pointer"
              >
                Sign in
              </button>
            </div>
            <div className="pt-4 flex items-center gap-6 text-xs text-gray-300 font-semibold flex-wrap">
              <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/10">FREE to join</span>
              <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/10">COD in PKR</span>
              <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/10">No website needed</span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-[#0B1066] to-[#040638] p-6 rounded-3xl border border-white/15 shadow-2xl w-full max-w-md relative">
              <div className="absolute -top-4 -right-4 bg-[#02BC87] text-[#070A56] font-extrabold text-xs px-4 py-1.5 rounded-full shadow-lg">
                No website
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white/10 p-4 rounded-2xl">
                  <span className="text-sm font-bold">Affiliate Dashboard</span>
                  <span className="text-xs text-[#8FF82E] font-bold">Active ✨</span>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl space-y-2 border border-white/10">
                  <span className="text-xs text-gray-400">Total Earnings</span>
                  <div className="text-2xl font-extrabold text-[#8FF82E]">PKR 34,500</div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#8FF82E] h-full w-3/4" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-[11px] text-gray-400">Discount Code</span>
                    <div className="text-sm font-bold text-white mt-0.5">MARKAZ20</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-[11px] text-gray-400">Referral Orders</span>
                    <div className="text-sm font-bold text-white mt-0.5">142 orders</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker Bar */}
      <div className="bg-[#02BC87] text-[#070A56] py-3 font-extrabold text-xs sm:text-sm tracking-wider uppercase overflow-x-auto no-scrollbar whitespace-nowrap px-4">
        <div className="flex items-center justify-around gap-8">
          <span>💸 CASH REWARDS ON EVERY ORDER</span>
          <span>•</span>
          <span>⚡ COMMISSION ON EVERY ORDER</span>
          <span>•</span>
          <span>🎁 FREE PRODUCT VOUCHERS</span>
          <span>•</span>
          <span>📱 EARN FROM YOUR PHONE</span>
          <span>•</span>
          <span>🚀 FREE TO JOIN</span>
          <span>•</span>
          <span>🌐 NO WEBSITE NEEDED</span>
        </div>
      </div>

      {/* Who it's for */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-3xl">👯</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">Who it’s for</h2>
          <p className="text-gray-600 text-base">If you can share a link or make a post, you can earn with Markaz.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whoItFor.map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <span className="text-3xl">{item.icon}</span>
              <h3 className="text-lg font-bold text-[#1D2939]">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="pt-12 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-3xl">⚡</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">How it works</h2>
            <p className="text-gray-600 text-base">Three simple steps to start earning</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, idx) => (
              <div key={idx} className="bg-[#F9FAFB] rounded-3xl p-8 border border-gray-200 space-y-4 relative">
                <div className="w-10 h-10 rounded-full bg-[#070A56] text-white flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-[#1D2939]">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three ways to earn */}
        <div className="pt-12 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-3xl">💰</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">Three ways to earn</h2>
            <p className="text-gray-600 text-base">Stack your income with every post you make</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {waysToEarn.map((way, idx) => (
              <div key={idx} className={`rounded-3xl p-8 border ${way.color} flex flex-col justify-between shadow-sm space-y-6`}>
                <div className="space-y-3">
                  <span className="inline-block bg-white px-3 py-1 rounded-full text-xs font-bold shadow-xs">{way.badge}</span>
                  <h3 className="text-2xl font-extrabold text-[#1D2939]">{way.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{way.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="bg-[#070A56] text-white py-3 rounded-xl font-bold text-sm hover:bg-[#10206E] transition cursor-pointer"
                >
                  Start earning →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why your referrals actually convert */}
      <div className="bg-[#070A56] text-white py-20 px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-3xl">🔥</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold">Why your referrals actually convert</h2>
          <p className="text-gray-300 text-base">Markaz makes the sale easy — so the people you refer actually buy.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyConvert.map((item, idx) => (
            <div key={idx} className="bg-white/10 rounded-3xl p-6 border border-white/15 space-y-3 backdrop-blur-sm">
              <span className="text-3xl">{item.icon}</span>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center pt-4">
          <span className="inline-block bg-white/20 border border-white/25 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold">
            🚚 Cash on delivery across Karachi, Lahore, Faisalabad, Islamabad, Rawalpindi, Peshawar — and beyond.
          </span>
        </div>
      </div>

      {/* What affiliates say */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-3xl">💚</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">What affiliates say</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex text-amber-500">{'★'.repeat(t.stars)}</div>
                <p className="text-sm text-gray-700 leading-relaxed">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#070A56] text-white flex items-center justify-center font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#101828]">{t.name}</h4>
                  <span className="text-xs text-gray-500">{t.handle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Affiliate or reseller */}
      <div className="bg-[#F9FAFB] py-20 px-4 sm:px-6 lg:px-8 border-y border-gray-200">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-3xl">🤔</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">Affiliate or reseller — which is for you?</h2>
            <p className="text-gray-600 text-sm">Two free ways to earn from home with Markaz. Pick one, or do both.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Affiliate Column */}
            <div className="bg-white rounded-3xl p-8 border-2 border-[#02BC87] shadow-lg relative flex flex-col justify-between space-y-6">
              <span className="absolute -top-3.5 right-6 bg-[#02BC87] text-white text-xs font-extrabold px-4 py-1 rounded-full uppercase">
                You're here
              </span>
              <div className="space-y-4">
                <h3 className="text-2xl font-extrabold text-[#1D2939]">Affiliate</h3>
                <ul className="space-y-3 text-sm text-gray-700 font-medium">
                  <li className="flex items-center gap-2">✔ Share your code & content</li>
                  <li className="flex items-center gap-2">✔ Earn cash + commission on orders</li>
                  <li className="flex items-center gap-2">✔ Best if you already have an audience</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="bg-[#02BC87] hover:bg-[#029E71] text-white py-3 rounded-xl font-bold transition cursor-pointer"
              >
                Join affiliate program
              </button>
            </div>

            {/* Reseller Column */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Sibling program</span>
                <h3 className="text-2xl font-extrabold text-[#1D2939]">Reseller / Dropshipping</h3>
                <ul className="space-y-3 text-sm text-gray-700 font-medium">
                  <li className="flex items-center gap-2">✔ Sell products at your own margin</li>
                  <li className="flex items-center gap-2">✔ Markaz handles delivery & COD</li>
                  <li className="flex items-center gap-2">✔ Best if you want your own store</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/reseller-pk')}
                className="bg-[#070A56] hover:bg-[#10206E] text-white py-3 rounded-xl font-bold transition cursor-pointer"
              >
                Explore reselling →
              </button>
            </div>
          </div>

          <div className="text-center pt-4">
            <p className="text-sm font-semibold text-gray-600">
              Want your own online store with no stock?{' '}
              <button type="button" onClick={() => onNavigate('/dropshipping-portal')} className="text-[#02704D] hover:underline cursor-pointer">
                Start with the dropshipping portal →
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* How to get started */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-3xl">🚀</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">How to get started</h2>
          <p className="text-gray-600 text-sm">Your path from application to first payout</p>
        </div>
        <div className="space-y-4">
          {gettingStartedSteps.map((step, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex items-center gap-6">
              <div className="w-10 h-10 rounded-full bg-[#070A56] text-white flex items-center justify-center font-bold text-sm shrink-0">
                {idx + 1}
              </div>
              <div>
                <h4 className="font-bold text-base text-[#101828]">{step.title}</h4>
                <p className="text-xs sm:text-sm text-gray-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Frequently Asked Questions</h2>
          <p className="text-sm text-gray-500">Everything you need to know about joining and earning.</p>
        </div>
        <div className="divide-y divide-gray-200 bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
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

      {/* Learn More Footer Links */}
      <div className="bg-[#F9FAFB] border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-[#101828]">📚 LEARN MORE</h4>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#475467]">
            <a href="#start" onClick={(e) => { e.preventDefault(); onOpenDownloadModal(); }} className="hover:text-[#02704D] hover:underline">How to start affiliate marketing in Pakistan</a>
            <span>•</span>
            <a href="#investment" onClick={(e) => { e.preventDefault(); onOpenDownloadModal(); }} className="hover:text-[#02704D] hover:underline">Affiliate marketing without investment</a>
            <span>•</span>
            <a href="#reselling" onClick={(e) => { e.preventDefault(); onOpenDownloadModal(); }} className="hover:text-[#02704D] hover:underline">Affiliate vs reselling in Pakistan</a>
            <span>•</span>
            <a href="/shop" onClick={(e) => { e.preventDefault(); onNavigate('/shop'); }} className="hover:text-[#02704D] hover:underline">Shop Markaz</a>
            <span>•</span>
            <a href="/china" onClick={(e) => { e.preventDefault(); onNavigate('/china'); }} className="hover:text-[#02704D] hover:underline">Shop from China</a>
            <span>•</span>
            <a href="/reseller-pk" onClick={(e) => { e.preventDefault(); onNavigate('/reseller-pk'); }} className="hover:text-[#02704D] hover:underline">Start reselling</a>
          </div>
        </div>
      </div>
    </div>
  );
};
