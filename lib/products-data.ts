import { Package, Tag, Layers, ShoppingBag, Recycle, Shield, Droplets, Sparkles, QrCode, Lock, Box, Gift, Factory, UtensilsCrossed } from "lucide-react"

export interface Subcategory {
  id: string
  name: string
  description: string
}

export interface Category {
  id: string
  name: string
  description: string
  icon: any
  subcategories: Subcategory[]
}

export interface Product {
  id: number
  slug: string
  name: string
  category: string
  subcategory: string
  description: string
  longDescription: string
  icon: any
  iconName: string
  sizes: string[]
  material: string
  features: string[]
  applications: string[]
  videoUrl?: string
  specifications: {
    label: string
    value: string
  }[]
}

export type SerializableProduct = Omit<Product, 'icon'>

export const categories: Category[] = [
  {
    id: "bolsas",
    name: "Bolsas",
    description: "Soluciones de bolsas para todo tipo de industria",
    icon: Package,
    subcategories: [
      { id: "plasticas", name: "Bolsas Plásticas", description: "Bolsas de polietileno estándar y reforzado" },
      { id: "biodegradables", name: "Bolsas Biodegradables", description: "Opciones ecológicas para tu negocio" },
      { id: "con-asa", name: "Bolsas con Asa", description: "Ideales para comercios y retail" },
      { id: "industriales", name: "Bolsas Industriales", description: "Para uso pesado e industrial" },
    ]
  },
  {
    id: "rotulos",
    name: "Rótulos",
    description: "Rótulos de alta calidad para identificación de productos",
    icon: Tag,
    subcategories: [
      { id: "adhesivos", name: "Rótulos Adhesivos", description: "Etiquetas adhesivas de alta adherencia" },
      { id: "transparentes", name: "Rótulos Transparentes", description: "Acabado elegante y profesional" },
      { id: "resistentes", name: "Rótulos Resistentes", description: "Impermeables y resistentes" },
      { id: "personalizados", name: "Rótulos Personalizados", description: "Diseño a medida para tu marca" },
    ]
  },
  {
    id: "etiquetas",
    name: "Etiquetas",
    description: "Etiquetas especializadas para cada necesidad",
    icon: Layers,
    subcategories: [
      { id: "codigo-barras", name: "Código de Barras", description: "Etiquetas para inventario y ventas" },
      { id: "seguridad", name: "Etiquetas de Seguridad", description: "Protección anti-manipulación" },
      { id: "holograficas", name: "Etiquetas Holográficas", description: "Autenticación de productos" },
      { id: "termicas", name: "Etiquetas Térmicas", description: "Para impresoras térmicas" },
    ]
  },
  {
    id: "empaques",
    name: "Empaques",
    description: "Soluciones de empaque personalizadas",
    icon: ShoppingBag,
    subcategories: [
      { id: "regalo", name: "Empaques de Regalo", description: "Cajas y bolsas para obsequios" },
      { id: "industrial", name: "Empaques Industriales", description: "Protección para productos industriales" },
      { id: "alimenticio", name: "Empaques Alimenticios", description: "Certificados para contacto con alimentos" },
      { id: "ecommerce", name: "Empaques E-commerce", description: "Optimizados para envíos" },
    ]
  },
]

