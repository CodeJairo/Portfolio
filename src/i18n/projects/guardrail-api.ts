/**
 * Contenido del caso de estudio Guardrail API (identidad "sesión de terminal").
 * El diseño vive en src/components/projects/guardrail/case-study.astro.
 * Los comandos, IDs y nombres de reglas OWASP son tokens reales y no se traducen.
 */
import type { Lang } from "../ui";

interface GuardrailContent {
  meta: { title: string; description: string };
  hero: {
    subtitle: string;
    badgesLabel: string;
    badges: [string, string, string];
    intro: string;
    repoCta: string;
    npmCta: string;
    installLabel: string;
  };
  metrics: {
    title: string;
    caption: string;
    headers: [string, string, string];
    /** Etiqueta y detalle de cada métrica, en el mismo orden que el componente. */
    rows: { label: string; detail: string }[];
    swipeHint: string;
  };
  preview: { title: string; alt: string };
  engine: {
    title: string;
    intro: string;
    pillars: { title: string; tech: string; desc: string }[];
    completed: (n: number) => string;
  };
  owasp: {
    title: string;
    sarif: string;
    rulesLabel: string;
    /** Descripción de cada regla, en el mismo orden que el componente. */
    checks: string[];
    automated: string;
    mapTitle: string;
    categories: string;
    mapCaption: (covered: number, total: number) => string;
    mapLabel: string;
    covered: string;
    uncovered: string;
    severityTitle: string;
    belowThreshold: string;
  };
  stack: {
    title: string;
    /** Categoría y función de cada tecnología, en el mismo orden que el componente. */
    rows: { category: string; detail: string }[];
  };
  closing: {
    navLabel: string;
    next: string;
    backCmd: string;
    backSr: string;
    endSr: string;
  };
}

