import React, { useState, useEffect, useRef } from 'react';
import { COPY, Lang } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigate: (route: string) => void;
  onOpenDownloadModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onNavigate,
  onOpenDownloadModal,
}) => {
  const t = COPY[lang];
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (route: string, e: React.MouseEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <nav className="static-navbar" role="banner" dir={t.dir}>
      <div className="nav_container">
        <a
          className="brand on_mobile"
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
        >
          <img
            alt="Markaz"
            width={120}
            height={32}
            className="markaz_logo"
            src="/markaz/logo.png"
          />
        </a>

        <div className="nav_wrapper">
          <a
            className="brand"
            href="/"
            onClick={(e) => handleLinkClick('/', e)}
          >
            <img
              alt="Markaz"
              width={151}
              height={40}
              className="markaz_logo"
              src="/markaz/logo.png"
            />
          </a>

          {mobileMenuOpen && (
            <div
              className="nav-overlay"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}

          <div className={`nav-menu ${mobileMenuOpen ? 'nav-menu--open' : ''}`}>
            <div className="dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="dropdown_toggle"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <span className="text_label_md">{t.nav.products}</span>
                <svg
                  className={`dropdown_icon ${dropdownOpen ? 'dropdown_icon--open' : ''}`}
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 5.25L7 8.75L10.5 5.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div
                className={`dropdown_list ${
                  dropdownOpen ? '' : 'dropdown_list--closed'
                }`}
              >
                <a
                  className="nav_link dropdown_link"
                  href="/dropshipping-portal"
                  onClick={(e) => handleLinkClick('/dropshipping-portal', e)}
                >
                  {t.nav.dropshippingPortal}
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/reseller-pk"
                  onClick={(e) => handleLinkClick('/reseller-pk', e)}
                >
                  {t.nav.resellerApp}
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/sell-on-shopify"
                  onClick={(e) => handleLinkClick('/sell-on-shopify', e)}
                >
                  {t.nav.sellShopify}
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/sell-on-woocommerce"
                  onClick={(e) => handleLinkClick('/sell-on-woocommerce', e)}
                >
                  {t.nav.sellWoo}
                </a>
                <a
                  className="nav_link dropdown_link"
                  href="/export-product-data"
                  onClick={(e) => handleLinkClick('/export-product-data', e)}
                >
                  {t.nav.exportData}
                </a>
              </div>
            </div>

            <a
              className="nav_link"
              href="/about"
              onClick={(e) => handleLinkClick('/about', e)}
            >
              {t.nav.about}
            </a>
            <a
              className="nav_link"
              href="/blog-post"
              onClick={(e) => handleLinkClick('/blog-post', e)}
            >
              {t.nav.blog}
            </a>
            <a
              href="/supplier"
              className="nav_link"
              onClick={(e) => handleLinkClick('/supplier', e)}
            >
              {t.nav.supplier}
            </a>
            <a
              className="nav_link"
              href="/affiliate"
              onClick={(e) => handleLinkClick('/affiliate', e)}
            >
              {t.nav.affiliate}
            </a>
            <a
              className="nav_link"
              href="/shop"
              onClick={(e) => handleLinkClick('/shop', e)}
            >
              {t.nav.shopNow}
            </a>

            <div className="spacing_mobile" />

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onToggleLang();
              }}
              aria-label={lang === 'en' ? 'ویب سائٹ اردو میں دیکھیں' : 'View website in English'}
              className="items-center gap-1.5 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[13px] font-semibold text-[#070A56] transition-colors hover:border-[#02BC87] hover:text-[#02704D] mt-2 inline-flex min-[992px]:hidden cursor-pointer bg-white"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
              {t.nav.langSwitch}
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDownloadModal();
              }}
              aria-label="Download Markaz on Google Play Store"
              className="markaz_primay_button on_mobile"
            >
              {t.nav.downloadApp}
            </button>
          </div>
        </div>

        <button
          type="button"
          className={`hamburger_wrapper ${mobileMenuOpen ? 'hamburger_wrapper--open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <div className="hamburger_line up" />
          <div className="line_wrapper">
            <div className="hamburger_line" />
          </div>
          <div className="hamburger_line lower" />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === 'en' ? 'ویب سائٹ اردو میں دیکھیں' : 'View website in English'}
          className="items-center gap-1.5 rounded-full border border-[#E4E7EC] px-3 py-1.5 text-[13px] font-semibold text-[#070A56] transition-colors hover:border-[#02BC87] hover:text-[#02704D] hidden min-[992px]:inline-flex cursor-pointer bg-transparent mr-3"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          {t.nav.langSwitch}
        </button>

        <button
          type="button"
          onClick={onOpenDownloadModal}
          aria-label="Download Markaz on Google Play Store"
          className="markaz_primay_button on_destop"
        >
          {t.nav.downloadApp}
        </button>
      </div>
    </nav>
  );
};
