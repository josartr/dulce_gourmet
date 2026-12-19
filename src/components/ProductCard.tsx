import { useState } from 'react';
import { Minus, Package, Plus } from 'lucide-react';
import { formatCLP, type Product } from '../data/catalog';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onSelect: (product: Product, initialTab?: 'design' | 'packaging') => void;
  onAdd: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

export function ProductCard({
  product,
  quantity,
  onSelect,
  onAdd,
  onUpdateQuantity,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-[#E4DFDA] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(38,29,34,0.06)] flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(product, 'design')}
        aria-label={`Ver detalles de ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE8] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6F4D60] cursor-pointer"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EFECE8]">
            <span className="font-serif text-sm text-[#665B61]">
              {product.name}
            </span>
          </div>
        )}
      </button>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#665B61]">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.presentation}</span>
          {product.editionNote && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#6F4D60] font-medium">
                {product.editionNote}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product, 'design')}
          className="text-left mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] rounded cursor-pointer"
        >
          <h3 className="font-serif text-xl text-[#261D22] leading-snug group-hover:text-[#6F4D60] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="mt-2 text-sm text-[#665B61] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-3 mb-5">
          <button
            type="button"
            onClick={() => onSelect(product, 'packaging')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#665B61] hover:text-[#6F4D60] transition-colors underline underline-offset-4 decoration-[#E4DFDA] hover:decoration-[#6F4D60] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] rounded"
          >
            <Package className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Ver empaque real</span>
          </button>
        </div>

        <div className="mt-auto pt-4 border-t border-[#E4DFDA] flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-[#6F4D60] tabular-nums">
            {formatCLP(product.price)}
          </span>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(product)}
              className="min-h-[40px] px-4 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] hover:bg-[#6F4D60] hover:border-[#6F4D60] hover:text-white text-[#261D22] text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] cursor-pointer"
            >
              Agregar
            </button>
          ) : (
            <div
              className="inline-flex items-center rounded-lg border border-[#6F4D60]/35 bg-[#FAF8F6] overflow-hidden shrink-0"
              aria-label={`Cantidad de ${product.name}`}
            >
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                aria-label={`Quitar una unidad de ${product.name}`}
                className="min-w-[36px] min-h-[38px] inline-flex items-center justify-center text-[#6F4D60] hover:bg-[#6F4D60]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6F4D60]"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-xs font-semibold text-[#261D22] tabular-nums select-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                aria-label={`Sumar una unidad de ${product.name}`}
                className="min-w-[36px] min-h-[38px] inline-flex items-center justify-center text-[#6F4D60] hover:bg-[#6F4D60]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6F4D60]"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