const es: GuardrailContent = {
  meta: {
    title: "Guardrail API - CLI & Auditoría de Seguridad de APIs | CodeJairo",
    description:
      "Herramienta de línea de comandos y paquete npm para auditar seguridad en APIs mediante análisis estático de OpenAPI y probes dinámicos (DAST) con reporte SARIF.",
  },
  hero: {
    subtitle: "Auditoría de seguridad en APIs",
    badgesLabel: "Contexto del proyecto",
    badges: ["CLI, paquete npm y GitHub Action", "OpenAPI 2.0–3.1, SAST y DAST", "Listo para SARIF 2.1.0"],
    intro:
      "Herramienta de línea de comandos para desarrolladores backend y pipelines de CI/CD. Combina linting de contratos OpenAPI contra fallos OWASP API Security con probes dinámicos en vivo para prevenir fugas de seguridad antes del despliegue.",
    repoCta: "Ver repositorio en GitHub",
    npmCta: "Ver paquete en npm",
    installLabel: "Comando de instalación",
  },
  metrics: {
    title: "Resumen de la ejecución",
    caption: "Métricas de Guardrail API",
    headers: ["Métrica", "Valor", "Detalle"],
    rows: [
      { label: "Tiempo de arranque", detail: "Arranque instantáneo en runners de CI" },
      { label: "Estándar de seguridad", detail: "Integración con GitHub Code Scanning" },
      { label: "TypeScript & ESM", detail: "Tipado estricto sin dependencias pesadas" },
      { label: "Suite automatizada", detail: "Tests de reglas, reportes y probes HTTP" },
    ],
    swipeHint: "← desliza la tabla →",
  },
  preview: {
    title: "Vista previa de la CLI",
    alt: "Auditoría de seguridad con Guardrail API mostrando hallazgos y reporte SARIF",
  },
  engine: {
    title: "Motor híbrido: linting y probes activos",
    intro: "Inspección estática de contratos y validación activa sin sobrecargar la red ni corromper datos.",
    pillars: [
      {
        title: "Análisis estático OpenAPI",
        tech: "Swagger Parser",
        desc: "Inspecciona contratos OpenAPI 2.0 (Swagger), 3.0 y 3.1 en JSON o YAML, desreferenciando esquemas ($ref) para detectar endpoints sin autenticación, entradas sin validar, transporte inseguro o secretos en ejemplos, con cada hallazgo anclado a su línea del contrato.",
      },
      {
        title: "Probes dinámicos activos",
        tech: "fetch nativo · modo seguro por defecto",
        desc: "Emite peticiones dirigidas a la API en vivo (por defecto solo GET, HEAD y OPTIONS) para verificar el rechazo sin credenciales, BOLA con dos identidades, cabeceras de seguridad (HSTS, CSP), CORS permisivo, errores verbosos y métodos HTTP no documentados.",
      },
      {
        title: "Compuerta de calidad y SARIF",
        tech: "SARIF 2.1.0 + exit codes + baseline",
        desc: "Umbrales --fail-on que devuelven exit code 1 para bloquear el pipeline, baseline para que solo los hallazgos nuevos rompan el build, exit code 2 si el escaneo no es confiable y una GitHub Action oficial que sube el reporte SARIF a Code Scanning.",
      },
    ],
    completed: (n) => `${n} etapas completadas`,
  },
  owasp: {
    title: "Cobertura OWASP API Security Top 10",
    sarif: "Exportación SARIF 2.1.0 nativa",
    rulesLabel: "Reglas OWASP automatizadas",
    checks: [
      "DY-005: con dos identidades (--auth-b), verifica si el usuario B puede leer objetos del usuario A (BOLA/IDOR).",
      "ST-001, ST-003, ST-005 y DY-001: endpoints sin autenticación declarada, flujos OAuth2 débiles y rutas protegidas que responden 2xx sin credenciales.",
      "ST-006: detecta en el contrato parámetros que aceptan URLs (callback, webhook, redirect) expuestos a SSRF u open redirect.",
      "ST-004, ST-007, DY-002, DY-003, DY-004 y DY-007: HTTP sin TLS, secretos en ejemplos, cabeceras HSTS/CSP ausentes, CORS permisivo, errores 500 y trazas expuestas.",
    ],
    automated: "Automatizado",
    mapTitle: "Mapa de cobertura",
    categories: "categorías",
    mapCaption: (covered, total) =>
      `${covered} de ${total} categorías del OWASP API Security Top 10 con reglas automatizadas.`,
    mapLabel: "Categorías OWASP API Top 10",
    covered: ": cubierta",
    uncovered: ": sin regla",
    severityTitle: "Severidad",
    belowThreshold: "< umbral · se reporta sin bloquear",
  },
  stack: {
    title: "Stack de la CLI",
    rows: [
      { category: "Lenguaje", detail: "Tipado estricto en el motor de análisis" },
      { category: "Runtime", detail: "Módulos ECMAScript nativos de alto rendimiento" },
      { category: "CLI", detail: "Gestión de flags y argumentos de terminal" },
      { category: "Parser", detail: "Resolución y validación de contratos OpenAPI" },
      { category: "HTTP", detail: "Peticiones dinámicas no destructivas contra endpoints" },
      { category: "Testing", detail: "Suite de pruebas unitarias y de integración" },
      { category: "Estándar", detail: "Formato oficial para GitHub Security Tabs" },
      { category: "Terminal UI", detail: "Renderizado limpio y coloreado en consola" },
    ],
  },
  closing: {
    navLabel: "Navegación entre casos de estudio",
    next: "Siguiente caso de estudio",
    backCmd: "cd ~/proyectos",
    backSr: "(Volver a Proyectos)",
    endSr: "Fin de la sesión",
  },
};

