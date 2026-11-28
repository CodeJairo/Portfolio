/**
 * Contenido largo del Home por idioma. Las secciones solo pintan el diseño;
 * el texto vive aquí. `en` está tipado contra `HomeContent`, así que una
 * clave sin traducir rompe el chequeo de tipos.
 *
 * Los campos `body` de `about.traits` admiten <strong> (se renderizan con set:html).
 */
import type { Lang } from "./ui";

interface CardCopy {
  alt: string;
  description: string;
}

interface ShowcaseCopy {
  role: string;
  body: string;
  card: CardCopy;
  extraLabel?: string;
}

interface HomeContent {
  meta: { title: string; description: string };
  hero: {
    srSuffix: string;
    portraitAlt: string;
    tagline: string;
    roles: string[];
    rolesSrLabel: string;
    intro: string;
    linkedin: string;
    stackLabel: string;
  };
  showcase: {
    experience: { heading: string[]; intro: string };
    projects: { heading: string[]; intro: string };
    espContrata: ShowcaseCopy;
    higinex: ShowcaseCopy;
    guardrail: ShowcaseCopy;
  };
  currentRole: {
    badge: string;
    period: string;
    title: string;
    summary: string;
    areas: { title: string; body: string }[];
    stack: string[];
    stackLabel: string;
  };
  about: {
    heading: string[];
    intro: string;
    throwHint: string;
    throwReset: string;
    traits: { title: string; body: string }[];
  };
}

