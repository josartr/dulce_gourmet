import { ArrowDown } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/catalog';

export function Hero() {
  const quickWhatsApp = buildWhatsAppUrl(
    `Hola ${BRAND_INFO.name}, vi su catálogo de Navidad y me gustaría consultar por sus galletas decoradas.`
  );

  return (
    <section
      id="inicio"
      className="bg-[#FAF8F6] border-b border-[#E4DFDA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 text-xs font-medium text-[#665B61] tracking-wide">
              <span>{BRAND_INFO.seasonLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Catálogo de precios</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.25rem,3.9vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[#261D22] [text-wrap:balance]">
              Galletas decoradas{' '}
              <em className="italic font-normal text-[#6F4D60]">a mano</em>{' '}
              esta Navidad
            </h1>

            <p className="mt-5 text-[15px] sm:text-base text-[#665B61] leading-relaxed max-w-md">
              Diseños artesanales en masa de mantequilla y glaseado real con el
              sello de Dulce &amp; Gourmet. Explora cada modelo y consulta los
              valores de temporada.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60]"
              >
                <span>Ver precios</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-[#E4DFDA] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#665B61]">
              <span>Glaseado real artesanal</span>
              <span aria-hidden="true">·</span>
              <span>Empaque individual</span>
              <span aria-hidden="true">·</span>
              <a
                href={quickWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#261D22] font-medium hover:text-[#6F4D60] transition-colors tabular-nums"
              >
                WhatsApp {BRAND_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure className="p-3 sm:p-4 rounded-2xl bg-[#EFECE8] border border-[#E4DFDA]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={BRAND_INFO.heroImage}
                  alt="Colección navideña de galletas decoradas a mano por Dulce & Gourmet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 px-1 flex items-center justify-between gap-4 text-xs text-[#665B61]">
                <span>Colección Navidad · Dulce &amp; Gourmet Bakery</span>
                <span className="tabular-nums shrink-0">Desde $2.500 CLP</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
