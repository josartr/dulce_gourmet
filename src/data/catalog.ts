export type PageView = 'catalogo' | 'nosotros' | 'contacto';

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
  packagingImage: string;
  packagingCaption: string;
  featured?: boolean;
  editionNote?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface QuoteFormData {
  inquiryType: 'cotizacion' | 'consulta';
  name: string;
  email: string;
  phone: string;
  orderType: string;
  quantity: string;
  eventDate: string;
  message: string;
}

export const PACKAGING_IMAGES = {
  individual: '/src/assets/images/empaque_casita_bakery_1797715592970.jpg',
  giftBox: '/src/assets/images/empaque_caja_regalo_real_1797715167734.jpg',
} as const;

export const BRAND_INFO = {
  name: 'Dulce & Gourmet',
  seasonLabel: 'Edición Navidad 2026',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_22.34.16_aca6510e.jpeg',
  heroImage: '/src/assets/images/cookie_coleccion_dulce_gourmet_1797475919939.jpg',
  aboutImage: '/src/assets/images/nosotros_taller_familiar_1797718517381.jpg',
  whatsappNumber: '56942778818',
  whatsappDisplay: '+56 9 4277 8818',
  email: 'dulceygourmet03@gmail.com',
  instagramHandle: '@dulceygourmet',
  instagramUrl: 'https://www.instagram.com/dulceygourmet/',
  schedule: 'Lunes a Sábado · 09:30 a 19:30 hrs',
  leadTimeNote: 'Emprendimiento familiar de repostería artesanal',
  locationNote: 'Hecho en familia con dedicación',
} as const;

export const CATEGORIES: Category[] = [
  'Todas',
  'Individuales',
  'Cajas Surtidas',
];

const INDIVIDUAL_PACKAGING_CAPTION =
  'Entrega individual en bolsa cristal termosellada con cinta satinada ciruela y etiqueta Dulce & Gourmet.';

