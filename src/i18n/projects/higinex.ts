/**
 * Contenido del caso de estudio Higinex (identidad "etiqueta de producto").
 * El diseño vive en src/components/projects/higinex/case-study.astro.
 */
import type { Lang } from "../ui";

type ShotId =
  | "login"
  | "catalog"
  | "cart"
  | "checkout"
  | "order-confirmed"
  | "admin-dashboard"
  | "admin-orders"
  | "email"
  | "mobile";

interface HiginexContent {
  meta: { title: string; description: string };
  batch: string;
  label: {
    topBand: string;
    badgesLabel: string;
    badges: [string, string, string];
    subtitle: string;
    intro: string;
    liveCta: string;
    frontRepo: string;
    backRepo: string;
    modulesLabel: string;
    /** Catálogo, precios, despacho, inventario (mismo orden que los pictogramas). */
    modules: [string, string, string, string];
    contents: string;
  };
  directions: {
    eyebrow: string;
    title: string;
    intro: string;
    pillar: (n: number) => string;
    pillars: { title: string; desc: string }[];
  };
  usage: {
    eyebrow: string;
    title: string;
    stepSr: string;
    steps: { name: string; desc: string }[];
  };
  spec: {
    eyebrow: string;
    title: string;
    /** Categoría y función de cada tecnología, en el mismo orden que el componente. */
    rows: { category: string; detail: string }[];
    ingredients: string;
    warningsLabel: string;
    warnings: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    hint: string;
    shots: Record<ShotId, { title: string; description: string }>;
  };
  closing: {
    navLabel: string;
    next: string;
    tear: string;
    back: string;
  };
}

const es: HiginexContent = {
  meta: {
    title: "Higinex - E-commerce B2B de Aseo e Higiene | CodeJairo",
    description:
      "Plataforma de comercio electrónico B2B desarrollada y comercializada para distribución de productos de aseo. Angular, NestJS, PostgreSQL.",
  },
  batch: "Lote 2026",
  label: {
    topBand: "Uso institucional · Distribución B2B",
    badgesLabel: "Contexto del proyecto",
    badges: ["Proyecto freelance", "Distribución de aseo y desinfección", "Arquitectura B2B modular"],
    subtitle: "E-commerce B2B de productos de aseo",
    intro:
      "Plataforma comercial desarrollada y transferida exitosamente a una distribuidora de productos de aseo e higiene institucional. Digitalizó el ciclo completo de pedidos: tarifas personalizadas, inventario en tiempo real y despacho coordinado.",
    liveCta: "Ver plataforma en vivo",
    frontRepo: "Frontend repo",
    backRepo: "Backend repo",
    modulesLabel: "Módulos de la plataforma: catálogo, precios, despacho e inventario",
    modules: ["Catálogo", "Precios", "Despacho", "Inventario"],
    contents:
      "Contenido: catálogo con precios negociados, carrito, checkout, panel logístico y notificaciones por email.",
  },
  directions: {
    eyebrow: "Indicaciones",
    title: "De la gestión dispersa a la venta B2B automatizada",
    intro:
      "La distribuidora gestionaba sus ventas mediante canales informales de chat y hojas de cálculo desactualizadas, provocando errores en precios por volumen y pedidos sobre productos sin existencias en bodega. Higinex estructuró la operación bajo 3 pilares clave:",
    pillar: (n) => `Pilar ${n}`,
    pillars: [
      {
        title: "Tarifas negociadas por cliente",
        desc: "Cada comprador accede a su lista de precios pactada según volumen de compra, eliminando hojas de cálculo externas.",
      },
      {
        title: "Reserva de stock en tiempo real",
        desc: "Validación atómica de inventario al crear la orden para evitar despachos duplicados o quiebres de existencias.",
      },
      {
        title: "Panel operativo centralizado",
        desc: "El equipo de logística gestiona pedidos, aprueba despachos y notifica al cliente desde un único tablero.",
      },
    ],
  },
  usage: {
    eyebrow: "Modo de uso",
    title: "Flujo de pedido y despacho",
    stepSr: "Paso",
    steps: [
      { name: "Catálogo personalizado", desc: "Navegación con precios según perfil del cliente autorizado." },
      { name: "Carrito persistente", desc: "Resumen de compra y verificación inmediata de existencias." },
      { name: "Checkout y despacho", desc: "Selección de dirección de entrega y registro del pedido." },
      { name: "Confirmación automática", desc: "Envío de email transaccional al cliente y alerta logística." },
      { name: "Gestión de entrega", desc: "Actualización de estado en ruta y control de entrega final." },
    ],
  },
  spec: {
    eyebrow: "Ficha técnica",
    title: "Stack de producción",
    rows: [
      { category: "Frontend", detail: "Componentes reactivos e interfaz de usuario" },
      { category: "Frontend", detail: "Caché asíncrona y sincronización de catálogo" },
      { category: "Backend", detail: "Arquitectura modular y lógica de pedidos" },
      { category: "Backend", detail: "Acceso a base de datos con tipado estricto" },
      { category: "Database", detail: "Persistencia transaccional con integridad ACID" },
      { category: "UI", detail: "Sistema de diseño comercial limpio y responsive" },
      { category: "Email", detail: "Notificaciones transaccionales automáticas" },
      { category: "Deploy", detail: "Despliegue continuo de frontend y API" },
    ],
    ingredients: "Ingredientes:",
    warningsLabel: "Precauciones:",
    warnings: "manténgase lejos de las hojas de cálculo. Consérvese con integridad transaccional y despliegue continuo.",
  },
  gallery: {
    eyebrow: "Vista del producto",
    title: "Galería de la aplicación",
    hint: "Haz clic en cualquier captura para inspeccionar la interfaz en detalle.",
    shots: {
      login: { title: "Landing / acceso", description: "Portal corporativo con autenticación segura" },
      catalog: { title: "Catálogo de productos", description: "Búsqueda y filtros con precios asignados al cliente" },
      cart: { title: "Carrito de compras", description: "Resumen del pedido con cálculo automático de totales" },
      checkout: { title: "Checkout", description: "Confirmación de entrega y condiciones de pago" },
      "order-confirmed": { title: "Pedido confirmado", description: "Comprobante de compra con estado de preparación" },
      "admin-dashboard": { title: "Panel administrativo", description: "Métricas de ventas, pedidos y clientes activos" },
      "admin-orders": { title: "Gestión de pedidos", description: "Control y cambio de estados logísticos en tiempo real" },
      email: { title: "Email transaccional", description: "Notificación automática al comprador" },
      mobile: { title: "Vista móvil", description: "Diseño 100% responsivo para compras en terreno" },
    },
  },
  closing: {
    navLabel: "Navegación entre casos de estudio",
    next: "Siguiente caso de estudio",
    tear: "Desprenda aquí",
    back: "Volver a Experiencia",
  },
};

