import React, { useEffect, useState } from 'react';
import {
  BLOG_CATEGORIES,
  BLOG_SECTIONS,
  BlogPostCard,
} from '../data/blogData';
import { Lang } from '../data/translations';
import { SafeImage } from './SafeImage';

interface BlogPageProps {
  lang: Lang;
  route: string;
  onNavigate: (route: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ lang, route, onNavigate }) => {
  const isUr = lang === 'ur';

  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPostCard | null>(null);

  useEffect(() => {
    const linkId = 'markaz-blog-css';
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

  useEffect(() => {
    if (route.startsWith('/blog-post/category/')) {
      const catSlug = route.replace('/blog-post/category/', '');
      setSelectedCategorySlug(catSlug);
      setSelectedPost(null);
    } else if (route.startsWith('/blog-post/') && route !== '/blog-post') {
      const slug = route.replace('/blog-post/', '');
      for (const sec of BLOG_SECTIONS) {
        const found = sec.cards.find((c) => c.slug === slug);
        if (found) {
          setSelectedPost(found);
          setSelectedCategorySlug(null);
          return;
        }
      }
      setSelectedPost(null);
      setSelectedCategorySlug(null);
    } else {
      setSelectedPost(null);
      setSelectedCategorySlug(null);
    }
  }, [route]);

  const activeCategory = selectedCategorySlug
    ? BLOG_CATEGORIES.find((c) => c.slug === selectedCategorySlug)
    : null;

  const displayedSections = activeCategory
    ? BLOG_SECTIONS.filter(
        (sec) =>
          sec.viewAllHref === activeCategory.href ||
          sec.heading.toLowerCase() === activeCategory.name.toLowerCase()
      )
    : BLOG_SECTIONS;

  const handleOpenPost = (post: BlogPostCard, e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedPost(post);
    onNavigate(`/blog-post/${post.slug}`);
  };

  const handleSelectCategory = (slug: string | null, e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedPost(null);
    setSelectedCategorySlug(slug);
    if (slug) {
      onNavigate(`/blog-post/category/${slug}`);
    } else {
      onNavigate('/blog-post');
    }
  };

  if (selectedPost) {
    const related =
      BLOG_SECTIONS.find(
        (s) => s.heading.toLowerCase() === selectedPost.badge.toLowerCase()
      )?.cards.filter((c) => c.slug !== selectedPost.slug) ||
      BLOG_SECTIONS[0].cards.filter((c) => c.slug !== selectedPost.slug);

    return (
      <div className="static-page" dir={isUr ? 'rtl' : 'ltr'}>
        <main>
          <article className="blog-post-container">
            <a
              className="blog-post__back-link cursor-pointer"
              href="/blog-post"
              onClick={(e) => handleSelectCategory(null, e)}
            >
              ← Back to Blog
            </a>
            <div className="blog-post__category">{selectedPost.badge}</div>
            <h1 className="blog-post__title">{selectedPost.title}</h1>
            <div className="flex items-center gap-3 my-4">
              <div className="h-10 w-10 rounded-full bg-[#070A56] text-[#8FF82E] flex items-center justify-center font-bold text-[15px]">
                M
              </div>
              <div className="leading-tight">
                <p className="m-0 text-[14px] font-semibold text-[#070A56]">
                  By Markaz Editorial Team
                </p>
                <p className="m-0 text-[12.5px] text-[#667085]">
                  Markaz Pakistan ·{' '}
                  <time dateTime={selectedPost.dateTime}>{selectedPost.date}</time>
                </p>
              </div>
            </div>
            <img
              src={selectedPost.imgSrc}
              alt={selectedPost.title}
              className="blog-post__hero-image"
              loading="eager"
            />
            <div className="blog-post__content w-richtext">
              <p className="text-[16px] leading-relaxed font-medium text-[#111827] mb-4">
                {selectedPost.summary}
              </p>
              <p>
                In Pakistan’s fast-growing digital commerce ecosystem, understanding{' '}
                <strong>{selectedPost.title}</strong> helps resellers, online store owners,
                and everyday shoppers make confident decisions. Whether you are starting
                with zero investment on the Markaz Reseller App or running a Shopify /
                WooCommerce store via the Markaz Dropshipping Portal, clarity on pricing,
                delivery logistics, and product quality sets successful businesses apart.
              </p>
              <h2>Key Takeaways for Pakistani Sellers &amp; Buyers</h2>
              <ul>
                <li>
                  Browse verified wholesale catalogues across 150,000+ products with full
                  cash on delivery (COD) coverage across 90% of Pakistani cities via TCS,
                  Leopards, and PostEx.
                </li>
                <li>
                  Compare transparent delivery fees, customer return workflows, and
                  quality standards before placing orders or listing items on WhatsApp,
                  Facebook, or Shopify.
                </li>
                <li>
                  Maximize repeat customer trust by communicating accurate product details
                  and realistic dispatch timelines upfront.
                </li>
              </ul>
              <p>
                Ready to start selling or shopping with confidence? Explore over 20+
                categories directly inside Markaz.
              </p>
            </div>

            {related.length > 0 && (
              <div className="mt-12 pt-8 border-t border-[#E4E7EC]">
                <h2 className="blog-listing__section-heading">
                  More in {selectedPost.badge}
                </h2>
                <div className="blog-listing__grid">
                  {related.slice(0, 4).map((post, idx) => (
                    <a
                      key={`${post.slug}-${idx}`}
                      className="blog-listing__card"
                      href={post.href}
                      onClick={(e) => handleOpenPost(post, e)}
                    >
                      <div className="blog-listing__card-img-wrap">
                        <img
                          alt={post.title}
                          loading="lazy"
                          width={640}
                          height={360}
                          className="blog-listing__card-img"
                          src={post.imgSrc}
                        />
                      </div>
                      <div className="blog-listing__card-body">
                        <div className="badges is-green">
                          <div className="text_label_md is_green">{post.badge}</div>
                        </div>
                        <div className="blog-listing__card-title">{post.title}</div>
                        <p className="blog-listing__card-summary">{post.summary}</p>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                          <time
                            dateTime={post.dateTime}
                            className="text-[12px] text-[#98A2B3]"
                          >
                            {post.date}
                          </time>
                          <span className="blog-listing__card-read">Read →</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </article>
        </main>
      </div>
    );
  }

  return (
    <div className="static-page" dir={isUr ? 'rtl' : 'ltr'}>
      <main>
        <header className="blog-listing__page-header">
          {activeCategory && (
            <div className="mb-3">
              <a
                href="/blog-post"
                onClick={(e) => handleSelectCategory(null, e)}
                className="text-[13.5px] font-semibold text-[#02704D] hover:underline"
              >
                ← All Blog Articles
              </a>
            </div>
          )}
          <h1 className="m-0 text-[26px] md:text-[32px] font-semibold tracking-tight text-[#070A56]">
            {activeCategory ? `${activeCategory.name} — Markaz Blog` : 'Markaz Blog'}
          </h1>
          <p className="m-0 mt-1.5 text-[13.5px] md:text-[14.5px] text-[#475467]">
            Dropshipping, business ideas and earning guides for Pakistan.
          </p>
        </header>

        <div className="blog-listing">
          <nav aria-label="Blog categories" className="flex flex-wrap gap-2 mb-8">
            {BLOG_CATEGORIES.map((cat) => {
              const isSelected = activeCategory?.slug === cat.slug;
              return (
                <a
                  key={cat.slug}
                  href={cat.href}
                  onClick={(e) =>
                    handleSelectCategory(isSelected ? null : cat.slug, e)
                  }
                  className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isSelected
                      ? 'border-[#02BC87] bg-[#E8FAF3] text-[#02704D]'
                      : 'border-[#EAECF0] bg-white text-[#070A56] hover:border-[#02BC87] hover:text-[#02704D]'
                  }`}
                >
                  {cat.name}
                  <span className="ml-1.5 text-[11.5px] text-[#98A2B3]">
                    {cat.count}
                  </span>
                </a>
              );
            })}
          </nav>

          {displayedSections.map((sec, secIdx) => {
            const catForSec = BLOG_CATEGORIES.find(
              (c) => c.href === sec.viewAllHref
            );
            return (
              <section key={`${sec.heading}-${secIdx}`} className="blog-listing__section">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="blog-listing__section-heading">{sec.heading}</h2>
                  {sec.viewAllHref && sec.viewAllCount !== null && !activeCategory && (
                    <a
                      className="shrink-0 text-[13.5px] font-semibold text-[#02704D] hover:underline underline-offset-2"
                      href={sec.viewAllHref}
                      onClick={(e) =>
                        handleSelectCategory(catForSec ? catForSec.slug : null, e)
                      }
                    >
                      View all {sec.viewAllCount} →
                    </a>
                  )}
                </div>
                <div className="blog-listing__grid">
                  {sec.cards.map((post, cardIdx) => (
                    <a
                      key={`${sec.heading}-${post.slug}-${cardIdx}`}
                      className="blog-listing__card"
                      href={post.href}
                      onClick={(e) => handleOpenPost(post, e)}
                    >
                      <div className="blog-listing__card-img-wrap">
                        <img
                          alt={post.title}
                          loading="lazy"
                          width={640}
                          height={360}
                          decoding="async"
                          className="blog-listing__card-img"
                          src={post.imgSrc}
                        />
                      </div>
                      <div className="blog-listing__card-body">
                        <div className="badges is-green">
                          <div className="text_label_md is_green">{post.badge}</div>
                        </div>
                        <div className="blog-listing__card-title">{post.title}</div>
                        <p className="blog-listing__card-summary">{post.summary}</p>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                          <time
                            dateTime={post.dateTime}
                            className="text-[12px] text-[#98A2B3]"
                          >
                            {post.date}
                          </time>
                          <span className="blog-listing__card-read">Read →</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
};
