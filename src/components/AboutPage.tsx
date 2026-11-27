import React, { useEffect } from 'react';
import { Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (route: string) => void;
  onOpenDownloadModal?: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  lang,
  onNavigate,
}) => {
  const isUr = lang === 'ur';

  useEffect(() => {
    const linkId = 'markaz-about-css';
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

  const values = isUr
    ? [
        {
          title: 'حدود سے آگے بڑھیں',
          desc: 'ہم اپنے ہر کام میں بہترین بننے کی کوشش کرتے ہیں اور انکساری کے ساتھ ستاروں کو چھونے کا ہدف رکھتے ہیں۔ ہم کبھی پیچھے نہیں ہٹتے اور بہترین سے بہترین نتائج کو بھی مزید بہتر بنانے کی کوشش کرتے ہیں۔',
          image: '/static-pages/about/66c3429f409b3d6424bb7931_jan-kohl-NIKDyh6iya0-unsplash.jpg',
          items: [
            'ہم بے خوف ہیں',
            'ہم رائج طریقوں کو چیلنج کرتے ہیں اور وجہ پوچھتے ہیں',
            'ہم تجربہ کرنے میں نہیں ہچکچاتے اور لوگوں کو ترغیب دیتے ہیں کہ کوشش کریں، جلد ناکام ہوں اور سیکھیں',
          ],
        },
        {
          title: 'عمل کو ترجیح دیں',
          desc: 'عمل ہی سستی کو ختم کرنے اور نتائج بدلنے کی کنجی ہے۔ ہم مشکل فیصلے کرنے سے نہیں گھبراتے، ایک دوسرے کو بااختیار بنانے پر یقین رکھتے ہیں، اور یک طرفہ اور دو طرفہ دروازے کے فیصلوں میں فرق کرتے ہیں۔',
          image: '/static-pages/about/66c342ac866a5b02b31cd895_scott-graham-5fNmWej4tAA-unsplash.jpg',
          items: [
            'ہم بڑا سوچتے ہیں مگر چھوٹے سے آغاز کرتے ہیں',
            'ہم غیر فیصلہ کن رہنے کے بجائے غلط فیصلے کر کے راستے میں سیکھنے پر یقین رکھتے ہیں',
            'ہم ہر میٹنگ کا اختتام ٹھوس اقدام کے ساتھ کرتے ہیں اور کسی ابہام کی گنجائش نہیں چھوڑتے',
          ],
        },
        {
          title: 'تجسس رکھیں',
          desc: 'مسائل حل کرنے کے لیے تجسس بہت ضروری ہے؛ ہم ہر چیز کو بنیادی اصولوں کے نقطۂ نظر سے سوال کرنے کی ترغیب دیتے ہیں تاکہ مسئلے کی گہرائی کو سمجھا جا سکے۔',
          image: '/static-pages/about/66c342b57abab8ccb8462176_joshua-earle-C6duwascOEA-unsplash.jpg',
          items: [
            'کوئی سوال بے وقوفانہ نہیں ہوتا',
            'ہمیشہ سوال کریں، چاہے خود سے ہی کیوں نہ کریں',
            'اپنے سوچنے کے انداز کو بہتر بنانے اور نتیجے تک منطقی راستہ بنانے کے لیے ہمیشہ چیزوں کے کیا، کیسے اور کیوں کو دیکھیں',
          ],
        },
        {
          title: 'ہمدردی سب سے بڑھ کر',
          desc: 'ہم ایک ایسے شعبے میں کام کر رہے ہیں جہاں اعتماد قائم کرنا بہت ضروری ہے۔ اپنے گاہکوں کی مشکل کو ان کے نقطۂ نظر سے سمجھنا اہم ہے تاکہ ان کے بنیادی مسائل کو جان کر بہترین حل پیش کیا جا سکے۔',
          image: '/static-pages/about/66c342bca0adaff805ec4eba_toa-heftiba-_UIVmIBB3JU-unsplash.jpg',
          items: [
            'ہم ہر بحث میں اپنے گاہکوں کی آواز کو شامل کرتے ہیں',
            'ہم زیادہ سنتے ہیں اور کم بولتے ہیں',
            'ہم اپنی رائے سے پہلے صبر اور تجسس کو ترجیح دیتے ہیں',
          ],
        },
        {
          title: 'کھل کر بات کریں',
          desc: 'ہم سب مختلف نقطۂ نظر اور تجربات لے کر آتے ہیں۔ ہم مؤثر اشتراک کے لیے زیادہ بات چیت پر یقین رکھتے ہیں تاکہ بطور ٹیم اپنی خوبیوں کو نمایاں کر سکیں۔',
          image: '/static-pages/about/66c342c58d65020aba869e12_designecologist-hvgd0ygXuQQ-unsplash.jpg',
          items: [
            'ہم انکساری کے ساتھ فیڈبیک لیتے اور دیتے ہیں',
            'ہم دستاویزات کے دیوانے ہیں — ہم شفافیت برقرار رکھنے کے لیے بحثوں، تجربات اور فیصلوں کو دستاویز کرتے ہیں',
            'جب دوسرے ہم پر انحصار کرتے ہیں تو ہم زیادہ بات چیت کرتے ہیں',
            'شک کے لمحات میں ہم وقت ضائع کیے بغیر فوراً وضاحت کے لیے رابطہ کرتے ہیں',
          ],
        },
        {
          title: 'ہر روز بہتر بنیں',
          desc: 'ہمارا یقین ہے کہ عمل میں کمال ممکن تو ہے مگر ساتھ ہی نہایت مشکل بھی۔ کمال کی پیاس حاصل کرنے کا سب سے اہم پہلو مسلسل بہتری کو اہمیت دینا ہے۔ ہم کمپنی کی ہر کارروائی میں تجزیہ کرتے ہیں، علم کے ذخائر بناتے ہیں اور ہر روز بہتر ہوتے ہیں۔',
          image: '/static-pages/about/66c342cd0085a4d35162d4c0_ivana-cajina-e6f8IaRQY7M-unsplash_1_.jpg',
          items: [
            'ہم بہترین بننے کی کوشش کرتے ہیں',
            'ہم سمجھنے کے لیے ڈیٹا کو دیانتداری سے دیکھتے ہیں',
            'ہم بہترین طریقے اور فریم ورک بناتے ہیں اور انہیں ہر جگہ نافذ کرتے ہیں',
            'ہم جانتے ہیں کہ ہر روز 1% بہتری دنیا بدل دینے والے اثر کا باعث بنتی ہے',
          ],
        },
      ]
    : [
        {
          title: 'Push boundaries',
          desc: 'We strive to be the best at everything we do and aim for the stars with humility. We never back down and strive to improve upon even the best possible outcomes.',
          image: '/static-pages/about/66c3429f409b3d6424bb7931_jan-kohl-NIKDyh6iya0-unsplash.jpg',
          items: [
            'We are fearless',
            'We challenge the status quo and ask why',
            "We don't hesitate to experiment and encourage people to try, fail fast and learn",
          ],
        },
        {
          title: 'Have Bias for Action',
          desc: "Action is the key to removing inertia and changing outcomes. We don't shy away from making tough decisions, believe in empowering each other, and differentiate between one-way and two-way door decisions.",
          image: '/static-pages/about/66c342ac866a5b02b31cd895_scott-graham-5fNmWej4tAA-unsplash.jpg',
          items: [
            'We think big but start small',
            'We believe in making the wrong decisions and learning along the way rather than being indecisive',
            'We end every meeting with concrete actions and leave no space for ambiguity',
          ],
        },
        {
          title: 'Be Curious',
          desc: 'Curiosity is essential to problem-solving; we encourage questioning everything from a first-principles perspective to understand the depth of a problem.',
          image: '/static-pages/about/66c342b57abab8ccb8462176_joshua-earle-C6duwascOEA-unsplash.jpg',
          items: [
            'There are no stupid questions',
            'Always ask questions, even if you ask yourselves',
            'Always look at the what, how, and why of things to improve your thought process and build a path of logic towards a conclusion',
          ],
        },
        {
          title: 'Empathy Above All',
          desc: "We are working in a space where building trust is essential. It's important to understand the plight of our customers from their perspective to understand their core problems and present the most optimal solution.",
          image: '/static-pages/about/66c342bca0adaff805ec4eba_toa-heftiba-_UIVmIBB3JU-unsplash.jpg',
          items: [
            'We bring the voice of our customers into every discussion',
            'We listen more and speak less',
            'We prioritize patience and curiosity before our own opinions',
          ],
        },
        {
          title: 'Communicate Candidly',
          desc: 'All of us bring diverse perspectives and experiences to the table. We believe in over-communicating for effective collaboration to highlight our strengths as a collective.',
          image: '/static-pages/about/66c342c58d65020aba869e12_designecologist-hvgd0ygXuQQ-unsplash.jpg',
          items: [
            'We receive and give feedback with humility',
            'We are documentation obsessed — we document discussions, experiments, and decisions to exercise transparency',
            'We over-communicate when others depend on us',
            'In moments of doubt, we waste no time and connect immediately for clarity',
          ],
        },
        {
          title: 'Improve Every Day',
          desc: 'We believe that perfection in execution is achievable but at the same time extremely difficult. The most important aspect of achieving thirst for perfection is to value continuous improvement. We become analytical in every aspect of the operations of the company, build knowledge pools and improve every day.',
          image: '/static-pages/about/66c342cd0085a4d35162d4c0_ivana-cajina-e6f8IaRQY7M-unsplash_1_.jpg',
          items: [
            'We strive to become the best',
            'We look at data honestly to comprehend',
            'We build best practices and frameworks to implement them across the board',
            'We know that 1% improvement every day leads to world-changing impact',
          ],
        },
      ];

  const cultureImages = [
    '/static-pages/about/66c342d8628b9b420f3f628d_WhatsApp_Image_2022-08-06_at_11.39.54_PM.jpeg',
    '/static-pages/about/66c342d6628b9b420f3f6134_20220509_173711.jpg',
    '/static-pages/about/66c342d6628b9b420f3f6177_IMG_20220819_203112.jpg',
    '/static-pages/about/66c342d8628b9b420f3f62cb_1_8_.jpeg',
    '/static-pages/about/66c342d7628b9b420f3f6213_IMG_8593.jpg',
    '/static-pages/about/66c342d8628b9b420f3f6324_IMG_8579.jpg',
    '/static-pages/about/66c342d7628b9b420f3f625e_1659955066734.jpg',
    '/static-pages/about/66c342d9628b9b420f3f636f_1_5_.jpeg',
  ];

  return (
    <div dir={isUr ? 'rtl' : 'ltr'} className="static-page bg-[#FAF7F1] text-[#1E1E1E]">
      <main>
        <div dir={isUr ? 'rtl' : 'ltr'}>
          <div className="about-page">
            {/* HERO SECTION */}
            <section className="about-hero">
              <div className="about-hero__inner">
                <div className="about-hero__text">
                  <h1 className="about-hero__heading">
                    {isUr
                      ? 'ای کامرس کی راہوں کو تیز رفتار بنانا'
                      : 'Supercharging rails of E-commerce'}
                  </h1>
                  <div className="about-hero__cards">
                    <div className="about-hero__card">
                      <SafeImage
                        src="/static-pages/about/66c341b7bf7a75f5ac3d97c2_mission-icon.svg"
                        alt=""
                        width="50"
                        height="50"
                        className="about-hero__card-icon"
                      />
                      <h2 className="about-hero__card-title">
                        {isUr ? 'مشن' : 'Mission'}
                      </h2>
                      <p>
                        {isUr
                          ? 'ہر پاکستانی کو صفر سرمایہ کاری کے ساتھ آن لائن کاروبار شروع کرنے کے قابل بنانا۔'
                          : 'To enable every Pakistani to start an online business with zero investment.'}
                      </p>
                    </div>
                    <div className="about-hero__card">
                      <SafeImage
                        src="/static-pages/about/66c341b7bf7a75f5ac3d9796_vision-icon.svg"
                        alt=""
                        width="50"
                        height="50"
                        className="about-hero__card-icon"
                      />
                      <h2 className="about-hero__card-title">
                        {isUr ? 'ویژن' : 'Vision'}
                      </h2>
                      <p>
                        {isUr
                          ? 'ایک ایسا پاکستان بنانا جہاں کاروبار شروع کرنا آسان ہو اور ای کامرس عام لوگوں کی پہنچ میں ہو۔'
                          : 'To build a Pakistan where entrepreneurship is easy and e-commerce is accessible to the masses.'}
                      </p>
                    </div>
                  </div>
                </div>
                <SafeImage
                  src="/static-pages/about/66c341b6bf7a75f5ac3d9499_about-hero.png"
                  alt="Markaz modern architecture"
                  className="about-hero__image"
                  loading="eager"
                />
              </div>
            </section>

            {/* OUR VALUES */}
            <section className="about-values">
              <h2 className="about-values__heading">
                {isUr ? 'ہماری اقدار' : 'Our Values'}
              </h2>

              {values.map((val, index) => {
                const isEven = index % 2 === 1;
                return (
                  <div
                    key={index}
                    className={`about-value__grid ${
                      isEven ? 'about-value__grid--reverse' : ''
                    }`}
                  >
                    <div className="about-value__image-wrap">
                      <SafeImage
                        src={val.image}
                        alt={val.title}
                        loading="lazy"
                        className="about-value__image"
                      />
                      <div className="about-value__image-blur"></div>
                    </div>
                    <div className="about-value__content">
                      <h3 className="about-value__title">{val.title}</h3>
                      <p className="about-value__text">{val.desc}</p>
                      <div className="about-check__list">
                        {val.items.map((item, itemIdx) => (
                          <div key={itemIdx} className="about-check__item">
                            <SafeImage
                              src="/static-pages/about/66c3429f409b3d6424bb7920_check-icon.svg"
                              alt=""
                              loading="lazy"
                              className="about-check__icon"
                            />
                            <div>{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>

            {/* CONTACT SECTION */}
            <section className="about-contact">
              <h2 className="about-contact__heading">
                {isUr ? 'مرکز سے رابطہ کریں' : 'Contact Markaz'}
              </h2>
              <p className="about-contact__intro">
                {isUr
                  ? 'آرڈر، ری سیلنگ یا مرکز کے ساتھ کام کرنے سے متعلق کوئی سوال ہے؟ ہیلپ لائن پر کال کریں، ای میل کریں، یا ہیلپ سینٹر میں فوری جواب تلاش کریں۔'
                  : 'Questions about an order, reselling, or working with Markaz? Call the helpline, email us, or find quick answers in the help center.'}
              </p>
              <div className="about-contact__cards">
                <a className="about-contact__card" href="tel:+923022222277">
                  <div className="about-contact__label">
                    {isUr ? 'ہیلپ لائن' : 'Helpline'}
                  </div>
                  <div className="about-contact__value">+92 302 2222277</div>
                </a>
                <a className="about-contact__card" href="mailto:hello@markaz.app">
                  <div className="about-contact__label">
                    {isUr ? 'ای میل' : 'Email'}
                  </div>
                  <div className="about-contact__value">hello@markaz.app</div>
                </a>
                <a
                  className="about-contact__card"
                  href="https://help.markaz.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="about-contact__label">
                    {isUr ? 'ہیلپ سینٹر' : 'Help center'}
                  </div>
                  <div className="about-contact__value">
                    {isUr ? 'عام سوالات دیکھیں' : 'Browse common questions'}
                  </div>
                </a>
              </div>
              <p className="about-contact__explore">
                {isUr ? (
                  <>
                    مرکز پر نئے ہیں؟{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/reseller-pk"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/reseller-pk');
                      }}
                    >
                      پاکستان میں ری سیلنگ شروع کریں
                    </a>
                    ،{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/dropshipping-portal"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/dropshipping-portal');
                      }}
                    >
                      ڈراپ شپنگ پورٹل آزمائیں
                    </a>
                    ،{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/shop"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/shop');
                      }}
                    >
                      مرکز اسٹور پر 150,000+ پروڈکٹس دیکھیں
                    </a>
                    ، یا{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/blog-post"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/blog-post');
                      }}
                    >
                      مرکز بلاگ پر رہنمائی حاصل کریں
                    </a>
                    ۔
                  </>
                ) : (
                  <>
                    New to Markaz? Start{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/reseller-pk"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/reseller-pk');
                      }}
                    >
                      reselling in Pakistan
                    </a>
                    , try the{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/dropshipping-portal"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/dropshipping-portal');
                      }}
                    >
                      dropshipping portal
                    </a>
                    , browse 150,000+ products on the{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/shop"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/shop');
                      }}
                    >
                      Markaz store
                    </a>
                    , or read practical guides on the{' '}
                    <a
                      className="about-contact__link cursor-pointer"
                      href="/blog-post"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/blog-post');
                      }}
                    >
                      Markaz blog
                    </a>
                    .
                  </>
                )}
              </p>
            </section>

            {/* CULTURE SECTION */}
            <section className="about-culture">
              <h2 className="about-culture__heading">
                {isUr ? 'کلچر' : 'Culture'}
              </h2>
              <div className="about-culture__gallery">
                {cultureImages.map((src, i) => (
                  <SafeImage
                    key={i}
                    src={src}
                    alt="Markaz team culture"
                    loading={i < 3 ? 'eager' : 'lazy'}
                    className="about-culture__image"
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