const en: HiginexContent = {
  meta: {
    title: "Higinex - B2B E-commerce for Cleaning & Hygiene Supplies | CodeJairo",
    description:
      "B2B e-commerce platform built and sold to a cleaning supplies distributor. Angular, NestJS, PostgreSQL.",
  },
  batch: "Batch 2026",
  label: {
    topBand: "Institutional use · B2B distribution",
    badgesLabel: "Project context",
    badges: ["Freelance project", "Cleaning & disinfection distribution", "Modular B2B architecture"],
    subtitle: "B2B e-commerce for cleaning supplies",
    intro:
      "A commercial platform built and successfully handed over to a distributor of institutional cleaning and hygiene supplies. It digitized the entire order cycle: custom pricing, real-time inventory and coordinated dispatch.",
    liveCta: "View live platform",
    frontRepo: "Frontend repo",
    backRepo: "Backend repo",
    modulesLabel: "Platform modules: catalog, pricing, dispatch and inventory",
    modules: ["Catalog", "Pricing", "Dispatch", "Inventory"],
    contents: "Contents: catalog with negotiated pricing, cart, checkout, logistics panel and email notifications.",
  },
  directions: {
    eyebrow: "Directions",
    title: "From scattered processes to automated B2B sales",
    intro:
      "The distributor handled sales through informal chat channels and outdated spreadsheets, which led to volume pricing errors and orders for products that were out of stock in the warehouse. Higinex structured the operation around 3 key pillars:",
    pillar: (n) => `Pillar ${n}`,
    pillars: [
      {
        title: "Negotiated pricing per client",
        desc: "Each buyer gets their agreed price list based on purchase volume, eliminating external spreadsheets.",
      },
      {
        title: "Real-time stock reservation",
        desc: "Atomic inventory validation when the order is created, preventing duplicate shipments and stockouts.",
      },
      {
        title: "Centralized operations panel",
        desc: "The logistics team manages orders, approves shipments and notifies the client from a single dashboard.",
      },
    ],
  },
  usage: {
    eyebrow: "How to use",
    title: "Order and dispatch flow",
    stepSr: "Step",
    steps: [
      { name: "Personalized catalog", desc: "Browsing with prices based on the authorized client's profile." },
      { name: "Persistent cart", desc: "Order summary and immediate stock verification." },
      { name: "Checkout & dispatch", desc: "Delivery address selection and order registration." },
      { name: "Automatic confirmation", desc: "Transactional email to the client and a logistics alert." },
      { name: "Delivery management", desc: "In-transit status updates and final delivery control." },
    ],
  },
  spec: {
    eyebrow: "Spec sheet",
    title: "Production stack",
    rows: [
      { category: "Frontend", detail: "Reactive components and user interface" },
      { category: "Frontend", detail: "Async caching and catalog synchronization" },
      { category: "Backend", detail: "Modular architecture and order logic" },
      { category: "Backend", detail: "Database access with strict typing" },
      { category: "Database", detail: "Transactional persistence with ACID integrity" },
      { category: "UI", detail: "Clean, responsive commercial design system" },
      { category: "Email", detail: "Automatic transactional notifications" },
      { category: "Deploy", detail: "Continuous deployment of frontend and API" },
    ],
    ingredients: "Ingredients:",
    warningsLabel: "Warnings:",
    warnings: "keep away from spreadsheets. Store with transactional integrity and continuous deployment.",
  },
  gallery: {
    eyebrow: "Product view",
    title: "Application gallery",
    hint: "Click any screenshot to inspect the interface in detail.",
    shots: {
      login: { title: "Landing / sign-in", description: "Corporate portal with secure authentication" },
      catalog: { title: "Product catalog", description: "Search and filters with client-specific pricing" },
      cart: { title: "Shopping cart", description: "Order summary with automatic totals" },
      checkout: { title: "Checkout", description: "Delivery confirmation and payment terms" },
      "order-confirmed": { title: "Order confirmed", description: "Purchase receipt with fulfillment status" },
      "admin-dashboard": { title: "Admin dashboard", description: "Sales, orders and active client metrics" },
      "admin-orders": { title: "Order management", description: "Real-time control of logistics statuses" },
      email: { title: "Transactional email", description: "Automatic notification to the buyer" },
      mobile: { title: "Mobile view", description: "Fully responsive design for on-site purchasing" },
    },
  },
  closing: {
    navLabel: "Case study navigation",
    next: "Next case study",
    tear: "Tear here",
    back: "Back to Experience",
  },
};

const content: Record<Lang, HiginexContent> = { es, en };

export function getHiginexContent(lang: Lang): HiginexContent {
  return content[lang];
}
