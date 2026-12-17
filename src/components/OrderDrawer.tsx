import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  buildOrderSummaryText,
  buildWhatsAppUrl,
  formatCLP,
  type CartItem,
} from '../data/catalog';

interface OrderDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onClear: () => void;
}

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onClear,
}: OrderDrawerProps) {
  const [deliveryDate, setDeliveryDate] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const orderText = buildOrderSummaryText(items, deliveryDate, giftNote);
  const whatsappHref = buildWhatsAppUrl(orderText);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-[#2B2127]/40 backdrop-blur-xs"
    >
      <div className="w-full max-w-md h-full bg-[#FCFBFA] border-l border-[#E9E2E6] shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-[#E9E2E6] bg-white flex items-center justify-between gap-4">
          <div>
            <h2
              id="order-drawer-title"
              className="font-serif text-xl text-[#2B2127]"
            >
              Tu Pedido Navideño
            </h2>
            <p className="text-xs text-[#6C5F67] mt-0.5 tabular-nums">
              {totalCount === 0
                ? 'Aún no has agregado productos'
                : `${totalCount} ${totalCount === 1 ? 'artículo seleccionado' : 'artículos seleccionados'}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar resumen de pedido"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-[#6C5F67] hover:text-[#2B2127] hover:bg-[#F5F2F0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-lg text-[#2B2127]">
                Tu selección está vacía
              </p>
              <p className="text-sm text-[#6C5F67] mt-2 max-w-xs leading-relaxed">
                Explora nuestras galletas decoradas y cajas regalo para armar tu
                pedido de Navidad y enviarlo directamente por WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[42px] px-5 py-2 rounded-lg bg-[#6F4D60] hover:bg-[#573A4A] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Ver catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#E9E2E6]">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-18 h-14 rounded-lg object-cover bg-[#F5F2F0] border border-[#E9E2E6] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base text-[#2B2127] leading-snug truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 0)}
                          aria-label={`Eliminar ${product.name}`}
                          className="p-1 text-[#6C5F67] hover:text-[#D66D72] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6C5F67] mt-0.5">
                        {product.presentation}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-md border border-[#E9E2E6] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, quantity - 1)
                            }
                            aria-label={`Disminuir cantidad de ${product.name}`}
                            className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center text-[#6F4D60] hover:bg-[#F5F2F0] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#2B2127]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, quantity + 1)
                            }
                            aria-label={`Aumentar cantidad de ${product.name}`}
                            className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center text-[#6F4D60] hover:bg-[#F5F2F0] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#6F4D60] tabular-nums">
                          {formatCLP(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-[#E9E2E6] space-y-4">
                <div>
                  <label
                    htmlFor="delivery-date"
                    className="block text-xs font-medium text-[#2B2127] mb-1.5"
                  >
                    Fecha tentativa de entrega (opcional)
                  </label>
                  <input
                    id="delivery-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-[#E9E2E6] bg-white text-sm text-[#2B2127] focus:outline-none focus:border-[#6F4D60]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gift-note"
                    className="block text-xs font-medium text-[#2B2127] mb-1.5"
                  >
                    Nota de tarjeta o personalización (opcional)
                  </label>
                  <textarea
                    id="gift-note"
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Ej.: Mensaje para tarjeta o logotipo corporativo"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E9E2E6] bg-white text-sm text-[#2B2127] placeholder:text-[#6C5F67]/60 focus:outline-none focus:border-[#6F4D60] resize-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs text-[#6C5F67] hover:text-[#2B2127] underline underline-offset-4 cursor-pointer"
                >
                  Vaciar selección
                </button>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#E9E2E6] bg-white space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#6C5F67]">Total estimado</span>
              <span className="font-serif text-2xl font-medium text-[#2B2127] tabular-nums">
                {formatCLP(subtotal)}
              </span>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#6F4D60] hover:bg-[#573A4A] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enviar pedido por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full min-h-[42px] px-4 py-2 rounded-lg border border-[#E9E2E6] bg-[#FCFBFA] hover:border-[#6F4D60]/45 text-[#2B2127] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5E9E91]" aria-hidden="true" />
                  <span>Resumen copiado al portapapeles</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#6C5F67]" aria-hidden="true" />
                  <span>Copiar resumen del pedido</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
