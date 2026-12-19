import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, type PageView } from '../data/catalog';

interface AboutPageProps {
  onNavigate: (page: PageView) => void;
}

const PILLARS = [
  {
    number: '01.',
    title: 'Emprendimiento familiar',
    description:
      'Dulce & Gourmet nació en la cocina de nuestra casa, impulsado por el cariño de compartir recetas caseras en familia y convertir cada fecha especial en un recuerdo cercano.',
  },
  {
    number: '02.',
    title: 'Elaboración 100% artesanal',
    description:
      'Horneamos en pequeños lotes con mantequilla natural, vainilla y especias suaves. Cada galleta se corta y decora a mano alzada en glaseado real, sin moldes industriales ni procesos en serie.',
  },
  {
    number: '03.',
    title: 'Detalles listos para regalar',
    description:
      'Cuidamos la presentación tanto como el sabor: sellado individual para preservar la frescura, cintas satinadas y cajas pensadas para mesas familiares, regalos y detalles de empresa.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#FAF8F6]">
      {/* Editorial Story Split */}
      <section className="border-b border-[#E4DFDA]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex items-center gap-2 text-xs font-medium text-[#665B61] tracking-wide">
                <span>Nosotros</span>
                <span aria-hidden="true">·</span>
                <span>Emprendimiento familiar</span>
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-tight text-[#261D22] [text-wrap:balance]">
                Repostería artesanal{' '}
                <em className="italic font-normal text-[#6F4D60]">
                  hecha en familia
                </em>
              </h1>

              <p className="mt-5 text-[15px] sm:text-base text-[#665B61] leading-relaxed">
                En <strong>{BRAND_INFO.name}</strong> somos un emprendimiento
                familiar dedicado a crear galletas y productos artesanales con
                tiempo, oficio y dedicación real en cada horneado.
              </p>

              <p className="mt-4 text-[15px] sm:text-base text-[#665B61] leading-relaxed">
                Creemos en las cosas hechas sin apuro: elegir buenos
                ingredientes, probar cada mezcla en casa y decorar a mano cada
                figura navideña para que al abrir una bolsa o una caja se sienta
                el cariño de un regalo único.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('catalogo')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6F4D60]"
                >
                  <span>Explorar catálogo</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#E4DFDA] bg-white hover:border-[#6F4D60]/45 hover:text-[#6F4D60] text-[#261D22] text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Solicitar cotización
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="p-3 sm:p-4 rounded-2xl bg-[#EFECE8] border border-[#E4DFDA]">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={BRAND_INFO.aboutImage}
                    alt="Decoración artesanal de galletas navideñas en el taller familiar Dulce & Gourmet"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-3 px-1 flex items-center justify-between gap-4 text-xs text-[#665B61]">
                  <span>Taller familiar · Decoración a mano en glaseado real</span>
                  <span className="shrink-0">Dulce &amp; Gourmet</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="max-w-xl mb-10 sm:mb-12">
          <p className="text-xs text-[#665B61] tracking-wide">
            Nuestra forma de trabajar
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#261D22] mt-1.5 [text-wrap:balance]">
            Lo que define cada galleta
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {PILLARS.map((pillar) => (
            <div key={pillar.number} className="pt-5 border-t border-[#E4DFDA]">
              <span className="text-xs font-semibold text-[#6F4D60] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="font-serif text-xl text-[#261D22] mt-2">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#665B61] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Closing Callout */}
        <div className="mt-16 pt-10 border-t border-[#E4DFDA] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-serif text-2xl text-[#261D22]">
              ¿Buscas diseños personalizados o un pedido especial?
            </h3>
            <p className="mt-1.5 text-sm text-[#665B61] leading-relaxed">
              Preparamos cotizaciones a medida para celebraciones familiares,
              colegios y regalos corporativos de fin de año.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contacto')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#6F4D60] hover:bg-[#563949] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <span>Ir a contacto y cotizaciones</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
