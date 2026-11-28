# AGENTS.md — Guía del Proyecto y Reglas para Agentes

Este archivo define el contexto arquitectónico, estructura, convenciones de código y comandos operativos del portafolio personal de **Jairo Esteban Herrera Rentería (`codejairo`)**. Cualquier agente que opere en este repositorio debe seguir estas directrices.

---

## 1. Visión General del Proyecto

- **Propósito:** Portafolio técnico profesional orientado a destacar experiencia en ingeniería de software, desarrollo full stack, arquitectura backend, diseño de interfaces y proyectos clave de alto impacto.
- **Autor:** Jairo Esteban Herrera Rentería ([GitHub: codejairo](https://github.com/codejairo) / [LinkedIn: codejairo](https://www.linkedin.com/in/codejairo/)).
- **Dominio / Producción:** `https://codejairo.me`
- **Idiomas:** Español (por defecto, en la raíz `/`) e inglés (bajo `/en/`). Ver sección 4.5.

---

## 2. Stack Tecnológico y Dependencias

| Tecnología | Versión / Tipo | Uso y Rol |
| :--- | :--- | :--- |
| **Astro** | `^5.8.0` | Meta-framework generador de sitios estáticos (SSG) y renderizado de componentes. |
| **Tailwind CSS** | `^4.1.7` (`@tailwindcss/vite`) | Framework de estilos utilitarios (versión 4 con Vite plugin nativo). |
| **Alpine.js** | `v3.x` (CDN en layout) | Reactividad ligera para modales e interactividad UI sin sobrecargar el bundle. |
| **GSAP** | `^3.15.1` | Motor de animación: ScrollTrigger, SplitText, CustomBounce/CustomEase, Draggable + Inertia y ScrambleText (todos los plugins son gratuitos). |
| **Sharp** | `^0.34.5` | Procesamiento y optimización automática de imágenes vía `astro:assets`. |
| **@astrojs/sitemap** | `^3.7.0` | Generación automática del mapa del sitio para SEO. |
| **Fuentes locales** | Satoshi + Archivo variable (Woff2) | Satoshi para texto; Archivo (ejes `wdth` 62–125 y `wght` 100–900) para el display cinético. Autohospedadas en `public/fonts/`. |
| **Gestor de Paquetes** | `pnpm` | Gestor rápido y consistente de dependencias (`pnpm-lock.yaml`). |

---

## 3. Estructura de Directorios

```text
Portfolio/
├── .astro/                  # Tipos y caché generada por Astro
├── public/                  # Assets estáticos servidos directamente
│   ├── _redirects           # Redirecciones 301 de Netlify (netlify.app → codejairo.me, URL antigua /projects/pleroma)
│   ├── robots.txt           # Directivas de rastreo y ubicación del sitemap
│   ├── favicon.ico
│   ├── favicon.svg
│   └── fonts/               # Fuentes Satoshi-Regular y Satoshi-Bold (.woff2)
├── src/
│   ├── assets/              # Imágenes y SVGs optimizados por Astro (Sharp)
│   │   ├── higinex/         # Capturas del proyecto Higinex B2B
│   │   ├── esp-contrata/    # Capturas del proyecto ESP Contrata
│   │   ├── profile.png      # Foto de perfil del hero
│   │   └── background.svg
│   ├── components/          # Componentes Astro reutilizables
│   │   ├── current-role.astro # Experiencia en curso (práctica profesional), solo texto por confidencialidad
│   │   ├── card.astro       # Tarjeta de proyecto con tilt 3D y enlace real estirado
│   │   ├── kinetic-heading.astro # Titular gigante cinético ([data-kinetic])
│   │   ├── magnetic-button.astro # CTA magnético con rebote CustomBounce ([data-magnetic])
│   │   ├── marquee.astro    # Cinta marquee ligada a la velocidad del scroll
│   │   ├── footer.astro     # Pie de página responsive con navegación y redes
│   │   ├── language-switcher.astro # Selector ES/EN que enlaza a la misma página en el otro idioma
│   │   ├── modal-button.astro # Botón flotante y modal de contacto (Alpine.js)
│   │   ├── navbar.astro     # Barra de navegación fija con backdrop blur
│   │   ├── theme-toggle.astro # Switch Dark/Light con animación View Transitions
│   │   └── projects/        # Componentes de los casos de estudio
│   │       ├── project-gallery.astro # Galería con tilt + lightbox Alpine (compartida)
│   │       ├── esp/         # Identidad "expediente oficial": case-study.astro + sello, folio, campos, notas al margen
│   │       ├── higinex/     # Identidad "etiqueta de producto": case-study.astro + rombos pictograma, código de barras
│   │       └── guardrail/   # Identidad "terminal": case-study.astro + prompt, bloques de salida, badges de severidad
│   ├── i18n/                # Internacionalización (es/en)
│   │   ├── ui.ts            # Idiomas, hreflang/og:locale y diccionario de textos cortos de UI
│   │   ├── utils.ts         # getLangFromUrl, useTranslations (t), localizePath, localizeExistingPath, getAlternates
│   │   ├── home.ts          # Contenido largo del Home por idioma
│   │   └── projects/        # Contenido de cada caso de estudio por idioma (esp-contrata, higinex, guardrail-api)
│   ├── layouts/
│   │   └── Layout.astro     # Plantilla HTML global, SEO, Schema.org, script anti-FOUC, motor GSAP
│   ├── pages/               # Rutas: envoltorios mínimos que renderizan el componente compartido
│   │   ├── index.astro      # Home (español) → sections/home.astro
│   │   ├── projects/        # esp-contrata, guardrail-api, higinex → components/projects/*/case-study.astro
│   │   └── en/              # Mismas rutas en inglés (index + projects/*)
│   ├── sections/            # Secciones principales del Home
│   │   ├── home.astro       # Home completo (Layout + secciones), compartido por / y /en/
│   │   ├── section1.astro   # Hero: Presentación, máquina de escribir, CTA
│   │   ├── section2.astro   # Proyectos destacados (ESP Contrata, Higinex, Guardrail API)
│   │   └── section3.astro   # Sobre mí (Tarjetas: Quién soy, Stack, Metas, etc.)
│   ├── styles/
│   │   └── global.css       # Configuración Tailwind v4, animaciones, scrollbar y tema
│   └── scripts/motion/      # Motor GSAP (index, eases, magnetic, tilt, kinetic, physics, reveal, scramble, marquee, stamp, wipe, terminal)
├── astro.config.mjs         # Configuración de Astro, Vite y plugins
├── package.json             # Scripts y dependencias del proyecto
├── pnpm-lock.yaml           # Bloqueo de dependencias pnpm
├── tsconfig.json            # Configuración estricta de TypeScript ("astro/tsconfigs/strict")
└── README.md                # Resumen técnico y perfil del autor
```

---

## 4. Detalles de Arquitectura e Implementación

### 4.1. Layout Base (`src/layouts/Layout.astro`)
- **Navegación SPA & Transiciones:** Astro `<ClientRouter />` para navegación fluida e instantánea entre rutas, con resincronización de tema y reactivación del árbol Alpine (`Alpine.initTree(document.body)`) en `astro:after-swap`.
- **Gestión de Tema (Dark/Light):** Script inline en el `<head>` para evitar FOUC (Flash of Unstyled Content), leyendo de `localStorage` con fallback a `'dark'`.
- **SEO & Metadatos Dinámicos:** Soporte configurable de OpenGraph y Twitter Cards por proyecto (`ogImage`, `ogType`, `canonical`), verificación de Google Search Console, Schema.org en formato `application/ld+json` (`@graph` con `Person` —nombre real + `alternateName` "codejairo"— y `WebSite`). La imagen social por defecto se genera desde `src/assets/profile.png` con `getImage`.
- **Fondo:** retícula técnica (`currentColor`) y capa de ruido procedimental SVG. Importa `global.css` una sola vez para todo el sitio.
- **Motor de animación (`src/scripts/motion/index.ts`):**
  - Se inicializa en `astro:page-load` y se desmonta en `astro:before-swap` (`gsap.matchMedia().revert()` + kill de ScrollTriggers) para no duplicar instancias en la navegación SPA.
  - Un único `gsap.matchMedia()` con condiciones `fine` (puntero preciso), `reduce` (`prefers-reduced-motion`) y `desktop`. Con `reduce` no se ejecuta ninguna animación y se marca `data-motion="off"`.
  - Magnetismo y tilt solo con puntero fino; físicas (Draggable) solo en escritorio.
  - Se pausa `gsap.globalTimeline` mientras exista `data-is-animating` (círculo del theme toggle).
  - API declarativa por atributos: `data-magnetic`, `data-magnetic-inner`, `data-tilt`, `data-depth`, `data-glare`, `data-kinetic`, `data-reveal`, `data-scramble`, `data-marquee`, `data-throw-board`, `data-throwable`, `data-throw-reset`, `data-stamp`, `data-wipe`/`data-wipe-bar`, `data-terminal-block`/`data-terminal-line`.

### 4.2. Estilos Globales y Tailwind CSS v4 (`src/styles/global.css`)
- Usa `@import "tailwindcss";` y `@custom-variant dark (&:where(.dark, .dark *));`.
- Tokens en `@theme`: `ink`, `concrete`, `bone`, `acid`, `signal`, `cobalt`, `font-display`, `shadow-brutal*`. Bordes de 3px, radio 0 y sombras duras desplazadas.
- Tipografías Satoshi y Archivo variable con `font-display: swap`. `.font-display` y `.kinetic-char` leen `--wdth`/`--wght` para que GSAP anime los ejes variables.
- Estilizado de scrollbars personalizadas para WebKit.
- Soporte para la API de transiciones de vista circular (`::view-transition-old(root)` y `::view-transition-new(root)`).
- Keyframe `blink` para el cursor.
- Control y anulación de animaciones mediante `:root[data-is-animating]`, `prefers-reduced-motion` y `:root[data-motion]`.

### 4.3. Casos de Estudio (`src/components/projects/*/case-study.astro`)
Cada caso de estudio tiene identidad visual propia (paleta local en un `<style>` de su `case-study.astro`, sin tocar `global.css`) y un efecto de firma en el motor GSAP. No unificarlos en una plantilla común. Las rutas en `src/pages/projects/` y `src/pages/en/projects/` solo renderizan ese componente; el texto vive en `src/i18n/projects/`.

- **Higinex (`higinex/`):** Identidad de etiqueta de producto industrial con barrido tipo limpiavidrios (`wipe.ts`). Caso de estudio sobre plataforma de e-commerce B2B de productos de aseo e higiene. Presenta stack, pilares comerciales, flujo de despacho y catálogo con precios negociados.
- **ESP Contrata (`esp/`):** Identidad de expediente oficial con folios y sello que cae con rebote (`stamp.ts`). Caso de estudio sobre sistema institucional de contratación pública colombiana (gestión de terceros, CDP presupuestal, expedientes contractuales, resguardo en AWS S3 y logs de auditoría multi-tenant).
- **Guardrail API (`guardrail/`):** Identidad de sesión de terminal con líneas que se imprimen al hacer scroll (`terminal.ts`). Caso de estudio sobre herramienta CLI y paquete npm para auditoría de seguridad en APIs modernas mediante análisis estático de contratos OpenAPI y probes dinámicos (DAST) con reportes SARIF 2.1.0 para CI/CD.

### 4.4. Componentes y UI
- **`theme-toggle.astro`:** Interruptor industrial que desencadena `document.startViewTransition()` calculando el radio del círculo con `Math.hypot` desde la posición del clic del cursor.
- **`modal-button.astro`:** Sello flotante magnético con modal de contacto en `Alpine.js` (`x-data`, `x-show`, `x-transition`, `role="dialog"`).
- **`card.astro`:** Tarjeta con tilt 3D (`data-tilt` + capas `data-depth`), enlace `<a>` real estirado compatible con ClientRouter y tags de tecnologías clicables por encima del enlace.

### 4.5. Internacionalización (es/en)
- **Routing nativo de Astro** (`i18n` en `astro.config.mjs`): español en la raíz (`prefixDefaultLocale: false`, URLs históricas intactas) e inglés bajo `/en/`. Mantener `locales` sincronizado con `src/i18n/ui.ts`.
- **Idioma de la página:** se deriva de la URL con `getLangFromUrl(Astro.url)`; los componentes no reciben el idioma por props.
- **Textos:** cortos y reutilizables en `src/i18n/ui.ts` (`t("clave")`); contenido largo en `src/i18n/home.ts` y `src/i18n/projects/*.ts`. El inglés está tipado contra el español: una clave faltante rompe el chequeo de tipos. Comandos, nombres de tecnologías e IDs (p. ej. reglas OWASP) no se traducen.
- **Enlaces internos:** usar `localizePath(path, lang)`; si la página destino podría no existir aún en ese idioma, `localizeExistingPath` cae a la versión en español en vez de a un 404.
- **SEO:** `Layout.astro` emite `lang`, `canonical`, hreflang recíproco (`es`, `en`, `x-default` → español) y `og:locale` solo para traducciones que existen (detectadas desde `src/pages`). URLs con barra final, igual que el canonical y el sitemap (`@astrojs/sitemap` con `i18n`).
- **Sin redirección automática** por idioma del navegador o IP: el usuario elige con el selector ES/EN.
- **Nueva página:** crear la ruta en `src/pages/` y su par en `src/pages/en/`, ambas renderizando el mismo componente.

---

## 5. Comandos de Desarrollo y Operación

Todos los comandos deben ejecutarse utilizando **`pnpm`**:

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo local
pnpm dev

# Construir para producción
pnpm build

# Previsualizar el build de producción
pnpm preview

# Validar / ejecutar CLI de Astro
pnpm astro
```

---

## 6. Reglas y Convenciones para el Desarrollo

Al realizar cambios en este proyecto, los agentes deben cumplir estrictamente:

1. **Gestor de paquetes:** Usar **`pnpm`** en todo momento (no usar `npm` ni `yarn` para evitar conflictos en `pnpm-lock.yaml`).
2. **Tailwind CSS v4:** No recurrir a archivos obsoletos de `tailwind.config.js`. Respetar la sintaxis de Tailwind v4 y las clases utilitarias definidas en `src/styles/global.css`.
3. **Optimización de Imágenes:** Usar siempre el componente `Image` de `astro:assets` con `src` importado estáticamente para permitir compresión y generación de formatos modernos (`webp`/`avif`) vía `sharp`.
4. **Bilingüe:** Todo texto visible o de accesibilidad (`alt`, `aria-label`, `sr-only`, `title`) nuevo o modificado debe existir en español e inglés dentro de `src/i18n/`, nunca escrito directamente en el marcado.
5. **Modo Oscuro:** Mantener soporte completo tanto para modo claro como oscuro en cada componente nuevo o modificado utilizando las variantes `dark:*`.
6. **Accesibilidad (a11y):**
   - Asegurar atributos `alt` descriptivos en imágenes.
   - Preservar `aria-label`, roles de accesibilidad y foco navegable en botones y modales.
   - Respetar `prefers-reduced-motion` al añadir nuevas animaciones o estilos interactivos.
7. **Integridad del Código:**
   - Mantener las rutas relativas o absolutas coherentes.
   - Respetar el tipado estricto definido en `tsconfig.json`.
   - No romper las transiciones de vista ni la inicialización de Alpine / GSAP (todo efecto nuevo debe devolver una función de limpieza y respetar `prefers-reduced-motion`).