export const PRODUCTS: Product[] = [
  {
    id: 'casita-dulce-gourmet-bakery',
    name: 'Casita Dulce & Gourmet Bakery',
    category: 'Individuales',
    presentation: '1 unidad · 11 cm',
    price: 3500,
    shortDescription:
      'Nuestra fachada insignia en rosa pastel y blanco nieve con toldo a rayas, corona navideña y letrero Bakery.',
    fullDescription:
      'Pieza protagonista de la colección de Navidad. Reúne detalles en relieve de glaseado real: techo nevado con guirnalda verde, toldo rojo y blanco, puerta rosada con corona y el letrero Dulce y Gourmet Bakery.',
    flavorNotes: 'Masa de mantequilla artesanal con extracto natural de vainilla.',
    shelfLife: '15 días en empaque sellado a temperatura ambiente.',
    packaging: 'Bolsa cristal individual con cinta satinada y tarjeta de marca.',
    image: '/src/assets/images/cookie_casita_bakery_real_1797715161472.jpg',
    packagingImage: '/src/assets/images/empaque_casita_bakery_1797715592970.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
    featured: true,
    editionNote: 'Edición firma',
  },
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
    packaging: 'Bolsa cristal individual con cinta satinada y tarjeta Dulce & Gourmet.',
    image: '/src/assets/images/cookie_muneco_jengibre_real_1797475922321.jpg',
    packagingImage: '/src/assets/images/empaque_bolsa_individual_real_1797715166125.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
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
    packaging: 'Bolsa cristal individual con cinta satinada y etiqueta de marca.',
    image: '/src/assets/images/cookie_reno_rodolfo_real_1797475921739.jpg',
    packagingImage: '/src/assets/images/empaque_reno_rodolfo_1797715592223.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
  },
  {
    id: 'pino-navideno-lazo',
    name: 'Pino Navideño con Lazo',
    category: 'Individuales',
    presentation: '1 unidad · 10 cm',
    price: 2600,
    shortDescription:
      'Pino texturizado en verde bosque con hojas en relieve, tronco rústico y delicado lazo rojo navideño.',
    fullDescription:
      'Elaborado con técnica de manga fina para dar volumen a cada rama verde, coronado con un fino lazo rojo caído y diminutas perlas festivas.',
    flavorNotes: 'Masa de mantequilla dorada con notas suaves de vainilla.',
    shelfLife: '15 días en empaque individual sellado.',
    packaging: 'Bolsa cristal individual con cinta satinada y etiqueta Dulce & Gourmet.',
    image: '/src/assets/images/cookie_pino_lazo_real_1797715161837.jpg',
    packagingImage: '/src/assets/images/empaque_pino_lazo_1797715594129.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
  },
  {
    id: 'chaleco-navideno-tejido',
    name: 'Chaleco Navideño Tejido',
    category: 'Individuales',
    presentation: '1 unidad · 9 cm',
    price: 2800,
    shortDescription:
      'Suéter en rojo carmesí con mangas a rayas verde oliva, puños tejidos en blanco y arbolito central.',
    fullDescription:
      'Inspirado en los clásicos suéteres tejidos de invierno, combina relieve acanalado en cuello y puños con un arbolito delineado a mano y chispas festivas.',
    flavorNotes: 'Masa de mantequilla artesanal y glaseado real sabor vainilla.',
    shelfLife: '15 días en empaque sellado a temperatura ambiente.',
    packaging: 'Bolsa cristal individual con cinta satinada y tarjeta de marca.',
    image: '/src/assets/images/cookie_chaleco_navideno_real_1797715162487.jpg',
    packagingImage: '/src/assets/images/empaque_chaleco_navideno_1797715595522.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
  },
  {
    id: 'duo-santa-bota',
    name: 'Dúo Santa & Bota Navideña',
    category: 'Individuales',
    presentation: 'Set de 2 unidades',
    price: 4900,
    shortDescription:
      'Rostro de Viejito Pascuero con barba en relieve junto a bota navideña roja con puño nevado y parche cosido.',
    fullDescription:
      'Par clásico ideal para regalar: incluye a Santa con gorro texturizado y la bota en rojo mate con detalle verde oliva pespunteado a mano.',
    flavorNotes: 'Mantequilla artesanal y vainilla natural.',
    shelfLife: '15 días en empaque individual sellado.',
    packaging: 'Cada galleta se entrega sellada individualmente en bolsa cristal con lazo.',
    image: '/src/assets/images/cookie_santa_bota_real_1797715163509.jpg',
    packagingImage: '/src/assets/images/empaque_santa_bota_1797715594964.jpg',
    packagingCaption:
      'Cada galleta del dúo viene sellada en su propia bolsa cristal con cinta satinada ciruela y etiqueta Dulce & Gourmet.',
    editionNote: 'Set x2',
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
    packaging: 'Bolsa cristal individual con cinta satinada y tarjeta Dulce & Gourmet.',
    image: '/src/assets/images/cookie_campana_botanica_real_1797475923908.jpg',
    packagingImage: '/src/assets/images/empaque_campana_botanica_1797715594950.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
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
    packaging: 'Bolsa cristal individual con cinta satinada y etiqueta de marca.',
    image: '/src/assets/images/cookie_campana_bastones_real_1797475925098.jpg',
    packagingImage: '/src/assets/images/empaque_campana_bastones_1797715817048.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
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
    packaging: 'Bolsa cristal individual con cinta satinada y tarjeta de marca.',
    image: '/src/assets/images/cookie_esfera_tartan_real_1797475927215.jpg',
    packagingImage: '/src/assets/images/empaque_esfera_tartan_1797715817314.jpg',
    packagingCaption: INDIVIDUAL_PACKAGING_CAPTION,
  },
  {
    id: 'coleccion-surtida-dulce-gourmet',
    name: 'Caja Surtida Dulce & Gourmet',
    category: 'Cajas Surtidas',
    presentation: 'Caja 6 unidades surtidas',
    price: 15900,
    shortDescription:
      'Selección variada lista para regalar con 6 diseños emblemáticos sellados individualmente en caja marfil con lazo.',
    fullDescription:
      'Nuestra caja de presentación reúne 6 diseños navideños pintados a mano (incluyendo nuestra fachada Bakery, casita de invierno, pino, muñeco de jengibre, Santa y bota) envueltos uno a uno en bolsa cristal dentro de caja marfil con papel seda, cinta satinada y tarjeta.',
    flavorNotes: 'Surtido de masa de mantequilla vainilla y masa especiada suave.',
    shelfLife: '15 días en caja de presentación con empaque individual.',
    packaging: 'Caja rígida marfil, papel seda blanco, cinta satinada ciruela y tarjeta navideña.',
    image: '/src/assets/images/cookie_coleccion_dulce_gourmet_1797475919939.jpg',
    packagingImage: '/src/assets/images/empaque_caja_regalo_real_1797715167734.jpg',
    packagingCaption:
      'Caja rígida marfil con papel seda, 6 galletas selladas individualmente, lazo satinado ciruela y tarjeta navideña.',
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
