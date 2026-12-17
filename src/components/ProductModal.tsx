import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatCLP, type Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddQuantity: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddQuantity,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleConfirmAdd = () => {
    onAddQuantity(product, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#261D22]/45 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E4DFDA] shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de producto"
          className="absolute top-4 right-4 z-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-white/90 text-[#665B61] hover:text-[#261D22] border border-[#E4DFDA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="md:col-span-6 bg-[#EFECE8] aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#665B61] pr-10">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.presentation}</span>
          </div>

          <h2
            id="product-modal-title"
            className="font-serif text-2xl sm:text-3xl text-[#261D22] leading-tight mt-2"
          >
            {product.name}
          </h2>

          <p className="text-lg font-semibold text-[#6F4D60] tabular-nums mt-2">
            {formatCLP(product.price)}
          </p>

          <p className="mt-4 text-sm text-[#665B61] leading-relaxed">
            {product.fullDescription}
          </p>

          <dl className="mt-6 pt-5 border-t border-[#E4DFDA] space-y-3 text-xs">
            <div>
              <dt className="font-medium text-[#261D22]">Notas de sabor</dt>
              <dd className="text-[#665B61] mt-0.5 leading-relaxed">
                {product.flavorNotes}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#261D22]">Presentación</dt>
              <dd className="text-[#665B61] mt-0.5 leading-relaxed">
                {product.packaging}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#261D22]">Conservación</dt>
              <dd className="text-[#665B61] mt-0.5 leading-relaxed">
                {product.shelfLife}
              </dd>
            </div>
          </dl>

          <div className="mt-7 pt-5 border-t border-[#E4DFDA] flex items-center gap-3">
            <div className="inline-flex items-center rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Reducir cantidad"
                className="min-w-[40px] min-h-[44px] inline-flex items-center justify-center text-[#261D22] hover:text-[#6F4D60] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#261D22]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar cantidad"
                className="min-w-[40px] min-h-[44px] inline-flex items-center justify-center text-[#261D22] hover:text-[#6F4D60] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60] cursor-pointer"
            >
              Agregar · {formatCLP(product.price * quantity)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
