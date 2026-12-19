import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { type PageView } from '../data/catalog';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activePage: PageView;
  totalItems: number;
  onNavigate: (page: PageView) => void;
  onOpenOrder: () => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
];

export function Header({
  activePage,
  totalItems,
  onNavigate,
  onOpenOrder,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageView) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4DFDA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('catalogo')}
          aria-label="Dulce & Gourmet — Ir al catálogo"
          className="py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] rounded-md cursor-pointer"
        >
          <BrandMark />
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#665B61]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] rounded-xs ${
                  isActive
                    ? 'text-[#261D22] border-[#6F4D60]'
                    : 'text-[#665B61] border-transparent hover:text-[#261D22] hover:border-[#6F4D60]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#E4DFDA] text-[#261D22] hover:border-[#6F4D60]/45 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenOrder}
            aria-label={
              totalItems > 0
                ? `Abrir mi pedido, ${totalItems} productos`
                : 'Abrir mi pedido'
            }
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mi Pedido</span>
            {totalItems > 0 && (
              <span className="tabular-nums pl-1.5 border-l border-white/25">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-[#E4DFDA] bg-white px-5 py-3 flex items-center justify-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`min-h-[40px] px-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2 cursor-pointer ${
                  isActive
                    ? 'text-[#6F4D60] border-[#6F4D60]'
                    : 'text-[#665B61] border-transparent hover:text-[#261D22]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
