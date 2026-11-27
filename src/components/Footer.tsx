import React from 'react';
import { POPULAR_SEARCHES } from '../data/markazData';
import { COPY, Lang } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = COPY[lang];

  const navLink = (route: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer dir={t.dir} className="border-t border-[#EAECF0] bg-[#F8FAFB] text-[#475467]">
      <div className="mx-auto max-w-[1200px] px-5 py-12">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] md:gap-9">
          <div className="col-span-2 md:col-span-1">
            <a
              aria-label="Markaz home"
              className="inline-block"
              href="/"
              onClick={(e) => navLink('/', e)}
            >
              <img
                alt="Markaz"
                width={140}
                height={37}
                src="/markaz/logo.png"
              />
            </a>
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-[#667085]">
              {t.footer.desc}
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                aria-label="Markaz on Facebook"
                href="https://www.facebook.com/Markazappnow"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path d="M13.1169 21.4044C17.623 20.4332 21 16.4254 21 11.6289C21 6.10605 16.5228 1.62891 11 1.62891C5.47715 1.62891 1 6.10605 1 11.6289C1 16.5745 4.59016 20.6816 9.30645 21.4861V15.1773H6.76613V11.7902H9.30645V9.24987C9.30645 7.37921 10.8229 5.86278 12.6935 5.86278H16.5645V8.4031H13.7621C13.4058 8.4031 13.1169 8.69197 13.1169 9.04826V11.7902H16.5645L15.6774 15.1773H13.1169V21.4044Z" />
                </svg>
              </a>
              <a
                aria-label="Markaz on Instagram"
                href="https://www.instagram.com/markaz_app"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                <svg width="18" height="18" viewBox="0 0 22 23" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.26168 12C7.26168 14.0646 8.93538 15.7383 11 15.7383C13.0646 15.7383 14.7383 14.0646 14.7383 12C14.7383 9.93538 13.0646 8.26168 11 8.26168C8.93538 8.26168 7.26168 9.93538 7.26168 12ZM11 6.76636C8.10954 6.76636 5.76636 9.10954 5.76636 12C5.76636 14.8905 8.10954 17.2336 11 17.2336C13.8905 17.2336 16.2336 14.8905 16.2336 12C16.2336 9.10954 13.8905 6.76636 11 6.76636Z"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.60748 2C3.51055 2 1 4.51055 1 7.60748V16.3925C1 19.4894 3.51055 22 6.60748 22H15.3925C18.4894 22 21 19.4894 21 16.3925V7.60748C21 4.51055 18.4894 2 15.3925 2H6.60748ZM11 15.7383C8.93538 15.7383 7.26168 14.0646 7.26168 12C7.26168 9.93538 8.93538 8.26168 11 8.26168C13.0646 8.26168 14.7383 9.93538 14.7383 12C14.7383 14.0646 13.0646 15.7383 11 15.7383ZM15.1121 6.71963C15.1121 7.3132 15.5933 7.79439 16.1869 7.79439C16.7805 7.79439 17.2617 7.3132 17.2617 6.71963C17.2617 6.12605 16.7805 5.64486 16.1869 5.64486C15.5933 5.64486 15.1121 6.12605 15.1121 6.71963Z"
                  />
                </svg>
              </a>
              <a
                aria-label="Markaz on LinkedIn"
                href="https://www.linkedin.com/company/markaz-tech"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7EC] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {t.footer.colShop}
            </h3>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Women's%20Unstitched" onClick={(e) => navLink("/shop/home-page/Women's Unstitched", e)}>Women's Unstitched</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Women's%20Stitched" onClick={(e) => navLink("/shop/home-page/Women's Stitched", e)}>Women's Stitched</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Men's%20Stitched" onClick={(e) => navLink("/shop/home-page/Men's Stitched", e)}>Men's Stitched</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Cosmetics" onClick={(e) => navLink('/shop/home-page/Cosmetics', e)}>Cosmetics</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Electronics" onClick={(e) => navLink('/shop/home-page/Electronics', e)}>Electronics</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Jewellery" onClick={(e) => navLink('/shop/home-page/Jewellery', e)}>Jewellery</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/home-page/Kids%20Clothing" onClick={(e) => navLink('/shop/home-page/Kids Clothing', e)}>Kids Clothing</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/deals" onClick={(e) => navLink('/shop/deals', e)}>Today's deals</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/shop/categories" onClick={(e) => navLink('/shop/categories', e)}>All categories</a>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {t.footer.colChina}
            </h3>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/china" onClick={(e) => navLink('/china', e)}>Browse Markaz China</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/order-from-china-to-pakistan-cash-on-delivery" onClick={(e) => navLink('/blog-post/order-from-china-to-pakistan-cash-on-delivery', e)}>Order from China (COD)</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/china-to-pakistan-delivery-time" onClick={(e) => navLink('/blog-post/china-to-pakistan-delivery-time', e)}>China delivery time</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/is-it-safe-to-order-from-china-pakistan" onClick={(e) => navLink('/blog-post/is-it-safe-to-order-from-china-pakistan', e)}>Is it safe to order?</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/buy-direct-from-china-factories-pakistan" onClick={(e) => navLink('/blog-post/buy-direct-from-china-factories-pakistan', e)}>Buy direct from factories</a>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {t.footer.colEarn}
            </h3>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/reseller-pk" onClick={(e) => navLink('/reseller-pk', e)}>Reselling app</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/dropshipping-portal" onClick={(e) => navLink('/dropshipping-portal', e)}>Dropshipping portal</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/export-to-store" onClick={(e) => navLink('/export-to-store', e)}>Export to my store</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/sell-on-shopify" onClick={(e) => navLink('/sell-on-shopify', e)}>Export to Shopify</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/sell-on-woocommerce" onClick={(e) => navLink('/sell-on-woocommerce', e)}>Export to WooCommerce</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/export-product-data" onClick={(e) => navLink('/export-product-data', e)}>Export product data</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/dropshipping-business-in-pakistan" onClick={(e) => navLink('/blog-post/dropshipping-business-in-pakistan', e)}>Dropshipping in Pakistan</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/best-local-dropshipping-apps-in-pakistan" onClick={(e) => navLink('/blog-post/best-local-dropshipping-apps-in-pakistan', e)}>Best dropshipping apps</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post/how-to-start-dropshipping-in-pakistan-without-investment" onClick={(e) => navLink('/blog-post/how-to-start-dropshipping-in-pakistan-without-investment', e)}>Start with no investment</a>
          </div>

          <div>
            <h3 className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
              {t.footer.colCompany}
            </h3>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/about" onClick={(e) => navLink('/about', e)}>About Markaz</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/markaz-app-for-pc" onClick={(e) => navLink('/markaz-app-for-pc', e)}>Markaz app for PC</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/blog-post" onClick={(e) => navLink('/blog-post', e)}>Blog</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/affiliate" onClick={(e) => navLink('/affiliate', e)}>Affiliate program</a>
            <a className="block py-1.5 text-[13.5px] text-[#475467] transition-colors hover:text-[#02704D]" href="/supplier" onClick={(e) => navLink('/supplier', e)}>Become a supplier</a>
          </div>
        </div>

        <div className="mt-9 border-t border-[#EAECF0] pt-6">
          <h3 className="mb-3 text-[12.5px] font-extrabold uppercase tracking-wide text-[#070A56]">
            {t.footer.popularSearches}
          </h3>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map((item) => (
              <a
                key={item.label}
                className="rounded-full border border-[#E4E7EC] bg-white px-3 py-1.5 text-[12.5px] text-[#475467] transition-colors hover:border-[#02BC87] hover:text-[#02704D]"
                href={`/shop/home-page/${encodeURIComponent(item.category)}`}
                onClick={(e) => navLink(`/shop/home-page/${item.category}`, e)}
              >
                {lang === 'ur' ? item.labelUr : item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-[#EAECF0] pt-6 text-[13px] text-[#667085] sm:grid-cols-2">
          <div>
            <p className="mb-1 font-semibold text-[#101828]">{t.footer.pkOffice}</p>
            <p>{t.footer.pkAddress}</p>
            <p dir="ltr">+92 302 2222277 · hello@markaz.app</p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-[#101828]">{t.footer.usOffice}</p>
            <p>{t.footer.usAddress}</p>
            <p dir="ltr">+1 302 8303060 · hello@markaz.app</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EAECF0] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-5 py-5 sm:flex-row">
          <p className="text-[12.5px] text-[#667085]">{t.footer.copyright}</p>
          <div className="flex items-center gap-5 text-[12.5px]">
            <a
              className="text-[#667085] hover:text-[#02704D]"
              href="/terms-and-conditions"
              onClick={(e) => navLink('/terms-and-conditions', e)}
            >
              {t.footer.terms}
            </a>
            <a
              className="text-[#667085] hover:text-[#02704D]"
              href="/privacy-and-confidentiality"
              onClick={(e) => navLink('/privacy-and-confidentiality', e)}
            >
              {t.footer.privacy}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
