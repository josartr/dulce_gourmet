import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  BRAND_INFO,
  buildWhatsAppUrl,
  type QuoteFormData,
} from '../data/catalog';

const INITIAL_FORM: QuoteFormData = {
  inquiryType: 'cotizacion',
  name: '',
  email: '',
  phone: '',
  orderType: 'Cajas regalo surtidas',
  quantity: '',
  eventDate: '',
  message: '',
};

const ORDER_TYPES = [
  'Galletas individuales',
  'Cajas regalo surtidas',
  'Pedido corporativo / empresa',
  'Evento familiar o celebración',
];

function buildQuoteBody(data: QuoteFormData): string {
  const isQuote = data.inquiryType === 'cotizacion';
  const lines: string[] = [
    isQuote
      ? `Solicitud de cotización — ${BRAND_INFO.name}`
      : `Consulta desde el catálogo — ${BRAND_INFO.name}`,
    '',
    `Nombre: ${data.name.trim()}`,
    `Correo: ${data.email.trim()}`,
  ];

  if (data.phone.trim()) {
    lines.push(`Teléfono / WhatsApp: ${data.phone.trim()}`);
  }

  if (isQuote) {
    lines.push(`Tipo de pedido: ${data.orderType}`);
    if (data.quantity.trim()) {
      lines.push(`Cantidad aproximada: ${data.quantity.trim()}`);
    }
    if (data.eventDate.trim()) {
      lines.push(`Fecha deseada: ${data.eventDate.trim()}`);
    }
  }

  lines.push('');
  lines.push('Detalle:');
  lines.push(data.message.trim());

  return lines.join('\n');
}

type DeliveryState = 'idle' | 'sent' | 'manual';

