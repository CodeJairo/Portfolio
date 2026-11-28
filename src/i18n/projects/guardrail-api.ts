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
    badges: ["Open source CLI y paquete npm", "OpenAPI 3.0, DAST y SAST", "Listo para SARIF 2.1.0"],
    intro:
      "Herramienta de línea de comandos para desarrolladores backend y pipelines de CI/CD. Combina linting de contratos OpenAPI contra fallos OWASP API Security con probes dinámicos en vivo para prevenir fugas de seguridad antes del despliegue.",
    repoCta: "Ver repositorio en GitHub",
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
      { label: "Suite automatizada", detail: "Tests de esquemas y probes HTTP" },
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
        desc: "Inspecciona contratos OpenAPI 3.0 y Swagger (JSON/YAML) desreferenciando esquemas ($ref) para detectar endpoints sin autenticación o parámetros sin tipado.",
      },
      {
        title: "Probes dinámicos activos",
        tech: "Axios probes no destructivos",
        desc: "Emite peticiones HTTP dirigidas a la API en vivo para verificar respuestas 401/403 en rutas privadas, validar headers de seguridad (HSTS, CSP) y CORS permisivo (*).",
      },
      {
        title: "Compuerta de calidad y SARIF",
        tech: "SARIF 2.1.0 + Exit Codes",
        desc: "Permite definir umbrales de error (--fail-on high) retornando exit code 1 para bloquear pipelines de despliegue antes de exponer vulnerabilidades en producción.",
      },
    ],
    completed: (n) => `${n} etapas completadas`,
  },
  owasp: {
    title: "Cobertura OWASP API Security Top 10",
    sarif: "Exportación SARIF 2.1.0 nativa",
    rulesLabel: "Reglas OWASP automatizadas",
    checks: [
      "Auditoría de patrones en IDs de ruta y ausencia de esquemas de autorización.",
      "Probes activos verificando rechazo 401 sin credenciales en endpoints protegidos.",
      "Fuzzing de tipos esperando rechazo 400 Bad Request en lugar de caídas 500.",
      "Detección de cabeceras HSTS/CSP ausentes y Access-Control-Allow-Origin: * con credenciales.",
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
    badges: ["Open source CLI & npm package", "OpenAPI 3.0, DAST & SAST", "SARIF 2.1.0 ready"],
    intro:
      "A command-line tool for backend developers and CI/CD pipelines. It combines OpenAPI contract linting against OWASP API Security flaws with live dynamic probes to prevent security leaks before deployment.",
    repoCta: "View repository on GitHub",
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
      { label: "Automated suite", detail: "Schema tests and HTTP probes" },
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
        desc: "Inspects OpenAPI 3.0 and Swagger (JSON/YAML) contracts, dereferencing schemas ($ref) to detect unauthenticated endpoints or untyped parameters.",
      },
      {
        title: "Active dynamic probes",
        tech: "Non-destructive Axios probes",
        desc: "Sends targeted HTTP requests to the live API to verify 401/403 responses on private routes, validate security headers (HSTS, CSP) and detect permissive CORS (*).",
      },
      {
        title: "Quality gate & SARIF",
        tech: "SARIF 2.1.0 + Exit Codes",
        desc: "Lets you set failure thresholds (--fail-on high), returning exit code 1 to block deployment pipelines before vulnerabilities reach production.",
      },
    ],
    completed: (n) => `${n} stages completed`,
  },
  owasp: {
    title: "OWASP API Security Top 10 coverage",
    sarif: "Native SARIF 2.1.0 export",
    rulesLabel: "Automated OWASP rules",
    checks: [
      "Audits route ID patterns and missing authorization schemes.",
      "Active probes verifying a 401 rejection without credentials on protected endpoints.",
      "Type fuzzing that expects a 400 Bad Request rejection instead of 500 crashes.",
      "Detects missing HSTS/CSP headers and Access-Control-Allow-Origin: * with credentials.",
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
