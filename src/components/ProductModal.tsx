import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X } from 'lucide-react';
import {
  BRAND_INFO,
  buildWhatsAppUrl,
  formatCLP,
  type Product,
} from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  initialTab: 'design' | 'packaging';
  onClose: () => void;
  onAddQuantity: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  initialTab,
  onClose,
  onAddQuantity,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeView, setActiveView] = useState<'design' | 'packaging'>('design');

  useEffect(() => {
    setQuantity(1);
    setActiveView(initialTab);
  }, [product, initialTab]);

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

  const activeImage =
    activeView === 'design' ? product.image : product.packagingImage;
  const activeAlt =
    activeView === 'design'
      ? product.name
      : `Empaque real de ${product.name}`;

  const directInquiryHref = buildWhatsAppUrl(
    `Hola ${BRAND_INFO.name}, me gustaría consultar por ${product.name} (${product.presentation} · ${formatCLP(product.price)}).`
  );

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
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-[#E4DFDA] shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de producto"
          className="absolute top-4 right-4 z-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-white/95 text-[#665B61] hover:text-[#261D22] border border-[#E4DFDA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left: Unified 60-30-10 Studio Photo Gallery */}
        <div className="md:col-span-6 bg-[#FAF8F6] p-5 sm:p-6 border-b md:border-b-0 md:border-r border-[#E4DFDA] flex flex-col justify-between gap-4">
          <div className="p-2.5 rounded-xl bg-[#EFECE8] border border-[#E4DFDA]">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-white">
              <img
                key={`${product.id}-${activeView}`}
                src={activeImage}
                alt={activeAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div
              role="tablist"
              aria-label="Cambiar vista del producto"
              className="grid grid-cols-2 gap-2.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'design'}
                onClick={() => setActiveView('design')}
                className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] ${
                  activeView === 'design'
                    ? 'bg-white border-[#6F4D60] text-[#261D22]'
                    : 'bg-[#EFECE8]/60 border-[#E4DFDA] text-[#665B61] hover:text-[#261D22]'
                }`}
              >
                <img
                  src={product.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-12 h-9 rounded object-cover bg-[#EFECE8] shrink-0"
                />
                <div className="min-w-0">
                  <span className="block text-xs font-medium leading-tight truncate">
                    Diseño
                  </span>
                  <span className="block text-[11px] text-[#665B61] truncate mt-0.5">
                    Vista de galleta
                  </span>
                </div>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'packaging'}
                onClick={() => setActiveView('packaging')}
                className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4D60] ${
                  activeView === 'packaging'
                    ? 'bg-white border-[#6F4D60] text-[#261D22]'
                    : 'bg-[#EFECE8]/60 border-[#E4DFDA] text-[#665B61] hover:text-[#261D22]'
                }`}
              >
                <img
                  src={product.packagingImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-12 h-9 rounded object-cover bg-[#EFECE8] shrink-0"
                />
                <div className="min-w-0">
                  <span className="block text-xs font-medium leading-tight truncate">
                    Empaque real
                  </span>
                  <span className="block text-[11px] text-[#665B61] truncate mt-0.5">
                    Cómo se entrega
                  </span>
                </div>
              </button>
            </div>

            <p className="text-xs text-[#665B61] leading-relaxed px-0.5">
              {activeView === 'packaging'
                ? product.packagingCaption
                : `Fotografía fiel del diseño ${product.name} elaborado en glaseado real artesanal.`}
            </p>
          </div>
        </div>

        {/* Right: Contiguous Product Details & Actions */}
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
              <dt className="font-medium text-[#261D22]">Cómo se entrega</dt>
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

          <div className="mt-auto pt-6 border-t border-[#E4DFDA] space-y-3">
            <div className="flex items-center gap-3">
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

            <a
              href={directInquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[40px] px-4 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] hover:border-[#6F4D60]/45 hover:text-[#6F4D60] text-xs font-medium text-[#261D22] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Consultar este diseño por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
