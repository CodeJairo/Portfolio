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

  "lang.switcherLabel": "Idioma",
  // `switchTo` se lee en el idioma DESTINO (va en el enlace hacia él);
  // `unavailable` se lee en el idioma ACTUAL de la página.
  "lang.switchTo": "Ver esta página en español",
  "lang.unavailable": "La versión en inglés aún no está disponible",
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

  "lang.switcherLabel": "Language",
  "lang.switchTo": "Read this page in English",
  "lang.unavailable": "The Spanish version is not available yet",
};

export const ui: Record<Lang, Record<UIKey, string>> = { es, en };

export type { UIKey };
