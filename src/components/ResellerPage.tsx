import React, { useEffect } from 'react';
import { Lang } from '../data/translations';

interface ResellerPageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onOpenDownloadModal: () => void;
}

const StarRating = () => (
  <div className="stars_group">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="star_rate">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="17"
          viewBox="0 0 18 17"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 0L11.0206 6.21885H17.5595L12.2694 10.0623L14.2901 16.2812L9 12.4377L3.70993 16.2812L5.73056 10.0623L0.440492 6.21885H6.97937L9 0Z"
            fill="#FFA500"
          />
        </svg>
      </div>
    ))}
  </div>
);

export const ResellerPage: React.FC<ResellerPageProps> = ({
  lang,
  onNavigate,
  onOpenDownloadModal,
}) => {
  const isUr = lang === 'ur';

  useEffect(() => {
    const linkId = 'markaz-reseller-css';
    let link = document.getElementById(linkId) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = '/static-pages/css/reseller.css';
      document.head.appendChild(link);
    }
    return () => {
      const el = document.getElementById(linkId);
      if (el) el.remove();
    };
  }, []);

  const row1Reviews = isUr
    ? [
        {
          name: 'Maham Rangoonwala',
          text: '"مرکز نے مجھے ری سیلنگ میں کامیابی کے لیے درکار تمام سہولتیں دی ہیں۔ تیز ڈیلیوری اور معیاری پروڈکٹس نے میرے گاہکوں کی تعداد تیزی سے بڑھانے میں مدد کی۔ میں اس موقع کی شکرگزار ہوں!"',
        },
        {
          name: 'Sadia Malik',
          text: '"مرکز سے جُڑنا میرے لیے زندگی بدل دینے والا تجربہ رہا۔ میں نے صفر سرمایہ کاری سے شروع کیا اور اب ماہانہ ایک لاکھ روپے تک کماتی ہوں! پروڈکٹس کی ورائٹی شاندار ہے اور ایپ استعمال میں بہت آسان ہے۔"',
        },
        {
          name: 'Maham Ali',
          text: '"مرکز نے مجھے بغیر کسی ابتدائی لاگت کے پاکستانی مارکیٹ میں قدم رکھنے کا موقع دیا۔ مجھے پروڈکٹس کا معیار اور کمیونٹی کا تعاون بہت پسند ہے۔ ری سیلنگ شروع کرنے والوں کے لیے بہترین پلیٹ فارم ہے۔"',
        },
        {
          name: 'Umair Khan',
          text: '"میں اضافی آمدنی کا ذریعہ ڈھونڈ رہا تھا، اور مرکز نے میری توقعات سے بڑھ کر دیا۔ ڈیلیوری سسٹم مؤثر ہے، اور اپنا کمیشن خود مقرر کرنے کی سہولت بہت پسند آئی۔ بہت سفارش کرتا ہوں!"',
        },
        {
          name: 'Wali Ullah Shaikh',
          text: '"مرکز نئے کاروباری افراد کے لیے ایک بہترین پلیٹ فارم ہے۔ میں نے گھر سے فروخت شروع کی، اور آمدنی نمایاں رہی ہے۔ لاجسٹکس سپورٹ شاندار ہے، جس سے سیلز کا انتظام آسان ہو جاتا ہے۔"',
        },
        {
          name: 'Hina Raza',
          text: '"مجھے مرکز کمیونٹی کا حصہ بننے پر فخر ہے! ایپ صارف دوست ہے، اور میں 150,000 سے زائد پروڈکٹس تک رسائی حاصل کر سکتی ہوں۔ گھر سے کام کرتے ہوئے کمانا اور جب بھی ضرورت ہو سپورٹ حاصل کرنا بہت خوش آئند ہے۔"',
        },
      ]
    : [
        {
          name: 'Maham Rangoonwala',
          text: '"Markaz has provided me with the tools I need to succeed in reselling. The fast delivery and quality products have helped me grow my customer base quickly. I\'m grateful for this opportunity!"',
        },
        {
          name: 'Sadia Malik',
          text: '"Joining Markaz has been a life-changing experience for me. I started with zero investment and now earn up to PKR 100,000 monthly! The product variety is impressive, and the app is super easy to use."',
        },
        {
          name: 'Maham Ali',
          text: '"Markaz has allowed me to tap into the Pakistani market without any upfront costs. I love the quality of the products and the support from the community. It\'s a great platform for anyone looking to start reselling."',
        },
        {
          name: 'Umair Khan',
          text: '"I was looking for a way to earn extra income, and Markaz has exceeded my expectations. The delivery system is efficient, and I appreciate the flexibility of setting my own commissions. Highly recommended!"',
        },
        {
          name: 'Wali Ullah Shaikh',
          text: '"Markaz is a fantastic platform for new entrepreneurs. I started selling from home, and the earnings have been substantial. The logistics support is excellent, making it easy to manage my sales."',
        },
        {
          name: 'Hina Raza',
          text: '"I love being part of the Markaz community! The app is user-friendly, and I can access over 150,000 products. It\'s empowering to earn money while working from home, and the support is always there when I need it."',
        },
      ];

  const row2Reviews = isUr
    ? [
        {
          name: 'Kumail Khan',
          text: '"مرکز نے میرے آن لائن بیچنے کے انداز میں انقلاب برپا کر دیا ہے۔ ماہانہ ایک لاکھ روپے تک کمانے کی صلاحیت حقیقی ہے! پروڈکٹس کی وسیع اقسام مجھے اپنے گاہکوں کی ضروریات کو مؤثر طریقے سے پورا کرنے میں مدد دیتی ہیں۔"',
        },
        {
          name: 'Imran Syed',
          text: '"میں نے مرکز کے ساتھ اپنا ری سیلنگ کا سفر شروع کیا، اور میں اس سے زیادہ خوش نہیں ہو سکتا تھا۔ یہ پلیٹ فارم کامیابی کے لیے بنایا گیا ہے، اور میں فوری ادائیگیوں کو سراہتا ہوں۔ اپنے شیڈول کے مطابق کمانے کا بہترین طریقہ ہے۔"',
        },
        {
          name: 'Aniqa Mujtaba',
          text: '"مرکز نے میرے لیے بغیر کسی سرمایہ کاری کے اپنا آن لائن بزنس شروع کرنا بہت آسان بنا دیا۔ معیاری پروڈکٹس اور تیز ڈیلیوری نے گاہکوں کا اعتماد جیتنے میں مدد کی۔ میں اس کی پرزور سفارش کرتی ہوں!"',
        },
        {
          name: 'Nadia Hussain',
          text: '"مرکز کا شکریہ، اب میں مالی طور پر اپنے خاندان کی کفالت کر سکتی ہوں۔ ایپ بہت آسان ہے، اور پروڈکٹ رینج وسیع ہے۔ مجھے ری سیلرز کی اس بڑھتی ہوئی کمیونٹی کا حصہ بننا پسند ہے!"',
        },
        {
          name: 'Umair Usman',
          text: '"مرکز نے میرے لیے ری سیلنگ کا عمل بالکل آسان بنا دیا ہے۔ ایپ چلانا آسان ہے، اور میں اپنے فون سے سب کچھ سنبھال لیتا ہوں۔ آمدنی کی صلاحیت زبردست ہے، اور میں اپنے مستقبل کے لیے پرجوش ہوں!"',
        },
        {
          name: 'Tania Khurshid',
          text: '"میں نے کبھی نہیں سوچا تھا کہ میں صفر سرمایہ کاری سے بزنس شروع کر سکتی ہوں، لیکن مرکز نے یہ ممکن بنایا۔ ٹیم کا تعاون شاندار ہے، اور مجھے گھر سے کام کرنے کی آزادی بہت پسند ہے۔"',
        },
      ]
    : [
        {
          name: 'Kumail Khan',
          text: '"Markaz has revolutionized my approach to online selling. The potential to earn up to PKR 100,000 monthly is real! The variety of products ensures I can cater to my customers\' needs effectively."',
        },
        {
          name: 'Imran Syed',
          text: '"I started my reselling journey with Markaz, and I couldn\'t be happier. The platform is designed for success, and I appreciate the quick payouts. It\'s a great way to earn while managing my own schedule."',
        },
        {
          name: 'Aniqa Mujtaba',
          text: '"Markaz has made it easy for me to start my online business without any investment. The quality products and fast delivery options have helped me build trust with my customers. I highly recommend it!"',
        },
        {
          name: 'Nadia Hussain',
          text: '"Thanks to Markaz, I can now support my family financially. The app is intuitive, and the product range is extensive. I love being part of a growing community of resellers!"',
        },
        {
          name: 'Umair Usman',
          text: '"Markaz has simplified the reselling process for me. The app is easy to navigate, and I can manage everything from my phone. The earnings potential is great, and I\'m excited about my future!"',
        },
        {
          name: 'Tania Khurshid',
          text: '"I never thought I could start a business with zero investment, but Markaz made it possible. The support from the team is fantastic, and I love the flexibility of working from home."',
        },
      ];

  const faqs = isUr
    ? [
        {
          question: 'ری سیلنگ کیا ہے؟',
          answer:
            'ری سیلنگ کا مطلب بغیر کسی اسٹاک کے مصنوعات فروخت کرنا ہے۔ آپ مرکز ایپ میں پروڈکٹس منتخب کرتے ہیں، انہیں واٹس ایپ، فیس بک یا انسٹاگرام پر اپنے سرکل میں شیئر کرتے ہیں، اور اپنا مارجن شامل کرتے ہیں۔ جب کوئی آرڈر کرتا ہے، تو مرکز پارسل ڈیلیور کرتا ہے اور رقم وصول کرتا ہے۔',
        },
        {
          question: 'کیا میں واقعی صفر سرمایہ کاری کے ساتھ شروع کر سکتا ہوں؟',
          answer:
            'جی ہاں۔ آپ پہلے سے اسٹاک نہیں خریدتے — آپ مرکز پر صرف اسی وقت آرڈر دیتے ہیں جب آپ کا گاہک اپنے آرڈر کی تصدیق کر لے، لہذا کسی ابتدائی سرمائے کی ضرورت نہیں ہے۔',
        },
        {
          question: 'کیا مرکز ایپ مفت ہے؟',
          answer:
            'جی ہاں۔ ایپ ڈاؤن لوڈ اور استعمال کرنے کے لیے بالکل مفت ہے — کوئی رجسٹریشن یا رکنیت کی فیس نہیں ہے۔',
        },
        {
          question: 'مجھے پیسے کیسے ملیں گے؟',
          answer:
            'آپ ہول سیل قیمت کے اوپر اپنا مارجن مقرر کرتے ہیں۔ مرکز ڈیلیوری پر آپ کے گاہک سے رقم وصول کرتا ہے، اور آرڈر ڈیلیور ہونے کے بعد آپ کا منافع آپ کو ادا کر دیا جاتا ہے۔',
        },
        {
          question: 'کیا مرکز پورے پاکستان میں کیش آن ڈیلیوری فراہم کرتا ہے؟',
          answer:
            'جی ہاں۔ لاجسٹکس پارٹنرز TCS، Leopards اور PostEx کے ذریعے پاکستان کے 90% شہروں میں کیش آن ڈیلیوری کے ساتھ آرڈرز پہنچائے جاتے ہیں۔',
        },
        {
          question: 'میں کون سی مصنوعات دوبارہ بیچ سکتا ہوں؟',
          answer:
            '20+ زمروں میں 150,000 سے زیادہ مصنوعات — کپڑے، گھریلو سامان، کچن کے برتن، آلات، اسلامی اشیاء، کھلونے اور الیکٹرانکس — سب ہول سیل قیمتوں پر۔',
        },
      ]
    : [
        {
          question: 'What is reselling?',
          answer:
            'Reselling means selling products without keeping any stock. You pick products in the Markaz app, share them with your circle on WhatsApp, Facebook or Instagram, and add your own margin. When someone orders, Markaz delivers the parcel and collects the payment.',
        },
        {
          question: 'Can I really start with zero investment?',
          answer:
            "Yes. You don't buy stock upfront — you only place an order on Markaz after your customer has confirmed theirs, so no starting capital is needed.",
        },
        {
          question: 'Is the Markaz app free?',
          answer:
            'Yes. The app is free to download and use — there is no signup or membership fee.',
        },
        {
          question: 'How do I get paid?',
          answer:
            'You set your own margin on top of the wholesale price. Markaz collects the payment from your customer on delivery, and your profit is paid out to you after the order is delivered.',
        },
        {
          question: 'Does Markaz deliver cash on delivery across Pakistan?',
          answer:
            'Yes. Orders are delivered with cash on delivery through logistics partners TCS, Leopards and PostEx, covering 90% of cities in Pakistan.',
        },
        {
          question: 'What products can I resell?',
          answer:
            'Over 150,000 products across 20+ categories — clothing, home goods, kitchenware, appliances, Islamic items, toys and electronics — all at wholesale prices.',
        },
      ];

  return (
    <div className="static-page" dir={isUr ? 'rtl' : 'ltr'}>
      <main>
        <div dir={isUr ? 'rtl' : 'ltr'}>
          {/* SECTION 1: HERO */}
          <section className="hero_section">
            <div className="w-layout-grid grid_section_wrapper">
              <div className="content_wrapper">
                <h1 className="heading-1">
                  {isUr
                    ? 'صفر سرمایہ کاری سے اپنا کاروبار شروع کریں'
                    : 'Start your business with zero investment'}
                </h1>
                <img
                  src="/static-pages/images/phone_mockup.png"
                  loading="lazy"
                  width="354"
                  sizes="(max-width: 479px) 100vw, (max-width: 687px) 93vw, (max-width: 767px) 639px, 100vw"
                  alt="Markaz Reseller App"
                  srcSet="/static-pages/images/phone_mockup-p-500.png 500w, /static-pages/images/phone_mockup.png 639w"
                  className="img_hero"
                />
                <div className="text_body_20">
                  {isUr
                    ? 'لاکھوں ری سیلرز ماہانہ ایک لاکھ روپے تک کما رہے ہیں۔'
                    : 'Hundreds of thousands of resellers making up to PKR 100,000 monthly.'}
                </div>
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="markaz_primay_button w-button cursor-pointer"
                >
                  {isUr ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
                </button>
              </div>
              <div className="hero_image_wrapp is_resller">
                <img
                  src="/static-pages/images/phone_mockup.png"
                  loading="lazy"
                  width="480"
                  sizes="(max-width: 767px) 100vw, 639px"
                  alt="Markaz Reseller App"
                  srcSet="/static-pages/images/phone_mockup-p-500.png 500w, /static-pages/images/phone_mockup.png 639w"
                  className="img_hero responsive"
                />
              </div>
            </div>
            <img
              src="/static-pages/images/vector-205.png"
              loading="lazy"
              sizes="100vw"
              srcSet="/static-pages/images/vector-205-p-500.png 500w, /static-pages/images/vector-205-p-800.png 800w, /static-pages/images/vector-205.png 930w"
              alt=""
              className="slice_bbg"
            />
          </section>

          {/* SECTION 2: UNLOCK POTENTIAL */}
          <section className="body_section">
            <div className="section_wrapper has_spacing">
              <div className="header_cotainer is_center is_medium_spacing">
                <h2 className="heading-2 center is_max_cahracter">
                  {isUr
                    ? 'مرکز کے ساتھ اپنی صلاحیتوں کو بروئے کار لائیں: ماہانہ ایک لاکھ روپے تک کمائیں!'
                    : 'Unlock Your Potential with Markaz: Earn Up to PKR 100,000 Monthly!'}
                </h2>
                <div className="text_body_20 is_center">
                  {isUr
                    ? 'مرکز کے ساتھ پاکستان کے سوشل کامرس انقلاب کا حصہ بنیں، جہاں آپ مانگ والی پروڈکٹس کے وسیع بازار تک رسائی حاصل کر سکتے ہیں۔ اپنے گھر کے سکون سے آن لائن بزنس شروع کریں۔ ہماری ایپ استعمال میں انتہائی آسان ہے تاکہ آپ کو بہترین تجربہ ملے۔ مل کر ہم پاکستان میں 10 لاکھ سے زائد مائیکرو کاروباری افراد بنانا چاہتے ہیں!'
                    : 'Join the social commerce revolution in Pakistan with Markaz, where you can explore an extensive marketplace of in-demand products. Start your online business and sell from the comfort of your home. Our app is designed with user-friendliness in mind, utilizing advanced technology to ensure you have the best experience possible. Together, we aim to create over 1 million micro-entrepreneurs in Pakistan!'}
                </div>
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="markaz_primay_button center w-button cursor-pointer"
                >
                  {isUr ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 3: 3 BENEFITS */}
          <section className="body_section">
            <div className="section_wrapper">
              <div className="w-layout-grid pk_benefit_wrapper">
                <div className="card_large">
                  <div className="image_card_large">
                    <img
                      src="/static-pages/images/reseller_ok.avif"
                      loading="lazy"
                      alt="Quality Products"
                      className="img_benefit_pk"
                    />
                  </div>
                  <div className="text_card_wrap">
                    <div className="heading-4">
                      {isUr ? 'معیاری پروڈکٹس' : 'Quality Products'}
                    </div>
                    <div className="text_body_16">
                      {isUr
                        ? 'مرکز پر 20+ کیٹیگریز میں 150,000 سے زائد معیاری پروڈکٹس دیکھیں۔ ہم براہ راست بہترین مینوفیکچررز اور سپلائرز سے مال لیتے ہیں تاکہ آپ کو ہول سیل ریٹ پر بہترین اشیاء ملیں۔'
                        : 'Discover over 150,000 quality products across 20+ categories at Markaz. We source directly from top manufacturers and suppliers, ensuring you get the best items at wholesale prices.'}
                    </div>
                  </div>
                </div>
                <div className="card_large">
                  <div className="image_card_large">
                    <img
                      src="/static-pages/images/reseller_ok-1.avif"
                      loading="lazy"
                      alt="Doorstep Delivery"
                      className="img_benefit_pk"
                    />
                  </div>
                  <div className="text_card_wrap">
                    <div className="heading-4">
                      {isUr ? 'گھر کی دہلیز پر ڈیلیوری' : 'Doorstep Delivery'}
                    </div>
                    <div className="text_body_16">
                      {isUr
                        ? 'مرکز معروف کوریئر کمپنیوں مثلاً TCS، Leopards، اور PostEx کے ساتھ شراکت دار ہے تاکہ ری سیلرز اور ان کے گاہکوں کو تیز اور مؤثر ڈیلیوری دی جا سکے۔'
                        : 'Markaz partners with the leading logistics partners, including TCS, Leopards, and PostEx, for quick and efficient deliveries to our resellers and their customers.'}
                    </div>
                  </div>
                </div>
                <div className="card_large">
                  <div className="image_card_large">
                    <img
                      src="/static-pages/images/reseller_ok-2.avif"
                      loading="lazy"
                      alt="Higher Earnings"
                      className="img_benefit_pk"
                    />
                  </div>
                  <div className="text_card_wrap">
                    <div className="heading-4">
                      {isUr ? 'زیادہ کمائی' : 'Higher Earnings'}
                    </div>
                    <div className="text_body_16">
                      {isUr
                        ? 'ری سیلرز اپنا من پسند منافع اور سیلنگ چینلز منتخب کرتے ہیں، جبکہ ہم مارکیٹ میں سب سے تیز ادائیگی کی ضمانت دیتے ہیں۔'
                        : 'Resellers choose their preferred commissions and sales channels, while we ensure the fastest payouts in the industry.'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: BENEFITS OF BECOMING RESELLER */}
          <section className="body_section has_background">
            <div className="section_wrapper has_spacing">
              <div className="w-layout-grid benfit_detail_pk">
                <div className="content_wrapper">
                  <div className="heading-2">
                    {isUr
                      ? 'مرکز ری سیلر بننے کے فوائد'
                      : 'Benefits of becoming a Markaz reseller'}
                  </div>
                  <img
                    src="/static-pages/images/man-20on-20a-20globe-203d-20illustration.avif"
                    loading="lazy"
                    alt="Global Reselling"
                    className="pk_benefit _80 on_mobile"
                  />
                  <div className="text_wrapper is_vp_detail">
                    <div className="text_body_20">
                      {isUr
                        ? 'مرکز پاکستان میں ای کامرس میں انقلاب برپا کر رہا ہے، بہترین سپلائرز کے ساتھ تعاون کر کے اور ایک مضبوط ری سیلر نیٹ ورک کو فروغ دے کر اپنے ری سیلرز کو ہر ماہ 100,000 روپے تک کمانے کے لیے بااختیار بنا رہا ہے۔'
                        : 'Markaz is revolutionizing eCommerce in Pakistan, empowering our resellers to earn up to PKR 100,000 each month by collaborating with the best suppliers and fostering a strong reseller network.'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenDownloadModal}
                    className="markaz_primay_button w-button cursor-pointer"
                  >
                    {isUr ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
                  </button>
                </div>
                <img
                  src="/static-pages/images/man-20on-20a-20globe-203d-20illustration.avif"
                  loading="lazy"
                  alt="Global Reselling"
                  className="pk_benefit _80"
                />
              </div>
              <div className="w-layout-grid card_wrapper">
                <div className="card_sm has_border">
                  <img
                    src="/static-pages/images/savings-1-47-201.avif"
                    loading="lazy"
                    width="60"
                    alt=""
                    className="img_feature"
                  />
                  <div className="text_wrapper is_feature">
                    <div className="heading-4">
                      {isUr ? 'صفر سرمایہ کاری کی ضرورت' : 'Zero investment requirement'}
                    </div>
                    <div className="text_body_16 is_secondary">
                      {isUr
                        ? 'ہمارے ری سیلرز محنت کر کے آمدنی حاصل کر کے خوش ہیں۔ اپنا کاروبار شروع کرنے کے لیے انہیں کسی سرمایہ کاری کی ضرورت نہیں ہے۔'
                        : 'Our resellers are happy earning an income by working hard. They do not require any investment to start their business.'}
                    </div>
                  </div>
                </div>
                <div className="card_sm has_border">
                  <img
                    src="/static-pages/images/order-confirmed-2-3-201.avif"
                    loading="lazy"
                    width="60"
                    alt=""
                    className="img_feature"
                  />
                  <div className="text_wrapper is_feature">
                    <div className="heading-4">
                      {isUr ? 'اپنے سوشل سرکل میں فروخت کریں' : 'Sell in your social circle'}
                    </div>
                    <div className="text_body_16 is_secondary">
                      {isUr
                        ? 'ری سیلرز مؤثر طریقے سے فروخت کرنے کے لیے فیس بک، انسٹاگرام، واٹس ایپ وغیرہ پر شیئر کر کے اپنے نیٹ ورک کا فائدہ اٹھاتے ہیں۔'
                        : 'Resellers leverage their network by sharing on Facebook, Instagram, Whatsapp, etc., to sell effectively.'}
                    </div>
                  </div>
                </div>
                <div className="card_sm has_border">
                  <img
                    src="/static-pages/images/money-transfer-2-4-201.avif"
                    loading="lazy"
                    width="60"
                    alt=""
                    className="img_feature"
                  />
                  <div className="text_wrapper is_feature">
                    <div className="heading-4">
                      {isUr
                        ? 'ہم ڈیلیوری اور کیش کلیکشن کو سنبھال کر اسے آسان بناتے ہیں'
                        : 'We make it easy by handling deliveries and cash collection'}
                    </div>
                    <div className="text_body_16 is_secondary">
                      {isUr
                        ? 'گھریلو خواتین اور طلباء بہت سے کاموں میں مصروف رہتے ہیں۔ ہم ڈیلیوری، کیش آن ڈیلیوری کے عمل کو سنبھالتے ہیں، اور معیار سے متعلق واپسیوں اور ریفنڈز کی ضمانت دیتے ہیں۔'
                        : 'Homemakers and students are busy with many things. We manage the delivery, cash on delivery processes, and guarantee quality-related returns and refunds.'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: OUR FEATURES */}
          <section className="body_section">
            <div className="section_wrapper has_spacing">
              <div className="header_cotainer">
                <h2 className="heading-2">{isUr ? 'ہماری خصوصیات' : 'Our Features'}</h2>
              </div>
              <div className="content_section_wrapper">
                <div className="w-layout-grid feature_wrapper">
                  <div className="card_sm">
                    <img
                      src="/static-pages/images/web-20development-20_-20online-2c-20website-2c-20internet-2c-20www-2c-20keyboard-2c-20mouse-2c-20wheelbarrow.avif"
                      loading="lazy"
                      width="60"
                      alt=""
                      className="img_feature"
                    />
                    <div className="text_wrapper is_feature">
                      <div className="heading-4">
                        {isUr ? '150,000+ پروڈکٹس' : '150,000+ products'}
                      </div>
                      <div className="text_body_16 is_secondary">
                        {isUr
                          ? 'ہمارے ری سیلرز متنوع مصنوعات کی ایک تیار کردہ فہرست تک رسائی حاصل کرتے ہیں: کپڑے، گھریلو سامان، آلات، اسلامی اشیاء، کھلونے، اور الیکٹرانکس، جو صارفین کی مختلف ضروریات کو پورا کرتے ہیں۔'
                          : 'Our resellers access a curated list of diverse products: clothing, home goods, appliances, Islamic items, toys, and electronics, catering to various consumer needs.'}
                      </div>
                    </div>
                  </div>
                  <div className="card_sm">
                    <img
                      src="/static-pages/images/rocket-boy-26-201.avif"
                      loading="lazy"
                      width="60"
                      alt=""
                      className="img_feature"
                    />
                    <div className="text_wrapper is_feature">
                      <div className="heading-4">
                        {isUr
                          ? 'سب سے تیزی سے بڑھتی ہوئی کمیونٹی'
                          : 'Fastest Growing Community'}
                      </div>
                      <div className="text_body_16 is_secondary">
                        {isUr
                          ? '3 ملین سے زیادہ ڈاؤن لوڈز کے ساتھ، ہم پاکستان میں ری سیلرز کی سب سے اہم اور تیزی سے بڑھتی ہوئی کمیونٹی ہیں۔'
                          : 'With 3 Million + downloads, we are the most significant and fastest-growing community of resellers in Pakistan.'}
                      </div>
                    </div>
                  </div>
                  <div className="card_sm">
                    <img
                      src="/static-pages/images/dream-73-201.avif"
                      loading="lazy"
                      width="60"
                      alt=""
                      className="img_feature"
                    />
                    <div className="text_wrapper is_feature">
                      <div className="heading-4">
                        {isUr ? '90% شہر کور کیے گئے' : '90% Cities Covered'}
                      </div>
                      <div className="text_body_16 is_secondary">
                        {isUr
                          ? 'سب سے جامع دہلیز پر ترسیل کا نیٹ ورک۔ ہمارے لاجسٹکس پارٹنرز Leopards، TCS اور PostEx تیز ترین ترسیل کے وقت کا وعدہ کرتے ہیں۔'
                          : 'Most comprehensive doorstep delivery network. Our logistics partners Leopards, TCS and PostEx promise the quickest delivery time.'}
                      </div>
                    </div>
                  </div>
                  <div className="card_sm">
                    <img
                      src="/static-pages/images/daenerys-targaryen-93-201.avif"
                      loading="lazy"
                      width="60"
                      alt=""
                      className="img_feature"
                    />
                    <div className="text_wrapper is_feature">
                      <div className="heading-4">
                        {isUr ? 'خواتین کو بااختیار بنانا' : 'Empowering Women'}
                      </div>
                      <div className="text_body_16 is_secondary">
                        {isUr
                          ? 'پاکستان میں صرف 20 فیصد خواتین افرادی قوت کا حصہ ہیں۔ 50% + ری سیلرز خواتین ہونے کے ساتھ، ہم پاکستانی خواتین کو افرادی قوت کا حصہ بننے اور معیشت میں اپنا کردار ادا کرنے کے لیے بااختیار بناتے ہیں۔'
                          : 'Only 20% of women are part of the workforce in Pakistan. With 50% + resellers being women, we empower Pakistani women to become a part of the workforce and play a role in the economy.'}
                      </div>
                    </div>
                  </div>
                  <div className="card_sm">
                    <img
                      src="/static-pages/images/bitcoin-46-201.avif"
                      loading="lazy"
                      width="60"
                      alt=""
                      className="img_feature"
                    />
                    <div className="text_wrapper is_feature">
                      <div className="heading-4">
                        {isUr ? 'سب سے زیادہ کمائی' : 'Highest Earning'}
                      </div>
                      <div className="text_body_16 is_secondary">
                        {isUr
                          ? 'ہمارے ری سیلرز 50% تک کماتے ہیں، ان کو مزید کمانے اور اپنے طرز زندگی کو بہتر بنانے کے لیے بااختیار بناتے ہیں۔'
                          : 'Our resellers earn as high as 50%, Empowering them to earn more and improve their lifestyle.'}
                      </div>
                    </div>
                  </div>
                  <div className="card_sm">
                    <img
                      src="/static-pages/images/money-transfer-3-18-201.avif"
                      loading="lazy"
                      width="60"
                      alt=""
                      className="img_feature"
                    />
                    <div className="text_wrapper is_feature">
                      <div className="heading-4">
                        {isUr ? 'صارفین کی طرف سے پسندیدہ' : 'Loved by customers'}
                      </div>
                      <div className="text_body_16 is_secondary">
                        {isUr
                          ? 'ہمارے 80%+ صارفین شدید مایوس ہوں گے اگر مرکز کا وجود ختم ہو جائے۔ بہتر خدمات فراہم کرنے کے ہمارے عزم کی تصدیق کرتا ہے۔'
                          : '80%+ of our customers would be highly disappointed if Markaz stopped existing. Affirming our resolve to provide better services.'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 6: EDITORIAL / SEO */}
          <section className="body_section">
            <div className="section_wrapper has_spacing">
              <div className="header_cotainer">
                <h2 className="heading-2">
                  {isUr
                    ? 'پاکستان میں ری سیلنگ ایپس: گھر بیٹھے کمائی'
                    : 'Reselling apps in Pakistan: earning from home'}
                </h2>
              </div>
              <div className="content_section_wrapper">
                <div className="text_wrapper is_vp_detail">
                  <div className="text_body_20">
                    {isUr ? (
                      <>
                        ری سیلنگ ایپس نے پاکستان میں گھر سے کمانا ایک معمول کا کام بنا دیا ہے — گھریلو خواتین، طلباء اور تنخواہ دار لوگ دکان کرایہ پر لیے بغیر یا اسٹاک خریدے بغیر اپنے فارغ وقت میں فروخت کرتے ہیں۔ ماڈل آسان ہے: ہول سیل قیمت پر مصنوعات منتخب کریں، انہیں واٹس ایپ یا فیس بک پر اپنے سرکل میں شیئر کریں، اپنا مارجن شامل کریں، اور ایپ پارسل فراہم کرتی ہے اور رقم جمع کرتی ہے۔ یہ دیکھنے کے لیے کہ آپ کے حلقے میں کیا فروخت ہوتا ہے{' '}
                        <a
                          href="/shop/categories"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/shop/categories');
                          }}
                          className="inline_text_link"
                        >
                          مرکز کے تمام زمرے
                        </a>{' '}
                        دیکھ کر شروع کریں —{' '}
                        <a
                          href="/shop/home-page/Home%20Essentials"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/shop/home-page/Home Essentials');
                          }}
                          className="inline_text_link"
                        >
                          ہوم ضروری اشیاء
                        </a>{' '}
                        اور{' '}
                        <a
                          href="/shop/home-page/Kitchenware"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/shop/home-page/Kitchenware');
                          }}
                          className="inline_text_link"
                        >
                          کچن کے برتن
                        </a>{' '}
                        مقبول پہلے انتخاب ہیں کیونکہ صارفین انہیں بار بار آرڈر کرتے ہیں۔
                      </>
                    ) : (
                      <>
                        Reselling apps have made earning from home a normal job in Pakistan — homemakers, students and salaried people sell in their spare time without renting a shop or buying stock. The model is simple: pick products at wholesale price, share them with your circle on WhatsApp or Facebook, add your margin, and the app delivers the parcel and collects the cash. Start by browsing{' '}
                        <a
                          href="/shop/categories"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/shop/categories');
                          }}
                          className="inline_text_link"
                        >
                          all categories on Markaz
                        </a>{' '}
                        to see what sells in your circle —{' '}
                        <a
                          href="/shop/home-page/Home%20Essentials"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/shop/home-page/Home Essentials');
                          }}
                          className="inline_text_link"
                        >
                          Home Essentials
                        </a>{' '}
                        and{' '}
                        <a
                          href="/shop/home-page/Kitchenware"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/shop/home-page/Kitchenware');
                          }}
                          className="inline_text_link"
                        >
                          Kitchenware
                        </a>{' '}
                        are popular first picks because customers reorder them.
                      </>
                    )}
                  </div>
                  <div className="text_body_20">
                    {isUr ? (
                      <>
                        اگر آپ باقاعدہ آن لائن اسٹور چلانا چاہتے ہیں، تو{' '}
                        <a
                          href="/dropshipping-portal"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/dropshipping-portal');
                          }}
                          className="inline_text_link"
                        >
                          مرکز ڈراپ شپنگ پورٹل
                        </a>{' '}
                        اسی کیٹلاگ کو شاپائفائی اور وو کامرس اسٹورز سے جوڑتا ہے۔ اور ایپ منتخب کرنے سے پہلے اپنے اختیارات کا موازنہ کریں: ہماری گائیڈز مصنوعات، ادائیگیوں اور کیش آن ڈیلیوری کو واضح نمبروں میں بیان کرتی ہیں۔
                      </>
                    ) : (
                      <>
                        If you would rather run a proper online store, the{' '}
                        <a
                          href="/dropshipping-portal"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/dropshipping-portal');
                          }}
                          className="inline_text_link"
                        >
                          Markaz dropshipping portal
                        </a>{' '}
                        connects the same catalogue to Shopify and WooCommerce stores. And before choosing an app, compare your options: our guides{' '}
                        <a
                          href="/blog-post"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/blog-post');
                          }}
                          className="inline_text_link"
                        >
                          reselling apps in Pakistan compared
                        </a>{' '}
                        and{' '}
                        <a
                          href="/blog-post"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/blog-post');
                          }}
                          className="inline_text_link"
                        >
                          Daraz vs Markaz for resellers
                        </a>{' '}
                        break down products, payouts and cash on delivery in plain numbers.
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 7: DARK PK BANNER */}
          <section className="body_section">
            <div className="cta_wrapper is_banner is_pk_banner">
              <div className="cta_wrapper_inner">
                <div className="text_24_medium is_white has_max_ch">
                  {isUr
                    ? 'مرکز ایپ کے ساتھ اپنا آن لائن ری سیلنگ کا کاروبار شروع کریں۔'
                    : 'Start your very own online reselling business with Markaz App.'}
                </div>
                <button
                  type="button"
                  onClick={onOpenDownloadModal}
                  className="markaz_primay_button middle w-button cursor-pointer"
                >
                  {isUr ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 8: WHAT OUR HAPPY CUSTOMERS SAY (MARQUEE SLIDER) */}
          <section className="body_section">
            <div className="section_wrapper has_spacing has_padding">
              <div className="header_cotainer has_padding">
                <h2 className="heading-2 is_testimonial">
                  {isUr ? 'ہمارے خوش گاہک کیا کہتے ہیں' : 'What Our Happy Customers Say'}
                </h2>
              </div>
              <div className="content_section_wrapper has_padding">
                <div className="marquee_wrapper">
                  {/* Track 1: Moving rightwards */}
                  <div className="marquee_track marquee_right">
                    {[...row1Reviews, ...row1Reviews].map((item, idx) => (
                      <div key={`r1-${idx}`} className="card_sm is_testimonial">
                        <div className="text_body_16 is_max_character">{item.text}</div>
                        <div className="review">
                          <div className="heading-6">{item.name}</div>
                          <StarRating />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Track 2: Moving leftwards */}
                  <div className="marquee_track marquee_left" style={{ marginTop: '1.5rem' }}>
                    {[...row2Reviews, ...row2Reviews].map((item, idx) => (
                      <div key={`r2-${idx}`} className="card_sm is_testimonial">
                        <div className="text_body_16 is_max_character">{item.text}</div>
                        <div className="review">
                          <div className="heading-6">{item.name}</div>
                          <StarRating />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 9: BACKERS BANNER */}
          <section className="body_section">
            <div className="section_wrapper">
              <div className="content_section_wrapper">
                <div className="cta_wrapper is_backer_banner">
                  <div className="w-layout-grid partner_wrap is_on_baner">
                    <div className="investor_wrapper">
                      <div className="investor_bx">
                        <img
                          src="/static-pages/images/ycombinator-ar21-201.png"
                          loading="lazy"
                          width="269"
                          alt="Y Combinator"
                          className="backer_logo"
                        />
                      </div>
                      <div className="investor_bx">
                        <img
                          src="/static-pages/images/card-1.png"
                          loading="lazy"
                          alt="Indus Valley Capital"
                          className="backer_logo"
                        />
                      </div>
                    </div>
                    <div className="heading-2 is_white is_middle">
                      {isUr ? 'ہمارے عالمی سطح کے معاونین' : 'Our World Class Backers'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="doted_circel"></div>
          </section>

          {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
          <section className="body_section">
            <div className="section_wrapper has_spacing">
              <div className="header_cotainer">
                <h2 className="heading-2">
                  {isUr ? 'اکثر پوچھے جانے والے سوالات' : 'Frequently asked questions'}
                </h2>
              </div>
              <div className="content_section_wrapper">
                <div className="w-layout-grid feature_wrapper is_faq">
                  {faqs.map((faq, index) => (
                    <div key={index} className="card_sm has_border">
                      <div className="text_wrapper is_feature">
                        <h3 className="heading-4">{faq.question}</h3>
                        <div className="text_body_16 is_secondary">{faq.answer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 11: BOTTOM CTA */}
          <section className="body_section">
            <div className="section_wrapper has_spacing"></div>
            <div className="doted_circel"></div>
            <div className="cta_wrapper is_white_background">
              <div className="w-layout-grid cta_grid_wrap has_padding is_reseller">
                <div className="content_wrapper is_large_spacing is_center">
                  <div className="heading-2">
                    {isUr
                      ? 'ابھی مرکز ری سیلر بنیں! بولڈ اور خود مختار بنیں'
                      : 'Become a Markaz Reseller Now! Be Bold and Independent'}
                  </div>
                  <div className="cta_text_wrapp">
                    <div className="text_body_20">
                      {isUr
                        ? 'مرکز ہر پاکستانی کو اپنا کاروبار شروع کر کے آن لائن کمانے میں سہولت فراہم کرتا ہے۔ ہم ہول سیل قیمت پر ذاتی طور پر تیار کردہ معیاری مصنوعات فراہم کرتے ہیں۔ ہمارے اراکین کو گھر سے کام کرنے اور اپنے خاندانوں کے ساتھ زیادہ وقت گزارنے کی لچک ملتی ہے۔'
                        : 'Markaz facilitates every Pakistani to earn online by starting their own business. We provide personally curated quality products at a wholesale price. Our members get the flexibility of working from home and spending more time with their families.'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenDownloadModal}
                    className="mrkaz_btn_secondary w-button cursor-pointer"
                  >
                    {isUr ? 'ایپ ڈاؤن لوڈ کریں' : 'Download the App'}
                  </button>
                </div>
                <div className="image_cta_wrapp no_background">
                  <img
                    src="/static-pages/images/marketing-5-46-201.png"
                    loading="lazy"
                    sizes="(max-width: 479px) 100vw, (max-width: 767px) 54vw, (max-width: 991px) 76vw, 750px"
                    srcSet="/static-pages/images/marketing-5-46-201-p-500.png 500w, /static-pages/images/marketing-5-46-201.png 750w"
                    alt="Start selling with Markaz"
                    className="img_drawkit"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
