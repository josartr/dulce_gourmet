export type Category = 'Todas' | 'Individuales' | 'Cajas Surtidas';

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'Todas'>;
  presentation: string;
  price: number;
  shortDescription: string;
  fullDescription: string;
  flavorNotes: string;
  shelfLife: string;
  packaging: string;
  image: string;
  featured?: boolean;
  editionNote?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const BRAND_INFO = {
  name: 'Dulce & Gourmet',
  seasonLabel: 'Edición Navidad 2026',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_22.34.16_aca6510e.jpeg',
  heroImage: '/src/assets/images/cookie_coleccion_dulce_gourmet_1797475919939.jpg',
  whatsappNumber: '56942778818',
  whatsappDisplay: '+56 9 4277 8818',
  schedule: 'Lunes a Sábado · 09:30 a 19:30 hrs',
  leadTimeNote: 'Galletas decoradas a mano · Consultas y reservas por WhatsApp',
  locationNote: 'Repostería artesanal',
} as const;

export const CATEGORIES: Category[] = [
  'Todas',
  'Individuales',
  'Cajas Surtidas',
];

export const PRODUCTS: Product[] = [
  {
    id: 'muneco-jengibre',
    name: 'Muñeco de Jengibre Clásico',
    category: 'Individuales',
    presentation: '1 unidad · 10 cm',
    price: 2500,
    shortDescription:
      'Glaseado tono jengibre con lazo verde oliva, tres botones rojos y bordes nevados delineados a mano.',
    fullDescription:
      'Nuestro clásico muñeco navideño en glaseado real tono caramelo, mejillas rosadas, delicado lazo verde oliva al cuello y bordes ondulados en blanco nieve.',
    flavorNotes: 'Masa de mantequilla natural con toque suave de vainilla y especias dulces.',
    shelfLife: '15 días en empaque sellado a temperatura ambiente.',
    packaging: 'Bolsa individual termosellada lista para regalar.',
    image: '/src/assets/images/cookie_muneco_jengibre_real_1797475922321.jpg',
    featured: true,
    editionNote: 'Favorita',
  },
  {
    id: 'reno-rodolfo',
    name: 'Reno Rodolfo',
    category: 'Individuales',
    presentation: '1 unidad · 9 cm',
    price: 2500,
    shortDescription:
      'Tierno rostro de reno en glaseado crema y cacao, con astas delineadas y clásica nariz roja brillante.',
    fullDescription:
      'Diseño cálido y expresivo en glaseado suave color crema y caramelo, con detalle blanco en la frente, astas pintadas a mano y nariz roja en relieve.',
    flavorNotes: 'Mantequilla sin sal y extracto natural de vainilla.',
    shelfLife: '15 días en empaque individual termosellado.',
    packaging: 'Bolsa individual termosellada.',
    image: '/src/assets/images/cookie_reno_rodolfo_real_1797475921739.jpg',
    featured: true,
  },
  {
    id: 'campana-botanica-roja',
    name: 'Campana Botánica Roja',
    category: 'Individuales',
    presentation: '1 unidad · 9 cm',
    price: 2800,
    shortDescription:
      'Campana en glaseado rojo carmesí con ramas botánicas verde oliva en relieve y delicado lazo rosa pastel.',
    fullDescription:
      'Elegante campana navideña de base rojo intenso con suaves destellos rosados, tres ramas de follaje en relieve verde oliva y lazo superior en rosa pálido.',
    flavorNotes: 'Masa de mantequilla artesanal con sutil aroma a vainilla.',
    shelfLife: '15 días en empaque sellado.',
    packaging: 'Bolsa individual termosellada.',
    image: '/src/assets/images/cookie_campana_botanica_real_1797475923908.jpg',
    editionNote: 'Edición especial',
  },
  {
    id: 'campana-bastones-caramelo',
    name: 'Campana Bastones de Caramelo',
    category: 'Individuales',
    presentation: '1 unidad · 9 cm',
    price: 2800,
    shortDescription:
      'Glaseado blanco nieve decorado con bastones de caramelo, lazo rojo y delicados lunares en rosa y carmesí.',
    fullDescription:
      'Campana luminosa en blanco marfil con dos bastones de caramelo pintados en rojo y rosa, coronada por un lazo fino y lunares festivos.',
    flavorNotes: 'Mantequilla artesanal y glaseado real con notas suaves de limón.',
    shelfLife: '15 días en empaque individual sellado.',
    packaging: 'Bolsa individual termosellada.',
    image: '/src/assets/images/cookie_campana_bastones_real_1797475925098.jpg',
  },
  {
    id: 'esfera-escocesa-tartan',
    name: 'Esfera Escocesa Tartán',
    category: 'Individuales',
    presentation: '1 unidad · 9 cm',
    price: 2500,
    shortDescription:
      'Galleta redonda en rojo navideño con tramado tartán escocés delineado a mano en blanco y verde oliva.',
    fullDescription:
      'Inspirada en los textiles clásicos de invierno, combina una base rojo mate con líneas cruzadas precisas en blanco nieve y verde oliva.',
    flavorNotes: 'Masa de mantequilla dorada y vainilla natural.',
    shelfLife: '15 días en empaque sellado.',
    packaging: 'Bolsa individual termosellada.',
    image: '/src/assets/images/cookie_esfera_tartan_real_1797475927215.jpg',
  },
  {
    id: 'coleccion-surtida-dulce-gourmet',
    name: 'Caja Surtida Dulce & Gourmet',
    category: 'Cajas Surtidas',
    presentation: '6 unidades surtidas',
    price: 15900,
    shortDescription:
      'Selección variada con casitas navideñas, pinos, chalecos, Santa, muñecos de jengibre y fachada Bakery.',
    fullDescription:
      'Nuestra colección más completa para regalar o compartir en la mesa de Nochebuena. Incluye diseños exclusivos de temporada hechos a mano según disponibilidad del taller.',
    flavorNotes: 'Surtido de masa de mantequilla vainilla y masa especiada suave.',
    shelfLife: '15 días en caja de presentación con empaque individual.',
    packaging: 'Caja de regalo con papel seda, cinta natural y tarjeta navideña.',
    image: '/src/assets/images/cookie_coleccion_dulce_gourmet_1797475919939.jpg',
    featured: true,
    editionNote: 'Más solicitada',
  },
];

export function formatCLP(amount: number): string {
  return `$${amount.toLocaleString('es-CL')} CLP`;
}

export function buildOrderSummaryText(
  items: CartItem[],
  deliveryDate: string,
  giftNote: string
): string {
  if (items.length === 0) {
    return `Hola ${BRAND_INFO.name}, vi su catálogo de Navidad y me gustaría consultar por galletas decoradas.`;
  }

  const lines: string[] = [
    `Hola ${BRAND_INFO.name}, me gustaría consultar/pedir las siguientes galletas de Navidad:`,
    '',
  ];

  let total = 0;
  for (const { product, quantity } of items) {
    const subtotal = product.price * quantity;
    total += subtotal;
    lines.push(
      `• ${quantity}x ${product.name} (${product.presentation}) — ${formatCLP(subtotal)}`
    );
  }

  lines.push('');
  lines.push(`Total referencial: ${formatCLP(total)}`);

  if (deliveryDate.trim()) {
    lines.push(`Fecha deseada: ${deliveryDate.trim()}`);
  }
  if (giftNote.trim()) {
    lines.push(`Nota adicional: ${giftNote.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
