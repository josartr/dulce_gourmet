import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  PRODUCTS,
  type CartItem,
  type Category,
  type Product,
} from './data/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { OrderDrawer } from './components/OrderDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todas');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todas') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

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

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6] text-[#261D22]">
      <Header
        totalItems={totalItems}
        onOpenOrder={() => setIsOrderOpen(true)}
        onNavigateCategory={(category) => setActiveCategory(category)}
      />

      <main className="flex-1">
        <Hero />

        <section
          id="catalogo"
          aria-labelledby="catalogo-heading"
          className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DFDA]">
            <div>
              <p className="text-xs text-[#665B61] tracking-wide">
                Lista de precios · {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'diseño' : 'diseños'}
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

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={cart[product.id] ?? 0}
                onSelect={setSelectedProduct}
                onAdd={handleAddOne}
                onUpdateQuantity={handleUpdateQuantity}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer cartItems={cartItems} />

      <ProductModal
        product={selectedProduct}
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
    </div>
  );
}
