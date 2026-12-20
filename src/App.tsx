import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  CATEGORIES,
  PACKAGING_IMAGES,
  PRODUCTS,
  formatCLP,
  type CartItem,
  type Category,
  type PageView,
  type Product,
} from './data/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { OrderDrawer } from './components/OrderDrawer';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'dulceygourmet_cart_v1';
const VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));

const PAGE_PATHS: Record<PageView, string> = {
  catalogo: '/',
  nosotros: '/nosotros',
  contacto: '/contacto',
};

const PAGE_TITLES: Record<PageView, string> = {
  catalogo: 'Dulce & Gourmet — Catálogo Navidad de Galletas',
  nosotros: 'Nosotros — Dulce & Gourmet',
  contacto: 'Contacto y Cotizaciones — Dulce & Gourmet',
};

function getPageFromPath(pathname: string): PageView {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/nosotros') return 'nosotros';
  if (normalized === '/contacto') return 'contacto';
  return 'catalogo';
}

function loadSavedCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const sanitized: Record<string, number> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (
        VALID_PRODUCT_IDS.has(key) &&
        typeof value === 'number' &&
        Number.isInteger(value) &&
        value > 0 &&
        value <= 999
      ) {
        sanitized[key] = value;
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(() =>
    getPageFromPath(window.location.pathname)
  );
  const [activeCategory, setActiveCategory] = useState<Category>('Todas');
  const [cart, setCart] = useState<Record<string, number>>(loadSavedCart);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'design' | 'packaging'>('design');
  const [boxPreviewView, setBoxPreviewView] = useState<'packaging' | 'design'>('packaging');
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  useEffect(() => {
    try {
      if (Object.keys(cart).length === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      } else {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      }
    } catch {
      // Ignore storage quota or private-browsing restrictions
    }
  }, [cart]);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const individualProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === 'Individuales'),
    []
  );

  const giftBoxProduct = useMemo(
    () => PRODUCTS.find((p) => p.category === 'Cajas Surtidas') ?? null,
    []
  );

  const visibleCount = useMemo(() => {
    if (activeCategory === 'Individuales') return individualProducts.length;
    if (activeCategory === 'Cajas Surtidas') return giftBoxProduct ? 1 : 0;
    return PRODUCTS.length;
  }, [activeCategory, individualProducts.length, giftBoxProduct]);

  const cartItems = useMemo<CartItem[]>(() => {
    return PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((product) => ({
      product,
      quantity: cart[product.id],
    }));
  }, [cart]);

  const totalItems = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const handleNavigate = (page: PageView) => {
    const targetPath = PAGE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (
    product: Product,
    initialTab: 'design' | 'packaging' = 'design'
  ) => {
    setModalInitialTab(initialTab);
    setSelectedProduct(product);
  };

  const handleAddOne = (product: Product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] ?? 0) + 1,
    }));
  };

  const handleAddQuantity = (product: Product, amount: number) => {
    if (amount <= 0) return;
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] ?? 0) + amount,
    }));
  };

  const handleUpdateQuantity = (productId: string, nextQuantity: number) => {
    setCart((prev) => {
      if (nextQuantity <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: nextQuantity };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const showIndividuals =
    activeCategory === 'Todas' || activeCategory === 'Individuales';
  const showGiftBox =
    (activeCategory === 'Todas' || activeCategory === 'Cajas Surtidas') &&
    giftBoxProduct !== null;
  const giftBoxQty = giftBoxProduct ? cart[giftBoxProduct.id] ?? 0 : 0;

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FAF8F6] text-[#261D22] ${
        totalItems > 0 ? 'pb-20 md:pb-0' : ''
      }`}
    >
      <Header
        activePage={activePage}
        totalItems={totalItems}
        onNavigate={handleNavigate}
        onOpenOrder={() => setIsOrderOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'catalogo' && (
          <>
            <Hero />

            <section
              id="catalogo"
              aria-labelledby="catalogo-heading"
              className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DFDA]">
                <div>
                  <p className="text-xs text-[#665B61] tracking-wide">
                    Lista de precios · {visibleCount}{' '}
                    {visibleCount === 1 ? 'opción' : 'opciones'}
                  </p>
                  <h2
                    id="catalogo-heading"
                    className="font-serif text-3xl sm:text-4xl font-medium text-[#261D22] mt-1.5 [text-wrap:balance]"
                  >
                    Diseños de Navidad
                  </h2>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 overflow-x-auto no-scrollbar pb-1 md:pb-0">
                  <div
                    role="tablist"
                    aria-label="Filtrar galletas por categoría"
                    className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE8] border border-[#E4DFDA] shrink-0"
                  >
                    {CATEGORIES.map((category) => {
                      const isActive = category === activeCategory;
                      return (
                        <button
                          key={category}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveCategory(category)}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] ${
                            isActive
                              ? 'bg-white text-[#261D22] shadow-xs'
                              : 'text-[#665B61] hover:text-[#261D22]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {showIndividuals && (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {individualProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantity={cart[product.id] ?? 0}
                      onSelect={handleOpenProduct}
                      onAdd={handleAddOne}
                      onUpdateQuantity={handleUpdateQuantity}
                    />
                  ))}
                </div>
              )}

              {showGiftBox && giftBoxProduct && (
                <div className={showIndividuals ? 'mt-12' : 'mt-10'}>
                  <article className="bg-white rounded-2xl border border-[#E4DFDA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-7 bg-[#EFECE8] p-4 sm:p-5 flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenProduct(giftBoxProduct, boxPreviewView)
                        }
                        aria-label={`Ampliar vista de ${giftBoxProduct.name}`}
                        className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60]"
                      >
                        <img
                          src={
                            boxPreviewView === 'packaging'
                              ? giftBoxProduct.packagingImage
                              : giftBoxProduct.image
                          }
                          alt={
                            boxPreviewView === 'packaging'
                              ? `Empaque real de ${giftBoxProduct.name}`
                              : giftBoxProduct.name
                          }
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </button>

                      <div className="flex items-center justify-between gap-3 px-1">
                        <span className="text-xs text-[#665B61]">
                          {boxPreviewView === 'packaging'
                            ? 'Vista del empaque real en caja marfil'
                            : 'Vista del surtido de diseños'}
                        </span>

                        <div
                          role="tablist"
                          aria-label="Cambiar fotografía de caja surtida"
                          className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-white border border-[#E4DFDA] shrink-0"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={boxPreviewView === 'packaging'}
                            onClick={() => setBoxPreviewView('packaging')}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                              boxPreviewView === 'packaging'
                                ? 'bg-[#6F4D60] text-white'
                                : 'text-[#665B61] hover:text-[#261D22]'
                            }`}
                          >
                            Empaque real
                          </button>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={boxPreviewView === 'design'}
                            onClick={() => setBoxPreviewView('design')}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                              boxPreviewView === 'design'
                                ? 'bg-[#6F4D60] text-white'
                                : 'text-[#665B61] hover:text-[#261D22]'
                            }`}
                          >
                            Surtido
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#665B61]">
                        <span>{giftBoxProduct.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{giftBoxProduct.presentation}</span>
                        {giftBoxProduct.editionNote && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#6F4D60] font-medium">
                              {giftBoxProduct.editionNote}
                            </span>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleOpenProduct(giftBoxProduct, boxPreviewView)
                        }
                        className="text-left mt-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] rounded"
                      >
                        <h3 className="font-serif text-2xl sm:text-3xl text-[#261D22] leading-tight hover:text-[#6F4D60] transition-colors">
                          {giftBoxProduct.name}
                        </h3>
                      </button>

                      <p className="mt-3 text-sm text-[#665B61] leading-relaxed">
                        {giftBoxProduct.fullDescription}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#E4DFDA] flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#665B61]">Valor caja x6</p>
                          <p className="text-xl font-semibold text-[#6F4D60] tabular-nums mt-0.5">
                            {formatCLP(giftBoxProduct.price)}
                          </p>
                        </div>

                        {giftBoxQty === 0 ? (
                          <button
                            type="button"
                            onClick={() => handleAddOne(giftBoxProduct)}
                            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60] cursor-pointer"
                          >
                            Agregar caja
                          </button>
                        ) : (
                          <div
                            className="inline-flex items-center rounded-lg border border-[#6F4D60]/35 bg-[#FAF8F6] overflow-hidden shrink-0"
                            aria-label={`Cantidad de ${giftBoxProduct.name}`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateQuantity(
                                  giftBoxProduct.id,
                                  giftBoxQty - 1
                                )
                              }
                              aria-label="Quitar una caja"
                              className="min-w-[40px] min-h-[42px] inline-flex items-center justify-center text-[#6F4D60] hover:bg-[#6F4D60]/10 transition-colors cursor-pointer"
                            >
                              <Minus className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <span className="w-9 text-center text-sm font-semibold text-[#261D22] tabular-nums select-none">
                              {giftBoxQty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateQuantity(
                                  giftBoxProduct.id,
                                  giftBoxQty + 1
                                )
                              }
                              aria-label="Sumar una caja"
                              className="min-w-[40px] min-h-[42px] inline-flex items-center justify-center text-[#6F4D60] hover:bg-[#6F4D60]/10 transition-colors cursor-pointer"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              )}

              {/* Presentación y empaque real */}
              <div className="mt-16 pt-12 border-t border-[#E4DFDA]">
                <div className="max-w-xl mb-8">
                  <p className="text-xs text-[#665B61] tracking-wide">
                    Presentación real de entrega
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#261D22] mt-1.5">
                    Así entregamos cada galleta y caja
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <figure className="bg-white rounded-xl border border-[#E4DFDA] overflow-hidden">
                    <div className="aspect-[4/3] bg-[#EFECE8] overflow-hidden">
                      <img
                        src={PACKAGING_IMAGES.individual}
                        alt="Empaque individual en bolsa cristal sellada con cinta y etiqueta Dulce & Gourmet"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="p-5 sm:p-6">
                      <p className="text-xs text-[#6F4D60] font-medium">
                        Empaque individual
                      </p>
                      <p className="mt-1.5 text-sm text-[#665B61] leading-relaxed">
                        Cada unidad viene sellada en bolsa cristal para
                        conservar su aroma y textura, terminada con cinta
                        satinada y etiqueta Dulce &amp; Gourmet.
                      </p>
                    </figcaption>
                  </figure>

                  <figure className="bg-white rounded-xl border border-[#E4DFDA] overflow-hidden">
                    <div className="aspect-[4/3] bg-[#EFECE8] overflow-hidden">
                      <img
                        src={PACKAGING_IMAGES.giftBox}
                        alt="Empaque en caja rígida marfil con papel seda, cinta satinada y tarjeta navideña"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="p-5 sm:p-6">
                      <p className="text-xs text-[#6F4D60] font-medium">
                        Caja de regalo x6
                      </p>
                      <p className="mt-1.5 text-sm text-[#665B61] leading-relaxed">
                        Caja rígida tono marfil con papel seda, seis galletas
                        selladas individualmente, lazo satinado ciruela y tarjeta
                        de Navidad lista para obsequiar.
                      </p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'nosotros' && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {activePage === 'contacto' && <ContactPage />}
      </main>

      <Footer cartItems={cartItems} onNavigate={handleNavigate} />

      <ProductModal
        product={selectedProduct}
        initialTab={modalInitialTab}
        onClose={() => setSelectedProduct(null)}
        onAddQuantity={handleAddQuantity}
      />

      <OrderDrawer
        isOpen={isOrderOpen}
        items={cartItems}
        onClose={() => setIsOrderOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onClear={handleClearCart}
      />

      {totalItems > 0 && !isOrderOpen && !selectedProduct && (
        <div
          role="region"
          aria-label="Resumen rápido de tu pedido"
          className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#E4DFDA] bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(38,29,34,0.08)]"
        >
          <div className="px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#665B61] tabular-nums">
                {totalItems} {totalItems === 1 ? 'producto' : 'productos'} en tu pedido
              </p>
              <p className="text-base font-semibold text-[#261D22] tabular-nums leading-tight mt-0.5">
                {formatCLP(cartSubtotal)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOrderOpen(true)}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ver pedido</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