export function ContactPage() {
  const [form, setForm] = useState<QuoteFormData>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deliveryState, setDeliveryState] = useState<DeliveryState>('idle');
  const [submittedData, setSubmittedData] = useState<QuoteFormData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2 || !trimmedEmail || trimmedMessage.length < 5) {
      setFormError('Por favor completa tu nombre, correo y detalle del mensaje.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          website: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        sent?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (response.status === 400 || response.status === 429) {
        setFormError(
          payload.error || 'Revisa los datos ingresados e intenta nuevamente.'
        );
        return;
      }

      setSubmittedData({ ...form });
      if (response.ok && payload.sent) {
        setDeliveryState('sent');
      } else {
        setDeliveryState('manual');
      }
    } catch {
      setSubmittedData({ ...form });
      setDeliveryState('manual');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setDeliveryState('idle');
    setFormError(null);
    setHoneypot('');
    setForm(INITIAL_FORM);
  };

  const directWhatsApp = buildWhatsAppUrl(
    `Hola ${BRAND_INFO.name}, me gustaría hacer una consulta o solicitar una cotización de galletas decoradas.`
  );

  const submittedBody = submittedData ? buildQuoteBody(submittedData) : '';
  const submittedSubject = submittedData
    ? submittedData.inquiryType === 'cotizacion'
      ? `Cotización Dulce & Gourmet — ${submittedData.name.trim()}`
      : `Consulta Dulce & Gourmet — ${submittedData.name.trim()}`
    : '';
  const submittedMailtoHref = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
    submittedSubject
  )}&body=${encodeURIComponent(submittedBody)}`;
  const submittedWhatsAppHref = buildWhatsAppUrl(submittedBody);

  return (
    <section className="bg-[#FAF8F6]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 text-xs font-medium text-[#665B61] tracking-wide">
              <span>Contacto</span>
              <span aria-hidden="true">·</span>
              <span>Cotizaciones a medida</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-tight text-[#261D22] [text-wrap:balance]">
              Conversemos sobre tu{' '}
              <em className="italic font-normal text-[#6F4D60]">
                cotización o pedido
              </em>
            </h1>

            <p className="mt-4 text-[15px] sm:text-base text-[#665B61] leading-relaxed">
              Escríbenos para cotizar cajas navideñas, galletas personalizadas
              para eventos familiares o regalos corporativos de fin de año.
            </p>

            <dl className="mt-8 pt-6 border-t border-[#E4DFDA] divide-y divide-[#E4DFDA] text-sm">
              <div className="py-4 first:pt-0">
                <dt className="text-xs font-medium text-[#665B61]">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#261D22] hover:text-[#6F4D60] transition-colors tabular-nums"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#6F4D60] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{BRAND_INFO.whatsappDisplay}</span>
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#665B61]">Instagram</dt>
                <dd className="mt-1">
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#261D22] hover:text-[#6F4D60] transition-colors"
                  >
                    <Instagram
                      className="w-4 h-4 text-[#6F4D60] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{BRAND_INFO.instagramHandle}</span>
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#665B61]">
                  Correo electrónico
                </dt>
                <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[#261D22] hover:text-[#6F4D60] transition-colors break-all"
                  >
                    <Mail
                      className="w-4 h-4 text-[#6F4D60] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{BRAND_INFO.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 text-xs text-[#665B61] hover:text-[#6F4D60] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#5E9E91]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-[#665B61]">
                  Horario de atención
                </dt>
                <dd className="mt-1 text-[#261D22]">{BRAND_INFO.schedule}</dd>
              </div>

              <div className="py-4 last:pb-0">
                <dt className="text-xs font-medium text-[#665B61]">
                  Cotizaciones especiales
                </dt>
                <dd className="mt-1 text-[#665B61] leading-relaxed">
                  Respondemos cotizaciones personalizadas para empresas,
                  celebraciones y pedidos por volumen con opciones de empaque y
                  diseño.
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Quote & Contact Form (ready for future email service hookup) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#E4DFDA] p-6 sm:p-8">
              {submittedData ? (
                <div className="py-4 space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6F4D60]">
                      {deliveryState === 'sent' && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#5E9E91] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {deliveryState === 'sent'
                          ? 'Enviado correctamente'
                          : 'Solicitud preparada'}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#261D22] mt-1.5">
                      Gracias, {submittedData.name.trim()}
                    </h2>
                    {deliveryState === 'sent' ? (
                      <p className="mt-2 text-sm text-[#665B61] leading-relaxed">
                        Tu{' '}
                        {submittedData.inquiryType === 'cotizacion'
                          ? 'cotización'
                          : 'consulta'}{' '}
                        fue enviada directamente a{' '}
                        <span className="font-medium text-[#261D22]">
                          {BRAND_INFO.email}
                        </span>
                        . Te responderemos a la brevedad en tu correo{' '}
                        <span className="font-medium text-[#261D22]">
                          {submittedData.email.trim()}
                        </span>
                        .
                      </p>
                    ) : (
                      <p className="mt-2 text-sm text-[#665B61] leading-relaxed">
                        Preparamos el resumen de tu{' '}
                        {submittedData.inquiryType === 'cotizacion'
                          ? 'cotización'
                          : 'consulta'}{' '}
                        dirigido a{' '}
                        <span className="font-medium text-[#261D22]">
                          {BRAND_INFO.email}
                        </span>
                        . Elige cómo prefieres enviarlo ahora:
                      </p>
                    )}
                  </div>

                  <pre className="p-4 rounded-xl bg-[#FAF8F6] border border-[#E4DFDA] text-xs text-[#261D22] whitespace-pre-wrap font-sans leading-relaxed">
                    {submittedBody}
                  </pre>

                  {deliveryState === 'sent' ? (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={submittedWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                      >
                        <MessageCircle
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Complementar por WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] hover:border-[#6F4D60]/45 hover:text-[#6F4D60] text-[#261D22] text-sm font-medium inline-flex items-center justify-center whitespace-nowrap transition-colors cursor-pointer"
                      >
                        Enviar otra solicitud
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={submittedMailtoHref}
                          className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                        >
                          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Enviar por correo</span>
                        </a>

                        <a
                          href={submittedWhatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] hover:border-[#6F4D60]/45 hover:text-[#6F4D60] text-[#261D22] text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                        >
                          <MessageCircle
                            className="w-4 h-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Enviar por WhatsApp</span>
                        </a>
                      </div>

                      <div className="pt-2 border-t border-[#E4DFDA]">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="text-xs font-medium text-[#665B61] hover:text-[#261D22] underline underline-offset-4 cursor-pointer"
                        >
                          Escribir otra cotización o consulta
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Sitio web</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E4DFDA]">
                    <div>
                      <h2 className="font-serif text-2xl text-[#261D22]">
                        {form.inquiryType === 'cotizacion'
                          ? 'Solicitar cotización'
                          : 'Enviar consulta'}
                      </h2>
                      <p className="text-xs text-[#665B61] mt-1">
                        Destinatario: {BRAND_INFO.email}
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Tipo de solicitud"
                      className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE8] border border-[#E4DFDA] shrink-0 self-start sm:self-auto"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={form.inquiryType === 'cotizacion'}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            inquiryType: 'cotizacion',
                          }))
                        }
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          form.inquiryType === 'cotizacion'
                            ? 'bg-white text-[#261D22] shadow-xs'
                            : 'text-[#665B61] hover:text-[#261D22]'
                        }`}
                      >
                        Cotización
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={form.inquiryType === 'consulta'}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            inquiryType: 'consulta',
                          }))
                        }
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          form.inquiryType === 'consulta'
                            ? 'bg-white text-[#261D22] shadow-xs'
                            : 'text-[#665B61] hover:text-[#261D22]'
                        }`}
                      >
                        Consulta general
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#261D22] mb-1.5"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Tu nombre"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] placeholder:text-[#665B61]/60 focus:bg-white focus:outline-none focus:border-[#6F4D60]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#261D22] mb-1.5"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="nombre@correo.cl"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] placeholder:text-[#665B61]/60 focus:bg-white focus:outline-none focus:border-[#6F4D60]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#261D22] mb-1.5"
                      >
                        Teléfono o WhatsApp (opcional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+56 9 0000 0000"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] placeholder:text-[#665B61]/60 focus:bg-white focus:outline-none focus:border-[#6F4D60]"
                      />
                    </div>

                    {form.inquiryType === 'cotizacion' && (
                      <div>
                        <label
                          htmlFor="quote-type"
                          className="block text-xs font-medium text-[#261D22] mb-1.5"
                        >
                          Tipo de pedido
                        </label>
                        <select
                          id="quote-type"
                          value={form.orderType}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              orderType: e.target.value,
                            }))
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] focus:bg-white focus:outline-none focus:border-[#6F4D60]"
                        >
                          {ORDER_TYPES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {form.inquiryType === 'cotizacion' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="quote-quantity"
                          className="block text-xs font-medium text-[#261D22] mb-1.5"
                        >
                          Cantidad aproximada
                        </label>
                        <input
                          id="quote-quantity"
                          type="text"
                          value={form.quantity}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              quantity: e.target.value,
                            }))
                          }
                          placeholder="Ej.: 24 galletas o 6 cajas x6"
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] placeholder:text-[#665B61]/60 focus:bg-white focus:outline-none focus:border-[#6F4D60]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-date"
                          className="block text-xs font-medium text-[#261D22] mb-1.5"
                        >
                          Fecha estimada de entrega
                        </label>
                        <input
                          id="quote-date"
                          type="date"
                          value={form.eventDate}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              eventDate: e.target.value,
                            }))
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] focus:bg-white focus:outline-none focus:border-[#6F4D60]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#261D22] mb-1.5"
                    >
                      {form.inquiryType === 'cotizacion'
                        ? 'Cuéntanos qué diseños o personalización necesitas'
                        : 'Tu mensaje'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder={
                        form.inquiryType === 'cotizacion'
                          ? 'Indícanos modelos de interés, colores, mensaje de tarjeta o si es para empresa...'
                          : 'Escribe tu consulta aquí...'
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E4DFDA] bg-[#FAF8F6] text-sm text-[#261D22] placeholder:text-[#665B61]/60 focus:bg-white focus:outline-none focus:border-[#6F4D60] resize-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#A13A44] bg-[#FBF2F3] border border-[#EBCBD0] rounded-lg px-3.5 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] disabled:opacity-65 disabled:cursor-not-allowed text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 shrink-0 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {form.inquiryType === 'cotizacion'
                            ? 'Enviar cotización'
                            : 'Enviar consulta'}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
