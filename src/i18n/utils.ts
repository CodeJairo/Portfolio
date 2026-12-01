import { defaultLang, languages, ui, type Lang, type UIKey } from "./ui";

const langs = Object.keys(languages) as Lang[];

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/** Quita la barra final (excepto en la raíz) para comparar rutas de forma estable. */
function normalize(path: string): string {
  const clean = path.replace(/\/{2,}/g, "/");
  return clean.length > 1 ? clean.replace(/\/+$/, "") : "/";
}

/** Idioma de una URL según su primer segmento (`/en/...` → `en`). */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return isLang(first) ? first : defaultLang;
}

/** Ruta sin prefijo de idioma: `/en/projects/higinex` → `/projects/higinex`. */
export function stripLang(path: string): string {
  const [, first, ...rest] = normalize(path).split("/");
  if (isLang(first) && first !== defaultLang) return normalize(`/${rest.join("/")}`);
  return normalize(path);
}

/**
 * Antepone el prefijo del idioma a una ruta interna. El idioma por defecto
 * vive en la raíz (`prefixDefaultLocale: false`). Respeta anclas: `/#proyectos`.
 * Devuelve siempre la forma con barra final: `/en/projects/higinex/`.
 */
export function localizePath(path: string, lang: Lang): string {
  const [pathname, hash] = path.split("#");
  const base = stripLang(pathname || "/");
  const localized = withTrailingSlash(lang === defaultLang ? base : `/${lang}${base}`);
  return hash !== undefined ? `${localized}#${hash}` : localized;
}

/**
 * El build genera `ruta/index.html`, así que la URL canónica termina en `/`
 * (igual que `rel="canonical"` y el sitemap). hreflang debe coincidir exacto.
 */
function withTrailingSlash(path: string): string {
  const clean = normalize(path);
  return clean === "/" ? clean : `${clean}/`;
}

/** Traductor de textos de interfaz con fallback al idioma por defecto. */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/*
 * Rutas que existen realmente en el build. Se derivan de `src/pages` para no
 * mantener una lista a mano: si una página no tiene traducción, no se anuncia
 * en hreflang ni se enlaza desde el selector de idioma.
 */
const pageFiles = Object.keys(import.meta.glob("/src/pages/**/*.{astro,md,mdx}"));

const existingRoutes = new Set(
  pageFiles
    .filter((file) => !/\[|\/_/.test(file))
    .map((file) =>
      normalize(
        file
          .replace(/^\/src\/pages/, "")
          .replace(/\.(astro|mdx?)$/, "")
          .replace(/\/index$/, "/"),
      ),
    ),
);

export function routeExists(path: string): boolean {
  return existingRoutes.has(normalize(path));
}

/**
 * Como `localizePath`, pero si la página aún no existe en `lang` enlaza a la
 * versión del idioma por defecto en vez de a un 404 (útil mientras se traduce).
 */
export function localizeExistingPath(path: string, lang: Lang): string {
  const localized = localizePath(path, lang);
  const [pathname] = localized.split("#");
  return routeExists(pathname || "/") ? localized : localizePath(path, defaultLang);
}

/** Versiones de la ruta actual que existen, en el orden de `languages`. */
export function getAlternates(url: URL): { lang: Lang; path: string }[] {
  const base = stripLang(url.pathname);
  return langs
    .map((lang) => ({ lang, path: localizePath(base, lang) }))
    .filter(({ path }) => routeExists(path));
}

/** Sitio de productos (otro proyecto) en el mismo idioma: soluciones.codejairo.me/ o /en/. */
export const SOLUTIONS_URL = "https://soluciones.codejairo.me";

export function solutionsUrl(lang: Lang): string {
  return `${SOLUTIONS_URL}${localizePath("/", lang)}`;
}
