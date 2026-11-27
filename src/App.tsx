import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { CatalogPage } from './components/CatalogPage';
import { ChinaPage } from './components/ChinaPage';
import { DropshippingPortalPage } from './components/DropshippingPortalPage';
import { ResellerPage } from './components/ResellerPage';
import { SellOnShopifyPage } from './components/SellOnShopifyPage';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { ShopPage } from './components/ShopPage';
import { AffiliatePage } from './components/AffiliatePage';
import { InfoPages } from './components/InfoPages';
import { Footer } from './components/Footer';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { DownloadAppModal } from './components/DownloadAppModal';
import { ProductItem } from './data/markazData';
import { Lang } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [route, setRoute] = useState<string>('/');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const navigate = (nextRoute: string) => {
    if (nextRoute === '/ur') {
      setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSelectedProduct(null);
    setRoute(nextRoute);
    if (!nextRoute.startsWith('/shop/search')) {
      setSearchQuery('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    setSelectedProduct(null);
    setSearchQuery(query);
    setRoute('/shop/search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: ProductItem, quantity: number, resellerProfit: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity, resellerProfit }
            : item
        );
      }
      return [...prev, { product, quantity, resellerProfit }];
    });
    setCartOpen(true);
  };

  const handleBuyNow = (product: ProductItem, quantity: number) => {
    handleAddToCart(product, quantity, 0);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const totalBagCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const renderMainContent = () => {
    if (selectedProduct) {
      return (
        <ProductDetailPage
          product={selectedProduct}
          lang={lang}
          onNavigate={navigate}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      );
    }

    if (route === '/' || route === '') {
      return (
        <HomePage
          lang={lang}
          onNavigate={navigate}
          onSelectProduct={setSelectedProduct}
          onSearch={handleSearch}
        />
      );
    }

    if (route === '/china') {
      return (
        <ChinaPage
          lang={lang}
          onNavigate={navigate}
          onSelectProduct={setSelectedProduct}
        />
      );
    }

    if (route === '/dropshipping-portal') {
      return (
        <DropshippingPortalPage
          lang={lang}
          onNavigate={navigate}
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />
      );
    }

    if (route === '/reseller-pk' || route === '/reseller' || route === '/ur/reseller-pk') {
      return (
        <ResellerPage
          lang={lang}
          onNavigate={navigate}
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />
      );
    }

    if (
      route === '/sell-on-shopify' ||
      route === '/products-on-shopify' ||
      route === '/ur/sell-on-shopify' ||
      route === '/ur/products-on-shopify'
    ) {
      return (
        <SellOnShopifyPage
          lang={lang}
          onNavigate={navigate}
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />
      );
    }

    if (route === '/about' || route === '/about-us' || route === '/ur/about' || route === '/ur/about-us') {
      return (
        <AboutPage
          lang={lang}
          onNavigate={navigate}
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />
      );
    }

    if (
      route === '/blog-post' ||
      route === '/blog' ||
      route.startsWith('/blog-post/') ||
      route === '/ur/blog-post' ||
      route.startsWith('/ur/blog-post/')
    ) {
      const normalizedRoute = route.startsWith('/ur') ? route.replace('/ur', '') : route;
      return (
        <BlogPage
          lang={lang}
          route={normalizedRoute === '/blog' ? '/blog-post' : normalizedRoute}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/affiliate' || route === '/ur/affiliate') {
      return (
        <AffiliatePage
          lang={lang}
          onNavigate={navigate}
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />
      );
    }

    if (
      route === '/shop' ||
      route === '/shop/deals' ||
      route === '/shop/categories' ||
      route === '/shop/search' ||
      route.startsWith('/shop/home-page/')
    ) {
      return (
        <ShopPage
          lang={lang}
          onNavigate={navigate}
          onSelectProduct={setSelectedProduct}
        />
      );
    }

    return (
      <InfoPages
        route={route}
        lang={lang}
        onNavigate={navigate}
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101828]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ur' : 'en'))}
        onNavigate={navigate}
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />

      <main className="flex-1">{renderMainContent()}</main>

      <Footer lang={lang} onNavigate={navigate} />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        lang={lang}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <DownloadAppModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />

      {totalBagCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 right-5 z-[950] flex items-center gap-2 rounded-full bg-[#070A56] px-5 py-3 text-[13.5px] font-extrabold text-white shadow-xl border border-[#8FF82E]/40 hover:bg-[#10206E] transition-transform hover:scale-105 cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span>Bag ({totalBagCount})</span>
        </button>
      )}
    </div>
  );
}
