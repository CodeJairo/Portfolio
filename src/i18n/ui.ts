/**
 * Diccionario de textos de interfaz (cortos y reutilizables).
 * El contenido largo de secciones y casos de estudio NO va aquí.
 *
 * `es` es la fuente de verdad: `en` está tipado contra sus claves,
 * así que olvidar una traducción rompe el chequeo de tipos.
 */

export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

/** Etiquetas BCP 47 para hreflang y sitemap. */
export const hreflangs: Record<Lang, string> = {
  es: "es",
  en: "en",
};

/** Formato `og:locale` (idioma_TERRITORIO). */
export const ogLocales: Record<Lang, string> = {
  es: "es_CO",
  en: "en_US",
};

const es = {
  "meta.title": "Codejairo - Portfolio",
  "meta.description":
    "Portafolio profesional de Jairo Herrera, ingeniero de software full-stack especializado en interfaces web reactivas, arquitecturas backend escalables, sistemas distribuidos y seguridad.",
  "meta.keywords":
    "Jairo Herrera, codejairo, ingeniero de software, desarrollador full stack, Astro, Angular, React, FastAPI, NestJS, PostgreSQL, Medellín, Guardrail API, ESP Contrata, Higinex",
  "meta.jobTitle": "Ingeniero de Software Full-Stack",
  "meta.personDescription":
    "Portafolio de Jairo Herrera, ingeniero de software full-stack especializado en interfaces web reactivas, arquitecturas backend escalables, sistemas distribuidos y seguridad.",

  "nav.label": "Principal",
  "nav.experience": "Experiencia",
  "nav.projects": "Proyectos",
  "nav.about": "Sobre mí",
  "nav.cvNewTab": "(PDF, abre en una pestaña nueva)",
  "nav.solutions": "Soluciones",
  "nav.externalSite": "(sitio externo)",

  "lang.switcherLabel": "Idioma",
  // `switchTo` se lee en el idioma DESTINO (va en el enlace hacia él);
  // `unavailable` se lee en el idioma ACTUAL de la página.
  "lang.switchTo": "Ver esta página en español",
  "lang.unavailable": "La versión en inglés aún no está disponible",

  "theme.toggle": "Cambiar tema claro u oscuro",

  "cv.href": "/CV.pdf",
  "cta.downloadCv": "Descargar CV",
  "cta.caseStudy": "Ver caso de estudio",
  "card.techsPrefix": "Tecnologías de",

  "footer.question": "¿Tienes un sistema que construir o una API que asegurar?",
  "footer.heading": "Hablemos",
  "footer.tagline": "Ingeniería de software full-stack: interfaces reactivas y arquitecturas backend escalables.",
  "footer.navLabel": "Pie de página",
  "footer.home": "Inicio",
  "footer.downloadCv": "Descargar CV (PDF)",
  "footer.email": "Enviar correo",
  "footer.solutions": "Soluciones para pymes",

  "solutionsBanner.label": "Soluciones para negocios",
  "solutionsBanner.text": "¿Tienes un negocio? Tengo soluciones de software listas para pymes: menú QR, tienda en línea, agendamiento y más.",
  "solutionsBanner.cta": "Ver soluciones",

  "modal.open": "Abrir opciones de contacto",
  "modal.close": "Cerrar opciones de contacto",
  "modal.seal": "Contacto ✦ Escríbeme ✦",
  "modal.title": "Escríbeme por donde prefieras",
  "modal.email": "Correo electrónico",
  "modal.cv": "Descargar hoja de vida (PDF)",

  "gallery.close": "Cerrar (Esc)",
} as const;

type UIKey = keyof typeof es;

const en: Record<UIKey, string> = {
  "meta.title": "Codejairo - Portfolio",
  "meta.description":
    "Professional portfolio of Jairo Herrera, a full-stack software engineer focused on reactive web interfaces, scalable backend architectures, distributed systems and security.",
  "meta.keywords":
    "Jairo Herrera, codejairo, software engineer, full stack developer, Astro, Angular, React, FastAPI, NestJS, PostgreSQL, Medellín, Colombia, Guardrail API, ESP Contrata, Higinex",
  "meta.jobTitle": "Full-Stack Software Engineer",
  "meta.personDescription":
    "Portfolio of Jairo Herrera, a full-stack software engineer focused on reactive web interfaces, scalable backend architectures, distributed systems and security.",

  "nav.label": "Main",
  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.about": "About",
  "nav.cvNewTab": "(PDF, opens in a new tab)",
  "nav.solutions": "Solutions",
  "nav.externalSite": "(external site)",

  "lang.switcherLabel": "Language",
  "lang.switchTo": "Read this page in English",
  "lang.unavailable": "The Spanish version is not available yet",

  "theme.toggle": "Toggle light or dark theme",

  "cv.href": "/CV-en.pdf",
  "cta.downloadCv": "Download CV",
  "cta.caseStudy": "View case study",
  "card.techsPrefix": "Technologies used in",

  "footer.question": "Got a system to build or an API to secure?",
  "footer.heading": "Let's talk",
  "footer.tagline": "Full-stack software engineering: reactive interfaces and scalable backend architectures.",
  "footer.navLabel": "Footer",
  "footer.home": "Home",
  "footer.downloadCv": "Download CV (PDF)",
  "footer.email": "Send an email",
  "footer.solutions": "Solutions for small businesses",

  "solutionsBanner.label": "Solutions for businesses",
  "solutionsBanner.text": "Run a business? I have ready-made software for small businesses: QR menu, online store, appointment booking and more.",
  "solutionsBanner.cta": "See solutions",

  "modal.open": "Open contact options",
  "modal.close": "Close contact options",
  "modal.seal": "Contact ✦ Get in touch ✦",
  "modal.title": "Reach me however you prefer",
  "modal.email": "Email",
  "modal.cv": "Download CV (PDF)",

  "gallery.close": "Close (Esc)",
};

export const ui: Record<Lang, Record<UIKey, string>> = { es, en };

export type { UIKey };