export const products: Product[] = [
  // BOLSAS - Plásticas
  {
    id: 1,
    slug: "bolsa-plastica-estandar",
    name: "Bolsa Plástica Estándar",
    category: "bolsas",
    subcategory: "plasticas",
    description: "Bolsas plásticas de alta resistencia para uso comercial.",
    longDescription: "Nuestras bolsas plásticas estándar están fabricadas con polietileno de alta densidad (HDPE), ofreciendo una excelente relación calidad-precio. Son ideales para comercios, supermercados y uso general. Su resistencia y durabilidad las hacen perfectas para cargas medianas y pesadas.",
    icon: Package,
    iconName: "Package",
    sizes: ["Pequeña (20x30cm)", "Mediana (30x40cm)", "Grande (40x50cm)", "Extra Grande (50x60cm)"],
    material: "Polietileno de alta densidad (HDPE)",
    features: ["Alta resistencia", "Económicas", "Reciclables", "Varios colores disponibles"],
    applications: ["Comercios", "Supermercados", "Tiendas", "Uso general"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Espesor", value: "40-80 micrones" },
      { label: "Capacidad", value: "5-25 kg" },
      { label: "Colores", value: "Transparente, Blanco, Negro, Colores personalizados" },
      { label: "Mínimo de pedido", value: "1000 unidades" },
    ]
  },
  {
    id: 2,
    slug: "bolsa-biodegradable-eco",
    name: "Bolsa Biodegradable Eco",
    category: "bolsas",
    subcategory: "biodegradables",
    description: "Bolsas ecológicas 100% biodegradables.",
    longDescription: "Comprometidos con el medio ambiente, ofrecemos bolsas biodegradables fabricadas con materiales de origen vegetal. Estas bolsas se descomponen naturalmente en un período de 6 a 24 meses, reduciendo significativamente el impacto ambiental. Ideales para empresas que buscan una imagen eco-friendly.",
    icon: Recycle,
    iconName: "Recycle",
    sizes: ["Mediana (30x40cm)", "Grande (40x50cm)"],
    material: "Almidón de maíz y PLA",
    features: ["100% Biodegradable", "Compostable", "Certificación ambiental", "Sin plásticos derivados del petróleo"],
    applications: ["Supermercados orgánicos", "Tiendas eco-friendly", "Eventos sustentables", "Empresas con RSE"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Tiempo de degradación", value: "6-24 meses" },
      { label: "Certificaciones", value: "OK Compost, EN 13432" },
      { label: "Temperatura máxima", value: "40°C" },
      { label: "Mínimo de pedido", value: "500 unidades" },
    ]
  },
  {
    id: 3,
    slug: "bolsa-asa-reforzada",
    name: "Bolsa con Asa Reforzada",
    category: "bolsas",
    subcategory: "con-asa",
    description: "Bolsas con asa troquelada o soldada para mayor comodidad.",
    longDescription: "Las bolsas con asa reforzada son la solución perfecta para comercios que buscan ofrecer comodidad a sus clientes. Disponibles con asa troquelada (riñón) o asa soldada, estas bolsas soportan cargas pesadas y son ideales para supermercados, tiendas de ropa y comercios en general.",
    icon: ShoppingBag,
    iconName: "ShoppingBag",
    sizes: ["Mediana (35x45cm)", "Grande (45x55cm)", "Extra Grande (55x65cm)"],
    material: "Polietileno reforzado",
    features: ["Asa reforzada", "Mayor capacidad de carga", "Personalizable", "Disponible en varios colores"],
    applications: ["Supermercados", "Tiendas de ropa", "Comercios", "Ferias y eventos"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Tipo de asa", value: "Troquelada o Soldada" },
      { label: "Capacidad", value: "Hasta 15 kg" },
      { label: "Espesor", value: "50-100 micrones" },
      { label: "Mínimo de pedido", value: "500 unidades" },
    ]
  },
  {
    id: 4,
    slug: "bolsa-industrial-pesada",
    name: "Bolsa Industrial de Alta Resistencia",
    category: "bolsas",
    subcategory: "industriales",
    description: "Bolsas para uso industrial y cargas pesadas.",
    longDescription: "Diseñadas para las demandas más exigentes de la industria, nuestras bolsas industriales ofrecen máxima resistencia y durabilidad. Fabricadas con polietileno de baja densidad (LDPE) de alto espesor, son ideales para el almacenamiento y transporte de materiales pesados, productos químicos y aplicaciones industriales.",
    icon: Factory,
    iconName: "Factory",
    sizes: ["60x80cm", "80x100cm", "100x120cm", "Personalizado"],
    material: "Polietileno de baja densidad (LDPE)",
    features: ["Ultra resistente", "Sellado reforzado", "Resistente a químicos", "Disponible en negro y transparente"],
    applications: ["Industrias", "Construcción", "Agricultura", "Logística"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Espesor", value: "100-200 micrones" },
      { label: "Capacidad", value: "Hasta 50 kg" },
      { label: "Resistencia a temperatura", value: "-20°C a 60°C" },
      { label: "Mínimo de pedido", value: "200 unidades" },
    ]
  },
  // RÓTULOS
  {
    id: 5,
    slug: "rotulo-adhesivo-full-color",
    name: "Rótulo Adhesivo Full Color",
    category: "rotulos",
    subcategory: "adhesivos",
    description: "Rótulos con impresión a todo color de alta definición.",
    longDescription: "Nuestros rótulos adhesivos full color utilizan tecnología de impresión digital de última generación para garantizar colores vibrantes y detalles nítidos. El adhesivo permanente de alta calidad asegura que tus etiquetas permanezcan en su lugar en cualquier superficie. Perfectos para branding y etiquetado de productos.",
    icon: Sparkles,
    iconName: "Sparkles",
    sizes: ["3x3cm", "5x3cm", "10x5cm", "15x10cm", "Personalizado"],
    material: "Vinilo adhesivo premium",
    features: ["Impresión full color", "Adhesivo permanente", "Resistente a UV", "Acabado mate o brillante"],
    applications: ["Productos de consumo", "Cosméticos", "Alimentos", "Bebidas"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Resolución", value: "1440 dpi" },
      { label: "Adhesivo", value: "Acrílico permanente" },
      { label: "Durabilidad exterior", value: "Hasta 3 años" },
      { label: "Mínimo de pedido", value: "100 unidades" },
    ]
  },
  {
    id: 6,
    slug: "rotulo-transparente-premium",
    name: "Rótulo Transparente Premium",
    category: "rotulos",
    subcategory: "transparentes",
    description: "Rótulos transparentes para un acabado elegante.",
    longDescription: "Los rótulos transparentes ofrecen un look premium que hace que tu diseño parezca impreso directamente sobre el producto. Ideales para envases de vidrio, plástico transparente o cualquier superficie donde se busque un acabado elegante y profesional. La transparencia permite que el producto sea visible mientras muestra tu marca.",
    icon: Droplets,
    iconName: "Droplets",
    sizes: ["5x5cm", "8x8cm", "10x10cm", "Personalizado"],
    material: "PVC o BOPP transparente",
    features: ["Efecto sin etiqueta", "Alta transparencia", "Resistente al agua", "Adhesivo removible o permanente"],
    applications: ["Cosméticos", "Bebidas premium", "Productos gourmet", "Perfumería"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Transparencia", value: ">95%" },
      { label: "Material", value: "PVC o BOPP cristal" },
      { label: "Resistencia al agua", value: "Sí" },
      { label: "Mínimo de pedido", value: "200 unidades" },
    ]
  },
  {
    id: 7,
    slug: "rotulo-resistente-agua",
    name: "Rótulo Resistente al Agua",
    category: "rotulos",
    subcategory: "resistentes",
    description: "Rótulos impermeables para productos expuestos a humedad.",
    longDescription: "Diseñados para condiciones extremas, nuestros rótulos resistentes al agua mantienen su integridad y apariencia incluso en ambientes húmedos o sumergidos. El material polipropileno con laminado protector garantiza que la impresión no se deteriore, haciéndolos perfectos para productos refrigerados, de limpieza o para exterior.",
    icon: Shield,
    iconName: "Shield",
    sizes: ["Varios tamaños disponibles", "Personalizado"],
    material: "Polipropileno laminado",
    features: ["100% Impermeable", "Resistente a aceites", "Laminado protector", "No se despega en frío"],
    applications: ["Productos refrigerados", "Limpieza", "Cosméticos", "Bebidas"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Resistencia", value: "Agua, aceite, químicos suaves" },
      { label: "Temperatura", value: "-40°C a 80°C" },
      { label: "Laminado", value: "Mate o brillante" },
      { label: "Mínimo de pedido", value: "300 unidades" },
    ]
  },
  // ETIQUETAS
  {
    id: 8,
    slug: "etiqueta-codigo-barras",
    name: "Etiqueta Código de Barras",
    category: "etiquetas",
    subcategory: "codigo-barras",
    description: "Etiquetas para código de barras con adhesivo permanente.",
    longDescription: "Etiquetas diseñadas específicamente para la impresión de códigos de barras, QR y datos variables. Compatibles con todas las impresoras térmicas y de transferencia térmica del mercado. El papel térmico de alta calidad garantiza una impresión nítida y duradera para una lectura óptima en puntos de venta.",
    icon: QrCode,
    iconName: "QrCode",
    sizes: ["30x20mm", "40x30mm", "50x25mm", "100x50mm", "Personalizado"],
    material: "Papel térmico o transferencia térmica",
    features: ["Alta definición de impresión", "Lectura óptima", "Adhesivo permanente", "Compatible con todas las impresoras"],
    applications: ["Retail", "Logística", "Inventarios", "Puntos de venta"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Tipo", value: "Térmico directo o Transferencia" },
      { label: "Core", value: "25mm, 40mm, 76mm" },
      { label: "Formato", value: "Rollos o Fanfold" },
      { label: "Mínimo de pedido", value: "1 rollo (1000 etiquetas)" },
    ]
  },
  {
    id: 9,
    slug: "etiqueta-seguridad-void",
    name: "Etiqueta de Seguridad VOID",
    category: "etiquetas",
    subcategory: "seguridad",
    description: "Etiquetas que dejan evidencia de manipulación.",
    longDescription: "Las etiquetas de seguridad VOID son la solución perfecta para prevenir manipulaciones y garantizar la integridad de tus productos. Al intentar removerlas, dejan un mensaje visible (generalmente 'VOID' o 'ABIERTO') tanto en la superficie como en la etiqueta, proporcionando evidencia inmediata de cualquier intento de apertura no autorizada.",
    icon: Lock,
    iconName: "Lock",
    sizes: ["20x10mm", "30x15mm", "50x25mm", "Personalizado"],
    material: "Material de seguridad VOID",
    features: ["Evidencia de manipulación", "Mensaje VOID visible", "Adhesivo destructible", "Personalizable con logo"],
    applications: ["Electrónicos", "Farmacéuticos", "Documentos", "Garantías"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Tipo de evidencia", value: "VOID, OPENED, Personalizado" },
      { label: "Color base", value: "Plata, Rojo, Azul" },
      { label: "Numeración", value: "Consecutiva disponible" },
      { label: "Mínimo de pedido", value: "500 unidades" },
    ]
  },
  {
    id: 10,
    slug: "etiqueta-holografica",
    name: "Etiqueta Holográfica Premium",
    category: "etiquetas",
    subcategory: "holograficas",
    description: "Etiquetas con efecto holográfico para autenticación.",
    longDescription: "Nuestras etiquetas holográficas proporcionan el más alto nivel de seguridad y autenticación para tus productos. El efecto holográfico 3D es prácticamente imposible de replicar, protegiendo tu marca contra falsificaciones. Disponibles con diseños estándar o personalizados con tu logo e imagen corporativa.",
    icon: Sparkles,
    iconName: "Sparkles",
    sizes: ["10x10mm", "15x15mm", "20x20mm", "Personalizado"],
    material: "Film holográfico de seguridad",
    features: ["Efecto 3D", "Anti-falsificación", "Numeración serial", "Diseño personalizado disponible"],
    applications: ["Productos premium", "Certificados", "Licencias", "Productos de marca"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Tipo", value: "2D/3D, Dot Matrix, True Color" },
      { label: "Efectos", value: "Flip-flop, Kinetic, Morphing" },
      { label: "Seguridad", value: "Micro texto, Guilloche, Serial" },
      { label: "Mínimo de pedido", value: "1000 unidades" },
    ]
  },
  // EMPAQUES
  {
    id: 11,
    slug: "empaque-gift-box",
    name: "Empaque Gift Box Premium",
    category: "empaques",
    subcategory: "regalo",
    description: "Cajas de regalo personalizables con diseño elegante.",
    longDescription: "Nuestras Gift Boxes están diseñadas para crear una experiencia de unboxing memorable. Fabricadas con cartón de alta calidad y acabados premium, son perfectas para productos de lujo, regalos corporativos y ocasiones especiales. Disponibles con diferentes tipos de cierre magnético, ribbon o tapa.",
    icon: Gift,
    iconName: "Gift",
    sizes: ["Pequeña (15x15x10cm)", "Mediana (25x20x15cm)", "Grande (35x30x20cm)"],
    material: "Cartón rígido con acabado premium",
    features: ["Cierre magnético", "Interior personalizable", "Acabado soft-touch", "Stamping disponible"],
    applications: ["Regalos corporativos", "Joyería", "Cosméticos premium", "Tecnología"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Cartón", value: "2mm rígido" },
      { label: "Acabados", value: "Soft-touch, Brillante, Mate" },
      { label: "Extras", value: "Foil stamping, UV selectivo, Ribbon" },
      { label: "Mínimo de pedido", value: "100 unidades" },
    ]
  },
  {
    id: 12,
    slug: "empaque-industrial-proteccion",
    name: "Empaque Industrial de Protección",
    category: "empaques",
    subcategory: "industrial",
    description: "Soluciones de empaque para necesidades industriales.",
    longDescription: "Nuestros empaques industriales están diseñados para proteger productos durante el almacenamiento y transporte. Fabricados con materiales de alta resistencia, ofrecen protección contra impactos, humedad y condiciones adversas. Incluimos opciones con espuma interior, divisiones y refuerzos estructurales.",
    icon: Box,
    iconName: "Box",
    sizes: ["Personalizado según producto"],
    material: "Cartón corrugado + Espuma PE/EPE",
    features: ["Protección contra impactos", "Diseño a medida", "Apilable", "Reutilizable"],
    applications: ["Electrónicos", "Maquinaria", "Repuestos", "Exportación"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Cartón", value: "Doble o Triple corrugado" },
      { label: "Protección", value: "Espuma PE, EPE, Pulpa moldeada" },
      { label: "Test", value: "ECT, Mullen, Caída" },
      { label: "Mínimo de pedido", value: "50 unidades" },
    ]
  },
  {
    id: 13,
    slug: "empaque-alimenticio-certificado",
    name: "Empaque Alimenticio Certificado",
    category: "empaques",
    subcategory: "alimenticio",
    description: "Empaques seguros para alimentos con certificación sanitaria.",
    longDescription: "Empaques especialmente diseñados para el contacto directo con alimentos. Cumplen con todas las normativas sanitarias y de seguridad alimentaria. Disponibles en diversos formatos: cajas, bolsas, bandejas y contenedores. Materiales aprobados por FDA y certificaciones locales para garantizar la seguridad de tus productos alimenticios.",
    icon: UtensilsCrossed,
    iconName: "UtensilsCrossed",
    sizes: ["Según especificación del producto"],
    material: "Material food-grade certificado",
    features: ["Certificación FDA", "Barrera de humedad", "Sellado hermético", "Apto para congelados"],
    applications: ["Restaurantes", "Panaderías", "Industria alimenticia", "Delivery de comida"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Certificaciones", value: "FDA, SENACSA" },
      { label: "Material", value: "PP, PET, Cartón food-grade" },
      { label: "Temperatura", value: "-40°C a 120°C (según material)" },
      { label: "Mínimo de pedido", value: "200 unidades" },
    ]
  },
  {
    id: 14,
    slug: "empaque-ecommerce-envios",
    name: "Empaque E-commerce para Envíos",
    category: "empaques",
    subcategory: "ecommerce",
    description: "Optimizados para envíos y experiencia de unboxing.",
    longDescription: "Diseñados pensando en el e-commerce moderno, nuestros empaques combinan protección durante el envío con una experiencia de unboxing memorable. Incluyen opciones con cierre fácil, protección interior integrada y diseño personalizado con tu marca. Perfectos para tiendas online que quieren diferenciarse.",
    icon: Package,
    iconName: "Package",
    sizes: ["S (20x15x10cm)", "M (30x25x15cm)", "L (40x30x20cm)", "XL (50x40x25cm)"],
    material: "Cartón corrugado eco-friendly",
    features: ["Fácil armado", "Cierre sin cinta", "Interior protector", "100% Reciclable"],
    applications: ["Tiendas online", "Marketplaces", "Suscripciones", "Envíos directos"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    specifications: [
      { label: "Cartón", value: "Corrugado simple o doble" },
      { label: "Cierre", value: "Autocierre adhesivo" },
      { label: "Personalización", value: "1-4 colores" },
      { label: "Mínimo de pedido", value: "100 unidades" },
    ]
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.category === categoryId)
}

export function getProductsBySubcategory(categoryId: string, subcategoryId: string): Product[] {
  return products.filter(p => p.category === categoryId && p.subcategory === subcategoryId)
}

export function getCategoryById(categoryId: string): Category | undefined {
  return categories.find(c => c.id === categoryId)
}

export function serializeProduct(product: Product): SerializableProduct {
  const { icon, ...rest } = product
  return rest
}