const en: GuardrailContent = {
  meta: {
    title: "Guardrail API - API Security Auditing CLI | CodeJairo",
    description:
      "Command-line tool and npm package for auditing API security through static OpenAPI analysis and dynamic probes (DAST) with SARIF reporting.",
  },
  hero: {
    subtitle: "API security auditing",
    badgesLabel: "Project context",
    badges: ["CLI, npm package & GitHub Action", "OpenAPI 2.0–3.1, SAST & DAST", "SARIF 2.1.0 ready"],
    intro:
      "A command-line tool for backend developers and CI/CD pipelines. It combines OpenAPI contract linting against OWASP API Security flaws with live dynamic probes to prevent security leaks before deployment.",
    repoCta: "View repository on GitHub",
    npmCta: "View package on npm",
    installLabel: "Install command",
  },
  metrics: {
    title: "Run summary",
    caption: "Guardrail API metrics",
    headers: ["Metric", "Value", "Detail"],
    rows: [
      { label: "Startup time", detail: "Instant startup on CI runners" },
      { label: "Security standard", detail: "Integrates with GitHub Code Scanning" },
      { label: "TypeScript & ESM", detail: "Strict typing with no heavy dependencies" },
      { label: "Automated suite", detail: "Tests for rules, reports and HTTP probes" },
    ],
    swipeHint: "← swipe the table →",
  },
  preview: {
    title: "CLI preview",
    alt: "Security audit with Guardrail API showing findings and a SARIF report",
  },
  engine: {
    title: "Hybrid engine: linting and active probes",
    intro: "Static contract inspection and active validation without flooding the network or corrupting data.",
    pillars: [
      {
        title: "OpenAPI static analysis",
        tech: "Swagger Parser",
        desc: "Inspects OpenAPI 2.0 (Swagger), 3.0 and 3.1 contracts in JSON or YAML, dereferencing schemas ($ref) to detect unauthenticated endpoints, unvalidated input, insecure transport or secrets in examples, with every finding pinned to its line in the spec.",
      },
      {
        title: "Active dynamic probes",
        tech: "Native fetch · safe mode by default",
        desc: "Sends targeted requests to the live API (only GET, HEAD and OPTIONS by default) to verify rejection without credentials, BOLA with two identities, security headers (HSTS, CSP), permissive CORS, verbose errors and undocumented HTTP methods.",
      },
      {
        title: "Quality gate & SARIF",
        tech: "SARIF 2.1.0 + exit codes + baseline",
        desc: "--fail-on thresholds that return exit code 1 to block the pipeline, a baseline so only new findings break the build, exit code 2 when the scan cannot be trusted, and an official GitHub Action that uploads the SARIF report to Code Scanning.",
      },
    ],
    completed: (n) => `${n} stages completed`,
  },
  owasp: {
    title: "OWASP API Security Top 10 coverage",
    sarif: "Native SARIF 2.1.0 export",
    rulesLabel: "Automated OWASP rules",
    checks: [
      "DY-005: with two identities (--auth-b), checks whether user B can read user A's objects (BOLA/IDOR).",
      "ST-001, ST-003, ST-005 and DY-001: endpoints with no declared authentication, weak OAuth2 flows and secured routes that answer 2xx without credentials.",
      "ST-006: flags contract parameters that accept URLs (callback, webhook, redirect) and are exposed to SSRF or open redirects.",
      "ST-004, ST-007, DY-002, DY-003, DY-004 and DY-007: plain HTTP, secrets in examples, missing HSTS/CSP headers, permissive CORS, 500 errors and leaked stack traces.",
    ],
    automated: "Automated",
    mapTitle: "Coverage map",
    categories: "categories",
    mapCaption: (covered, total) => `${covered} of ${total} OWASP API Security Top 10 categories with automated rules.`,
    mapLabel: "OWASP API Top 10 categories",
    covered: ": covered",
    uncovered: ": no rule",
    severityTitle: "Severity",
    belowThreshold: "< threshold · reported without blocking",
  },
  stack: {
    title: "CLI stack",
    rows: [
      { category: "Language", detail: "Strict typing in the analysis engine" },
      { category: "Runtime", detail: "High-performance native ECMAScript modules" },
      { category: "CLI", detail: "Terminal flag and argument handling" },
      { category: "Parser", detail: "OpenAPI contract resolution and validation" },
      { category: "HTTP", detail: "Non-destructive dynamic requests against endpoints" },
      { category: "Testing", detail: "Unit and integration test suite" },
      { category: "Standard", detail: "Official format for GitHub Security tabs" },
      { category: "Terminal UI", detail: "Clean, colorized console output" },
    ],
  },
  closing: {
    navLabel: "Case study navigation",
    next: "Next case study",
    backCmd: "cd ~/projects",
    backSr: "(Back to Projects)",
    endSr: "End of session",
  },
};

const content: Record<Lang, GuardrailContent> = { es, en };

export function getGuardrailContent(lang: Lang): GuardrailContent {
  return content[lang];
}