const es: HomeContent = {
  meta: {
    title: "CodeJairo | Ingeniero de Software Full-Stack & Backend",
    description:
      "Portafolio profesional de Jairo Herrera, ingeniero de software con experiencia freelance en desarrollo full stack, arquitectura backend, seguridad de APIs y sistemas de datos.",
  },
  hero: {
    srSuffix: ", ingeniero de software",
    portraitAlt: "Retrato de Jairo Herrera",
    tagline: "Ingeniero de software /",
    roles: ["Desarrollador full stack", "Desarrollador backend", "UI developer", "Cloud ready"],
    rolesSrLabel: "Roles",
    intro: "Construyo aplicaciones web completas como freelance: desde la interfaz hasta la API, los datos y el despliegue.",
    linkedin: "Contactar por LinkedIn",
    stackLabel: "Stack tecnológico",
  },
  showcase: {
    experience: {
      heading: ["Experiencia"],
      intro: "Mi práctica profesional en curso y los proyectos freelance que he desarrollado para clientes reales.",
    },
    projects: {
      heading: ["Proyectos"],
      intro: "Herramientas construidas para explorar arquitectura backend y seguridad de APIs.",
    },
    espContrata: {
      role: "Desarrollador full stack freelance",
      body: "Diseñé la arquitectura multi tenant y los controles de acceso de una plataforma de contratación pública. La solución mantiene aislada la información de cada empresa, registra operaciones críticas y centraliza expedientes, CDP y contratos.",
      card: {
        alt: "ESP Contrata, sistema de gestión de contratación pública",
        description: "Sistema multi tenant para gestionar terceros, presupuestos, contratos y auditoría en entidades de servicios públicos.",
      },
    },
    higinex: {
      role: "Desarrollador full stack freelance",
      body: "Lideré el desarrollo integral de un comercio electrónico B2B para automatizar inventario y ventas a clientes corporativos. Construí una API REST con diseño orientado al dominio, seguridad alineada con OWASP y despliegues reproducibles con Docker.",
      card: {
        alt: "Higinex, plataforma B2B de comercio electrónico de productos de aseo",
        description: "Plataforma de comercio electrónico B2B para catálogo, precios negociados, pedidos e inventario de productos de aseo.",
      },
    },
    guardrail: {
      role: "Open source, CLI y npm, DevSecOps",
      body: "Herramienta CLI para desarrolladores backend y pipelines de CI/CD. Combina análisis de contratos OpenAPI con pruebas activas no destructivas y exporta reportes SARIF 2.1.0.",
      card: {
        alt: "Guardrail API, CLI de auditoría de seguridad de APIs",
        description: "Herramienta CLI y paquete npm para auditar APIs mediante análisis OpenAPI, pruebas dinámicas y reportes SARIF para CI/CD.",
      },
      extraLabel: "Ver repositorio",
    },
  },
  currentRole: {
    badge: "En curso",
    period: "Práctica profesional de 6 meses, desde noviembre de 2026",
    title: "Practicante de ingeniería de software",
    summary:
      "Práctica profesional en el área de Tecnología y Comercio, centrada en analítica de datos para licitaciones y en ciberseguridad.",
    areas: [
      {
        title: "Analítica para licitaciones",
        body: "Lidero el diseño y desarrollo de herramientas de datos para procesos de licitación: una herramienta que automatiza el análisis y la extracción de requerimientos de los pliegos de condiciones, y tableros y pipelines de datos sobre el histórico de licitaciones para apoyar la toma de decisiones.",
      },
      {
        title: "Infraestructura y ciberseguridad",
        body: "Apoyo el análisis y la formulación técnica de proyectos de infraestructura y ciberseguridad para licitaciones y clientes corporativos, con soluciones de fabricantes como Fortinet, Kaspersky y ESET.",
      },
      {
        title: "Seguridad interna",
        body: "Participo en el fortalecimiento de la infraestructura tecnológica de la empresa: políticas y controles de ciberseguridad, control de acceso, auditoría y mitigación de riesgos.",
      },
    ],
    stack: ["Python", "APIs de modelos de IA", "Angular", "AWS S3", "Docker"],
    stackLabel: "Stack que uso en la práctica",
  },
  about: {
    heading: ["Sobre mí"],
    intro:
      "Ingeniería de software con visión integral: interfaces interactivas sobre arquitecturas backend escalables, seguras y de alto rendimiento.",
    throwHint: "Arrastra y lanza las tarjetas.",
    throwReset: "Ordenar tarjetas",
    traits: [
      {
        title: "Perfil full stack",
        body: "Combino diseño y reactividad en el cliente con arquitectura robusta en el servidor. Creo soluciones completas: desde la experiencia de usuario hasta los modelos de datos y el despliegue continuo.",
      },
      {
        title: "Frontend reactivo y UI",
        body: "Trabajo con <strong>Astro</strong>, <strong>Angular</strong> y <strong>React</strong>, con <strong>TypeScript</strong> y <strong>Tailwind CSS</strong>. Diseño interfaces modulares, accesibles y fluidas, con atención al detalle visual.",
      },
      {
        title: "Backend y bases de datos",
        body: "APIs REST y servicios escalables con <strong>Python (FastAPI, Polars)</strong> y <strong>Node.js (NestJS, Express)</strong>, persistencia en <strong>PostgreSQL</strong> y <strong>Prisma</strong>, y caché con <strong>Redis</strong>.",
      },
      {
        title: "Seguridad y gobernanza",
        body: "Autenticación <strong>JWT/RBAC</strong>, aislamiento de datos <strong>multi tenant</strong>, trazabilidad con logs de auditoría y sanitización de datos alineada con <strong>OWASP</strong>.",
      },
      {
        title: "Streaming y datos",
        body: "Pipelines de eventos distribuidos con <strong>Redpanda / Kafka</strong> y procesamiento analítico de alto rendimiento, para sistemas desacoplados, consistentes y reactivos.",
      },
      {
        title: "Calidad y DevOps",
        body: "Desarrollo guiado por pruebas (<strong>TDD</strong>), diseño guiado por el dominio (<strong>DDD</strong>), contenedores con <strong>Docker</strong> y despliegues automatizados con <strong>GitHub Actions</strong>.",
      },
    ],
  },
};

