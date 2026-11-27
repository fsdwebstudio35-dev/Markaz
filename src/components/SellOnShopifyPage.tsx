import React from 'react';
import { Lang } from '../data/translations';

interface SellOnShopifyPageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onOpenDownloadModal: () => void;
}

export const SellOnShopifyPage: React.FC<SellOnShopifyPageProps> = ({
  lang,
  onNavigate,
  onOpenDownloadModal,
}) => {
  const isUr = lang === 'ur';

  const checks = isUr
    ? [
        'اصل Shopify CSV — Products → Import، اور کام ختم',
        'پروڈکٹس ڈرافٹ کے طور پر آتے ہیں، بغیر جائزے کے کچھ لائیو نہیں ہوتا',
        'آپ کی قیمتیں، اور Vendor فیلڈ میں آپ کا اپنا برانڈ',
        'مرکز پورے پاکستان میں ڈیلیوری کرتا ہے — پری پیڈ یا کیش آن ڈیلیوری',
      ]
    : [
        "A real Shopify CSV — Products → Import and you're done",
        'Products arrive as drafts, so nothing goes live unreviewed',
        'Your prices, and your own brand in the Vendor field',
        'Markaz delivers across Pakistan, prepaid or cash on delivery',
      ];

  const steps = isUr
    ? [
        {
          num: '1',
          title: 'جو بیچنا ہے اسے پسندیدہ بنائیں',
          desc: 'مرکز کے کسی بھی پروڈکٹ (پاکستان یا چین) پر ❤️ دبائیں۔ آپ کے پسندیدہ پروڈکٹس ہی وہ کیٹلاگ ہیں جو ایکسپورٹ ٹول پڑھتا ہے۔',
        },
        {
          num: '2',
          title: 'اپنی قیمتیں مقرر کریں',
          desc: 'سب پر ایک مارجن لگائیں یا ہر پروڈکٹ کی الگ قیمت رکھیں۔ مکمل تفصیل ہمیشہ سامنے رہتی ہے — مرکز قیمت، ڈیلیوری، COD فیس، اور ہر فروخت پر آپ کا منافع۔',
        },
        {
          num: '3',
          title: 'Shopify CSV ڈاؤن لوڈ کریں',
          desc: 'ایک فائل، Shopify کے امپورٹر کے مطابق: مرکز کیٹیگریز سے پروڈکٹ ٹائپ اور ٹیگز، ویریئنٹس الگ قطاروں میں، تصاویر منسلک۔',
        },
        {
          num: '4',
          title: 'Products → Import',
          desc: 'اپنے Shopify ایڈمن میں فائل اپ لوڈ کریں اور “Overwrite products with matching handles” پر نشان لگائیں۔ سب کچھ ڈرافٹ کے طور پر آئے گا۔',
        },
      ]
    : [
        {
          num: '1',
          title: 'Favourite what you want to sell',
          desc: 'Tap the heart on any Markaz product, Pakistan or China. Your favourites are the catalogue the export tool reads from.',
        },
        {
          num: '2',
          title: 'Set your prices',
          desc: 'Apply one margin across everything, or price products individually. You always see the full breakdown — Markaz price, delivery, COD fee, and your profit on each sale.',
        },
        {
          num: '3',
          title: 'Download the Shopify CSV',
          desc: "One file shaped for Shopify's importer: product type and tags filled from Markaz categories, variants on their own rows, images attached.",
        },
        {
          num: '4',
          title: 'Products → Import',
          desc: 'Upload it in your Shopify admin and tick “Overwrite products with matching handles”. Everything lands as drafts for you to review and publish.',
        },
      ];

  const storeSetupCards = isUr
    ? [
        {
          title: 'اسٹور کرنسی: PKR',
          desc: 'ایکسپورٹ فائلوں میں سادہ روپے کے اعداد ہوتے ہیں، اس لیے USD اسٹور میں PKR 1,500 کا پروڈکٹ $1,500 بن جائے گا۔',
        },
        {
          title: 'ادائیگی: پری پیڈ یا COD',
          desc: 'دونوں چلتے ہیں۔ ہر مرکز آرڈر آپ خود پلیس کرتے ہیں، اس لیے اپنے Shopify چیک آؤٹ کو اسی کے مطابق رکھیں۔',
        },
        {
          title: 'فلیٹ ریٹ شپنگ',
          desc: 'COD پروڈکٹس پر ڈیلیوری اور کیش ہینڈلنگ فیس ہر پروڈکٹ کے حساب سے ہوتی ہے — اصل رقم ایکسپورٹ کے پرائسنگ مرحلے میں نظر آتی ہے۔ فلیٹ ریٹ اسی حساب سے رکھیں۔ وزن کی بنیاد پر ہرگز نہیں — ایکسپورٹ شدہ پروڈکٹس میں وزن نہیں ہوتا۔',
        },
        {
          title: 'چین کے پروڈکٹس پری پیڈ رہیں',
          desc: 'چین سے آنے والے پروڈکٹس کیش آن ڈیلیوری پر نہیں بیچے جا سکتے اور 10 سے 17 دن لیتے ہیں۔ یہ بات تفصیل میں پہلے سے لکھی ہوتی ہے۔',
        },
      ]
    : [
        {
          title: 'Store currency: PKR',
          desc: 'Export files carry plain rupee numbers, so a PKR 1,500 product would list as $1,500 in a USD store.',
        },
        {
          title: 'Payments: prepaid or COD',
          desc: 'Both work. You place every Markaz order manually, so match your Shopify checkout to how you intend to place it.',
        },
        {
          title: 'Flat-rate shipping',
          desc: 'COD products carry delivery plus a cash-handling fee, set per product — the export’s pricing step shows each product’s real figures. Set a flat rate to cover them, or build them into your prices. Never weight-based — exported products carry no weight.',
        },
        {
          title: 'China products stay prepaid',
          desc: 'China-sourced items cannot be sold cash on delivery and take 10–17 days door-to-door. That note is already written into their descriptions.',
        },
      ];

  const faqs = isUr
    ? [
        {
          q: 'کیا مجھے کوئی Shopify ایپ انسٹال کرنی ہوگی؟',
          a: 'نہیں۔ یہ ایک CSV فائل ہے جو آپ Shopify کے اپنے امپورٹر سے امپورٹ کرتے ہیں۔ نہ کچھ انسٹال ہوتا ہے، نہ کوئی ماہانہ فیس۔',
        },
        {
          q: 'کیا دوبارہ امپورٹ کرنے سے پروڈکٹس ڈبل ہو جائیں گے؟',
          a: 'نہیں، بشرطیکہ آپ “Overwrite products with matching handles” پر نشان لگائیں۔ Shopify فائل کے handle سے پہچان کر انہی پروڈکٹس کو اپ ڈیٹ کرتا ہے۔',
        },
        {
          q: 'کیا گاہکوں کو پتہ چلتا ہے کہ پروڈکٹس مرکز سے ہیں؟',
          a: 'نہیں۔ سپلائر کے نام جان بوجھ کر فائل سے نکال دیے جاتے ہیں، اور Vendor فیلڈ آپ کا ہے — ڈاؤن لوڈ کے وقت اپنا برانڈ نام لکھیں، وہ سب پروڈکٹس پر لگ جائے گا۔',
        },
        {
          q: 'کیا اسٹاک خودکار طور پر سنک ہوتا ہے؟',
          a: 'نہیں۔ ایکسپورٹ اس دن کی قیمتوں اور اسٹاک کا سنیپ شاٹ ہے۔ مہم سے پہلے اور کم از کم ہفتہ وار دوبارہ ایکسپورٹ کریں — دوبارہ ایکسپورٹ مفت ہے۔',
        },
        {
          q: 'ڈیلیوری کون کرتا ہے اور ادائیگی کیسے ملتی ہے؟',
          a: 'مرکز پورے پاکستان میں ڈیلیور کرتا ہے۔ آپ کے اسٹور پر فروخت ہونے پر آپ لائن آئٹم کے SKU سے وہ آرڈر مرکز پر پلیس کرتے ہیں، اور آپ کی قیمت اور مرکز کی قیمت کا فرق آپ کا ہے۔',
        },
        {
          q: 'اگر کوئی تصویر امپورٹ نہ ہو تو؟',
          a: 'مرکز ٹیم کو بتائیں۔ ہر ایکسپورٹ شدہ تصویر ہمارے اپنے پراکسی سے گزرتی ہے تاکہ Shopify کا میڈیا ویلیڈیٹر اسے قبول کرے، اور کسی بھی مسترد فائل کی ہم تحقیق کرتے ہیں۔',
        },
      ]
    : [
        {
          q: 'Do I need to install a Shopify app?',
          a: "No. This is a CSV you import through Shopify's built-in importer. Nothing is installed in your store and there is no monthly app fee.",
        },
        {
          q: 'Will re-importing create duplicate products?',
          a: 'Not if you tick “Overwrite products with matching handles”. Shopify matches on the handle in the file and updates those products in place.',
        },
        {
          q: 'Do my customers see that products come from Markaz?',
          a: 'No. Supplier names are deliberately excluded from the file, and the Vendor field is yours — type your brand name at the download step and it applies to every product.',
        },
        {
          q: 'Does stock sync automatically?',
          a: "No. An export is a snapshot of that day's prices and stock. Re-export before campaigns and at least weekly — re-exports are free, so staying current costs only a few clicks.",
        },
        {
          q: 'Who delivers, and how do I get paid?',
          a: 'Markaz delivers anywhere in Pakistan. When your store sells, you place that order on Markaz using the SKU from the line item, and you keep the difference between your price and the Markaz price.',
        },
        {
          q: 'What if an image fails to import?',
          a: "Tell the Markaz team. Every exported image is served through our own normalising proxy specifically so Shopify's media validator accepts it, and we investigate anything it still rejects.",
        },
      ];

  const handleExportClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Generate and download a sample Shopify-ready CSV
    const csvContent =
      'Handle,Title,Body (HTML),Vendor,Standard Product Type,Custom Product Type,Tags,Published,Option1 Name,Option1 Value,Option2 Name,Option2 Value,Option3 Name,Option3 Value,Variant SKU,Variant Grams,Variant Inventory Tracker,Variant Inventory Qty,Variant Inventory Policy,Variant Fulfillment Service,Variant Price,Variant Compare At Price,Variant Requires Shipping,Variant Taxable,Variant Barcode,Image Src,Image Position,Image Alt Text,Gift Card,SEO Title,SEO Description,Google Shopping / Google Product Category,Google Shopping / Gender,Google Shopping / Age Group,Google Shopping / MPN,Google Shopping / AdWords Grouping,Google Shopping / AdWords Labels,Google Shopping / Condition,Google Shopping / Custom Product,Google Shopping / Custom Label 0,Google Shopping / Custom Label 1,Google Shopping / Custom Label 2,Google Shopping / Custom Label 3,Google Shopping / Custom Label 4,Variant Image,Variant Weight Unit,Variant Tax Code,Cost per item,Included / United States,Price / United States,Compare At Price / United States,Included / International,Price / International,Compare At Price / International,Status\n' +
      'new-thickened-autumn-children-flannel-pajamas,New Thickened Autumn Children Flannel Pajamas,"<p>Comfortable warm flannel pajamas imported directly from China factory.</p>",MyBrand,Clothing,Sleepwear,"kids, winter, pajamas, flannel",true,Size,Medium,,,1001-PJM-M,350,shopify,100,deny,manual,1950,2450,true,false,,https://ais-dev-oapfesmeelhewxp743rbdi-733120606385.asia-northeast1.run.app/assets/aistudio/image_9797baee.png,1,Kids Pajamas,false,,,,,,,,,,new,false,,,,,g,,,1487,true,1950,2450,true,1950,2450,draft\n' +
      'stylish-mens-chronograph-quartz-watch,Stylish Men Chronograph Quartz Watch,"<p>Water resistant elegant luxury watch with stainless steel strap.</p>",MyBrand,Watches,Fashion,"watches, men, accessories",true,Color,Silver,,,2002-WCH-SLV,250,shopify,50,deny,manual,2850,3500,true,false,,https://ais-dev-oapfesmeelhewxp743rbdi-733120606385.asia-northeast1.run.app/markaz/products/watch-1.jpg,1,Men Watch,false,,,,,,,,,,new,false,,,,,g,,,1999,true,2850,3500,true,2850,3500,draft';

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'Markaz_Shopify_Products_Export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div dir={isUr ? 'rtl' : 'ltr'} className="bg-[#FAF7F1] text-[#20243A]">
      <main>
        {/* SECTION 1: HERO */}
        <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#10206E_0%,#070A56_55%)] text-white">
          <div className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
            <span className="inline-flex items-center rounded-full border border-[#8FF82E]/40 bg-[#8FF82E]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#D7FFB0]">
              {isUr ? 'ہر مرکز ری سیلر کے لیے مفت' : 'Free for every Markaz reseller'}
            </span>
            <h1 className="m-0 mt-4 max-w-[18ch] text-[30px] font-semibold leading-[1.12] tracking-tight md:text-[44px]">
              {isUr
                ? 'اپنے Shopify اسٹور پر مرکز کے پروڈکٹس بیچیں'
                : 'Sell Markaz products on your Shopify store'}
            </h1>
            <p className="m-0 mt-4 max-w-[62ch] text-[15px] leading-relaxed text-white/80 md:text-[17px]">
              {isUr
                ? 'اپنے منتخب پروڈکٹس کی Shopify کے لیے تیار CSV اپنی قیمتوں کے ساتھ ڈاؤن لوڈ کریں۔ باقی کام Shopify کا اپنا امپورٹر کرتا ہے — تصاویر، ویریئنٹس اور تفصیلات ساتھ آتی ہیں۔ کوئی ایپ نہیں، کوئی ماہانہ فیس نہیں۔'
                : "Download a Shopify-ready CSV of the products you choose, at the prices you set. Shopify's own importer does the rest — images, variants and descriptions arrive with it. No app to install, no monthly fee, nothing to sync."}
            </p>
            <ul className="m-0 mt-6 grid list-none gap-2 p-0 sm:grid-cols-2">
              {checks.map((chk, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] text-white/90">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#02BC87]/20 text-[#8FF82E]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-check"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </span>
                  <span>{chk}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExportClick}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#02BC87] px-7 text-[14.5px] font-semibold tracking-tight text-[#070A56] transition-colors hover:bg-[#02a779] cursor-pointer"
              >
                <span>{isUr ? 'ایکسپورٹ ٹول کھولیں' : 'Open the export tool'}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`lucide lucide-arrow-right ${isUr ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="inline-flex h-12 items-center rounded-full border border-white/30 px-7 text-[14.5px] font-semibold tracking-tight text-white transition-colors hover:bg-white/10 cursor-pointer"
              >
                {isUr ? 'Shopify امپورٹ گائیڈ پڑھیں' : 'Read the Shopify import guide'}
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: 4 STEPS */}
        <section className="mx-auto w-full max-w-[1100px] px-5 py-12 md:py-16">
          <h2 className="m-0 text-[24px] font-semibold tracking-tight text-[#0B0F4D] md:text-[30px]">
            {isUr ? 'مرکز سے آپ کے Shopify اسٹور تک' : 'From Markaz to your Shopify store'}
          </h2>
          <p className="m-0 mt-1.5 text-[14.5px] text-[#5C6172]">
            {isUr
              ? 'چار مرحلے۔ سب سے زیادہ وقت پروڈکٹس چننے میں لگتا ہے۔'
              : 'Four steps. Choosing the products is the longest part.'}
          </p>
          <ol className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-2">
            {steps.map((st) => (
              <li
                key={st.num}
                className="rounded-2xl border border-[#E7E3DA] bg-white p-5 shadow-xs"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#070A56] text-[13px] font-bold text-white">
                  {st.num}
                </span>
                <h3 className="m-0 mt-3 text-[16px] font-semibold tracking-tight text-[#0B0F4D]">
                  {st.title}
                </h3>
                <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#5C6172]">
                  {st.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* SECTION 3: WHAT SHOPIFY DOES WITH THE FILE */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <div className="rounded-3xl bg-[#070A56] p-6 text-white md:p-9 shadow-md">
            <h2 className="m-0 text-[22px] font-semibold tracking-tight md:text-[27px]">
              {isUr
                ? 'Shopify اس فائل کے ساتھ کیا کرتا ہے'
                : 'What Shopify does with the file'}
            </h2>
            <p className="m-0 mt-3 max-w-[72ch] text-[14.5px] leading-relaxed text-white/85">
              {isUr
                ? 'ہر پروڈکٹ کے ساتھ ایک handle ہوتا ہے جو اس کے نام اور مرکز ID سے بنتا ہے، اسی سے Shopify اسے پہچانتا ہے۔ بعد میں نئی ایکسپورٹ امپورٹ کریں تو Shopify انہی پروڈکٹس کو اپ ڈیٹ کرتا ہے، نئے نہیں بناتا — آپ کے پبلش اور اَن پبلش فیصلے برقرار رہتے ہیں جبکہ قیمتیں اور اسٹاک تازہ ہو جاتے ہیں۔ پروڈکٹ ٹائپ اور ٹیگز مرکز کیٹیگریز سے پہلے سے بھرے آتے ہیں۔'
                : "Each product carries a handle built from its name and Markaz ID, and that handle is how Shopify recognises it. Import a fresh export later and Shopify updates those same products in place rather than creating duplicates — your published and unpublished choices survive while prices and stock refresh. Product type and tags arrive pre-filled from Markaz categories so collections and filters work immediately; for Shopify's own product-category field, accept the suggestion it offers from the title."}
            </p>
          </div>
        </section>

        {/* SECTION 4: SET YOUR SHOPIFY STORE UP LIKE THIS */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <h2 className="m-0 text-[24px] font-semibold tracking-tight text-[#0B0F4D] md:text-[30px]">
            {isUr ? 'اپنا Shopify اسٹور ایسے سیٹ کریں' : 'Set your Shopify store up like this'}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {storeSetupCards.map((card, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#E7E3DA] bg-white p-5 shadow-xs"
              >
                <h3 className="m-0 text-[15px] font-semibold tracking-tight text-[#0B0F4D]">
                  {card.title}
                </h3>
                <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#5C6172]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-[#FBF3E1] p-5 text-[14px] leading-relaxed text-[#8A5A00] border border-[#F0E4C3]">
            <strong className="font-semibold">{isUr ? 'حدود.' : 'The limits.'}</strong>{' '}
            {isUr
              ? 'ایک ایکسپورٹ میں زیادہ سے زیادہ 50 پروڈکٹس، اور روزانہ 100 نئے پروڈکٹس۔ پہلے سے ایکسپورٹ شدہ پروڈکٹس دوبارہ ایکسپورٹ کرنا ہمیشہ مفت ہے۔ ٹول ہر مرکز ری سیلر کے لیے مفت ہے۔'
              : 'Up to 50 products per export and 100 new products per day. Re-exporting products you have already exported is always free, so refreshing prices and stock costs you nothing. The tool is free for every Markaz reseller.'}
          </div>
        </section>

        {/* SECTION 5: SHOPIFY QUESTIONS (FAQ) */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <h2 className="m-0 text-[24px] font-semibold tracking-tight text-[#0B0F4D] md:text-[30px]">
            {isUr ? 'Shopify سے متعلق سوالات' : 'Shopify questions'}
          </h2>
          <dl className="m-0 mt-6 grid gap-4 md:grid-cols-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#E7E3DA] bg-white p-5 shadow-xs"
              >
                <dt className="m-0 text-[15px] font-semibold tracking-tight text-[#0B0F4D]">
                  {faq.q}
                </dt>
                <dd className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#5C6172]">
                  {faq.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SECTION 6: NOT ON SHOPIFY? */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-12 md:pb-16">
          <h2 className="m-0 text-[18px] font-semibold tracking-tight text-[#0B0F4D] md:text-[22px]">
            {isUr ? 'Shopify استعمال نہیں کرتے؟' : 'Not on Shopify?'}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E7E3DA] bg-white px-5 py-4 transition-colors hover:border-[#02BC87] cursor-pointer shadow-xs"
              href="/sell-on-woocommerce"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sell-on-woocommerce');
              }}
            >
              <span className="text-[14.5px] font-semibold tracking-tight text-[#0B0F4D] group-hover:text-[#02704D]">
                {isUr
                  ? 'Shopify کی جگہ WooCommerce استعمال کرتے ہیں؟'
                  : 'Selling on WooCommerce instead'}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`lucide lucide-arrow-right flex-shrink-0 text-[#02704D] ${
                  isUr ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
            <a
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E7E3DA] bg-white px-5 py-4 transition-colors hover:border-[#02BC87] cursor-pointer shadow-xs"
              href="/export-product-data"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/export-product-data');
              }}
            >
              <span className="text-[14.5px] font-semibold tracking-tight text-[#0B0F4D] group-hover:text-[#02704D]">
                {isUr
                  ? 'دیکھیں کہ ایکسپورٹ فائل کے اندر کیا ہوتا ہے'
                  : 'See exactly what is inside the export file'}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`lucide lucide-arrow-right flex-shrink-0 text-[#02704D] ${
                  isUr ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </section>

        {/* SECTION 7: READY TO STOCK YOUR SHOPIFY STORE? */}
        <section className="mx-auto w-full max-w-[1100px] px-5 pb-16 md:pb-20">
          <div className="rounded-3xl border border-[#02BC87]/30 bg-white p-7 text-center md:p-10 shadow-sm">
            <h2 className="m-0 text-[23px] font-semibold tracking-tight text-[#0B0F4D] md:text-[28px]">
              {isUr
                ? 'اپنا Shopify اسٹور بھرنے کے لیے تیار ہیں؟'
                : 'Ready to stock your Shopify store?'}
            </h2>
            <p className="m-0 mx-auto mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-[#5C6172]">
              {isUr
                ? 'مرکز پر چند پروڈکٹس پسندیدہ بنائیں، پھر ایکسپورٹ ٹول کھول کر اپنی پہلی CSV ڈاؤن لوڈ کریں۔'
                : 'Favourite a few products on Markaz, then open the export tool and download your first CSV.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleExportClick}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#02BC87] px-7 text-[14.5px] font-semibold tracking-tight text-[#070A56] transition-colors hover:bg-[#02a779] cursor-pointer"
              >
                <span>{isUr ? 'ایکسپورٹ ٹول کھولیں' : 'Open the export tool'}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`lucide lucide-arrow-right ${isUr ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="inline-flex h-12 items-center rounded-full border border-[#070A56]/25 px-7 text-[14.5px] font-semibold tracking-tight text-[#070A56] transition-colors hover:border-[#070A56] cursor-pointer"
              >
                {isUr ? 'پہلے پروڈکٹس دیکھیں' : 'Browse products first'}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
