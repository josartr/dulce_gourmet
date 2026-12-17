import { ShoppingBag } from 'lucide-react';
import { type Category } from '../data/catalog';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  totalItems: number;
  onOpenOrder: () => void;
  onNavigateCategory: (category: Category) => void;
}

export function Header({
  totalItems,
  onOpenOrder,
  onNavigateCategory,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4DFDA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          aria-label="Dulce & Gourmet — Inicio"
          className="py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] rounded-md"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#665B61]"
        >
          <a
            href="#catalogo"
            onClick={() => onNavigateCategory('Todas')}
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#261D22] transition-colors border-b border-transparent hover:border-[#6F4D60]"
          >
            Catálogo
          </a>
          <a
            href="#catalogo"
            onClick={() => onNavigateCategory('Individuales')}
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#261D22] transition-colors border-b border-transparent hover:border-[#6F4D60]"
          >
            Individuales
          </a>
          <a
            href="#catalogo"
            onClick={() => onNavigateCategory('Cajas Surtidas')}
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#261D22] transition-colors border-b border-transparent hover:border-[#6F4D60]"
          >
            Cajas Surtidas
          </a>
          <a
            href="#contacto"
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#261D22] transition-colors border-b border-transparent hover:border-[#6F4D60]"
          >
            Contacto
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            aria-label={
              totalItems > 0
                ? `Abrir mi selección, ${totalItems} productos`
                : 'Abrir mi selección'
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
    </header>
  );
}