const en: HomeContent = {
  meta: {
    title: "CodeJairo | Full-Stack & Backend Software Engineer",
    description:
      "Professional portfolio of Jairo Herrera, a software engineer with freelance experience in full-stack development, backend architecture, API security and data systems.",
  },
  hero: {
    srSuffix: ", software engineer",
    portraitAlt: "Portrait of Jairo Herrera",
    tagline: "Software engineer /",
    roles: ["Full stack developer", "Backend developer", "UI developer", "Cloud ready"],
    rolesSrLabel: "Roles",
    intro: "I build complete web applications as a freelancer: from the interface to the API, the data and the deployment.",
    linkedin: "Connect on LinkedIn",
    stackLabel: "Tech stack",
  },
  showcase: {
    experience: {
      heading: ["Experience"],
      intro: "My ongoing professional internship and the freelance projects I have built for real clients.",
    },
    projects: {
      heading: ["Projects"],
      intro: "Tools built to explore backend architecture and API security.",
    },
    espContrata: {
      role: "Freelance full stack developer",
      body: "I designed the multi-tenant architecture and access controls of a public procurement platform. The solution keeps each organization's data isolated, logs critical operations and centralizes case files, budget availability certificates (CDP) and contracts.",
      card: {
        alt: "ESP Contrata, public procurement management system",
        description: "Multi-tenant system for managing vendors, budgets, contracts and audit trails at public utility companies.",
      },
    },
    higinex: {
      role: "Freelance full stack developer",
      body: "I led the end-to-end development of a B2B e-commerce platform that automates inventory and sales to corporate clients. I built a REST API with domain-driven design, OWASP-aligned security and reproducible deployments with Docker.",
      card: {
        alt: "Higinex, B2B e-commerce platform for cleaning supplies",
        description: "B2B e-commerce platform for the catalog, negotiated pricing, orders and inventory of cleaning supplies.",
      },
    },
    guardrail: {
      role: "Open source, CLI & npm, DevSecOps",
      body: "A CLI tool for backend developers and CI/CD pipelines. It combines OpenAPI contract analysis with active, non-destructive probes and exports SARIF 2.1.0 reports.",
      card: {
        alt: "Guardrail API, API security auditing CLI",
        description: "CLI tool and npm package that audits APIs through OpenAPI analysis, dynamic testing and SARIF reports for CI/CD.",
      },
      extraLabel: "View repository",
    },
  },
  currentRole: {
    badge: "In progress",
    period: "6-month professional internship, since November 2026",
    title: "Software engineering intern",
    summary:
      "Professional internship in the Technology and Commercial department, focused on data analytics for public tenders and on cybersecurity.",
    areas: [
      {
        title: "Tender analytics",
        body: "I lead the design and development of data tools for tender processes: a tool that automates the analysis and extraction of requirements from tender specifications, plus dashboards and data pipelines built on historical tender data to support decision-making.",
      },
      {
        title: "Infrastructure & cybersecurity",
        body: "I support the analysis and technical scoping of infrastructure and cybersecurity projects for tenders and corporate clients, using solutions from vendors such as Fortinet, Kaspersky and ESET.",
      },
      {
        title: "Internal security",
        body: "I help strengthen the company's technology infrastructure: cybersecurity policies and controls, access control, auditing and risk mitigation.",
      },
    ],
    stack: ["Python", "AI model APIs", "Angular", "AWS S3", "Docker"],
    stackLabel: "Stack I use in the internship",
  },
  about: {
    heading: ["About me"],
    intro:
      "Software engineering with an end-to-end view: interactive interfaces built on scalable, secure, high-performance backend architectures.",
    throwHint: "Drag and throw the cards.",
    throwReset: "Tidy up cards",
    traits: [
      {
        title: "Full stack profile",
        body: "I combine client-side design and reactivity with robust server-side architecture. I build complete solutions: from the user experience to the data models and continuous deployment.",
      },
      {
        title: "Reactive frontend & UI",
        body: "I work with <strong>Astro</strong>, <strong>Angular</strong> and <strong>React</strong>, using <strong>TypeScript</strong> and <strong>Tailwind CSS</strong>. I design modular, accessible and fluid interfaces with close attention to visual detail.",
      },
      {
        title: "Backend & databases",
        body: "REST APIs and scalable services with <strong>Python (FastAPI, Polars)</strong> and <strong>Node.js (NestJS, Express)</strong>, persistence with <strong>PostgreSQL</strong> and <strong>Prisma</strong>, and caching with <strong>Redis</strong>.",
      },
      {
        title: "Security & governance",
        body: "<strong>JWT/RBAC</strong> authentication, <strong>multi-tenant</strong> data isolation, traceability through audit logs and data sanitization aligned with <strong>OWASP</strong>.",
      },
      {
        title: "Streaming & data",
        body: "Distributed event pipelines with <strong>Redpanda / Kafka</strong> and high-performance analytical processing, for decoupled, consistent and reactive systems.",
      },
      {
        title: "Quality & DevOps",
        body: "Test-driven development (<strong>TDD</strong>), domain-driven design (<strong>DDD</strong>), <strong>Docker</strong> containers and automated deployments with <strong>GitHub Actions</strong>.",
      },
    ],
  },
};

const content: Record<Lang, HomeContent> = { es, en };

export function getHomeContent(lang: Lang): HomeContent {
  return content[lang];
}
