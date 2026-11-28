/**
 * Contenido del caso de estudio ESP Contrata (identidad "expediente oficial").
 * El diseño vive en src/components/projects/esp/case-study.astro.
 */
import type { Lang } from "../ui";

type ShotId = "login" | "contractor-form" | "cdp-creation" | "master-info" | "audits-log" | "admin-panel";

interface EspContent {
  meta: { title: string; description: string };
  labels: {
    fileNo: string;
    folio: string;
    marginNote: string;
    article: (n: number) => string;
    stage: (step: string, total: string) => string;
  };
  cover: {
    kicker: string;
    subtitle: string;
    fields: { engagement: [string, string]; framework: [string, string]; architecture: [string, string] };
    purposeLabel: string;
    purpose: string;
    demoSubject: string;
    demoCta: string;
    galleryCta: string;
    sealRing: string;
    stamp: { label: string; sub: string };
  };
  legal: {
    title: string;
    whereas: string;
    intro: string;
    pillars: { title: string; desc: string }[];
    note: string;
  };
  stages: {
    title: string;
    items: { name: string; desc: string }[];
    stamp: { label: string; sub: string };
    note: string;
  };
  gallery: {
    title: string;
    hint: string;
    shots: Record<ShotId, { title: string; description: string }>;
  };
  tech: {
    title: string;
    headers: [string, string, string];
    /** Categoría y función de cada tecnología, en el mismo orden que el componente. */
    rows: { category: string; detail: string }[];
    note: string;
  };
  closing: {
    navLabel: string;
    folioCaption: string;
    preparedBy: string;
    stamp: { label: string; sub: string };
    back: string;
    next: string;
    openCase: string;
  };
}

const es: EspContent = {
  meta: {
    title: "ESP Contrata - Sistema de Gestión de Contratación Pública | CodeJairo",
    description:
      "Plataforma institucional para la gestión contractual, certificación presupuestal (CDP) y expedientes de terceros en entidades públicas. Angular, Node.js, Prisma, PostgreSQL.",
  },
  labels: {
    fileNo: "Radicado N.º",
    folio: "Folio",
    marginNote: "Nota al margen",
    article: (n) => `Artículo ${n}.º`,
    stage: (step, total) => `Fase ${step} de ${total}`,
  },
  cover: {
    kicker: "Expediente de contratación pública",
    subtitle: "Gestión de contratación pública",
    fields: {
      engagement: ["Modalidad", "Proyecto freelance"],
      framework: ["Marco", "Normativa colombiana y CDP"],
      architecture: ["Arquitectura", "Multi tenant RBAC"],
    },
    purposeLabel: "Objeto",
    purpose:
      "Sistema institucional para empresas de servicios públicos (ESP) en Colombia. Centraliza expedientes de contratistas, emisión de Certificados de Disponibilidad Presupuestal (CDP) y resguardo inmutable de auditoría.",
    demoSubject: "Solicitud de acceso a la demo de ESP Contrata",
    demoCta: "Solicitar acceso a la demo",
    galleryCta: "Ver capturas del sistema",
    sealRing: "SISTEMA DE CONTRATACIÓN · ESP CONTRATA · CDP ·",
    stamp: { label: "Radicado", sub: "Ventanilla única" },
  },
  legal: {
    title: "Menos riesgo legal en la contratación estatal",
    whereas: "Considerando que",
    intro:
      "la contratación en entidades de servicios públicos exige conciliar los rubros presupuestales antes de comprometer recursos. Los procesos dispersos en hojas de cálculo y contratos manuales generaban inconsistencias financieras. ESP Contrata ofrece tres garantías estructurales:",
    pillars: [
      {
        title: "Certificado de Disponibilidad (CDP)",
        desc: "Reserva automática de rubros presupuestales que impide comprometer saldos inexistentes antes de adjudicar el contrato.",
      },
      {
        title: "Expediente Único de Contratistas",
        desc: "Validación y archivo centralizado de documentos legales, certificaciones bancarias y soportes fiscales de personas naturales y jurídicas.",
      },
      {
        title: "Trazabilidad Forense de Auditoría",
        desc: "Bitácora inmutable que estampa usuario, fecha y valor previo de cualquier modificación contractual para control de órganos de vigilancia.",
      },
    ],
    note: "Sin CDP expedido no se compromete un solo peso: el saldo se reserva antes de adjudicar.",
  },
  stages: {
    title: "Fases del expediente contractual",
    items: [
      { name: "Registro de Terceros", desc: "Alta y validación de antecedentes del contratista." },
      { name: "Expedición del CDP", desc: "Verificación de saldo y reserva presupuestal vinculante." },
      { name: "Expediente Contractual", desc: "Definición de garantías, pólizas, supervisor y plazos." },
      { name: "Auditoría & Resguardo", desc: "Sellado de la minuta y resguardo inmutable en almacenamiento S3." },
    ],
    stamp: { label: "CDP expedido", sub: "Reserva presupuestal" },
    note: "Toda modificación queda en la bitácora con usuario, fecha y valor previo.",
  },
  gallery: {
    title: "Anexos del sistema",
    hint: "Galería de la aplicación · Selecciona una captura para ampliarla.",
    shots: {
      login: { title: "Acceso Institucional & Roles", description: "Autenticación segura con control de permisos RBAC" },
      "contractor-form": { title: "Gestión de Terceros", description: "Formulario de vinculación legal con validación de requisitos" },
      "cdp-creation": { title: "Certificado Presupuestal (CDP)", description: "Asignación de rubros y control de disponibilidad financiera" },
      "master-info": { title: "Expediente del Contrato", description: "Vinculación de contratista, CDP, plazos y supervisión" },
      "audits-log": { title: "Registro de Auditoría", description: "Bitácora inmutable de eventos por usuario y fecha" },
      "admin-panel": { title: "Configuración Institucional", description: "Panel multi-tenant para parámetros de la entidad" },
    },
  },
  tech: {
    title: "Ficha técnica: arquitectura y tecnologías",
    headers: ["Área", "Componente", "Función en el sistema"],
    rows: [
      { category: "Frontend", detail: "Interfaz modular y formularios reactivos tipados" },
      { category: "Frontend", detail: "Sincronización de expedientes y mutaciones de estado" },
      { category: "Backend", detail: "Servicios REST con reglas de negocio contractuales" },
      { category: "Backend", detail: "Capa de acceso a base de datos con tipado estricto" },
      { category: "Database", detail: "Persistencia relacional con integridad referencial" },
      { category: "Storage", detail: "Almacenamiento seguro en la nube para expedientes" },
      { category: "Seguridad", detail: "Control de acceso granular por rol institucional" },
      { category: "DevOps", detail: "Contenerización de entornos y despliegue reproducible" },
    ],
    note: "Los documentos del expediente se resguardan en AWS S3 / MinIO.",
  },
  closing: {
    navLabel: "Navegación entre casos de estudio",
    folioCaption: "Cierre del expediente",
    preparedBy: "Elaboró",
    stamp: { label: "Aprobado", sub: "Expediente completo" },
    back: "Volver a experiencia",
    next: "Siguiente expediente",
    openCase: "Abrir caso de estudio",
  },
};

const en: EspContent = {
  meta: {
    title: "ESP Contrata - Public Procurement Management System | CodeJairo",
    description:
      "Institutional platform for contract management, budget certification (CDP) and vendor files at public entities. Angular, Node.js, Prisma, PostgreSQL.",
  },
  labels: {
    fileNo: "Filing No.",
    folio: "Folio",
    marginNote: "Margin note",
    article: (n) => `Article ${n}`,
    stage: (step, total) => `Stage ${step} of ${total}`,
  },
  cover: {
    kicker: "Public procurement case file",
    subtitle: "Public procurement management",
    fields: {
      engagement: ["Engagement", "Freelance project"],
      framework: ["Framework", "Colombian regulations & CDP"],
      architecture: ["Architecture", "Multi-tenant RBAC"],
    },
    purposeLabel: "Purpose",
    purpose:
      "Institutional system for public utility companies (ESP, by their Spanish acronym) in Colombia. It centralizes contractor files, the issuance of Budget Availability Certificates (CDP) and tamper-proof audit records.",
    demoSubject: "Demo access request: ESP Contrata",
    demoCta: "Request demo access",
    galleryCta: "View system screenshots",
    sealRing: "PUBLIC PROCUREMENT SYSTEM · ESP CONTRATA · CDP ·",
    stamp: { label: "Filed", sub: "Single filing desk" },
  },
  legal: {
    title: "Less legal risk in public contracting",
    whereas: "Whereas",
    intro:
      "contracting at public utility companies requires reconciling budget items before committing funds. Processes scattered across spreadsheets and manual contracts led to financial inconsistencies. ESP Contrata provides three structural safeguards:",
    pillars: [
      {
        title: "Budget Availability Certificate (CDP)",
        desc: "Automatic reservation of budget items that prevents committing nonexistent balances before the contract is awarded.",
      },
      {
        title: "Single Contractor File",
        desc: "Centralized validation and storage of legal documents, bank certifications and tax records for individuals and legal entities.",
      },
      {
        title: "Forensic Audit Trail",
        desc: "An immutable log that stamps the user, date and previous value of every contract change, for review by oversight bodies.",
      },
    ],
    note: "Without an issued CDP, not a single peso is committed: the balance is reserved before the award.",
  },
  stages: {
    title: "Stages of the contract file",
    items: [
      { name: "Vendor Registration", desc: "Contractor onboarding and background validation." },
      { name: "CDP Issuance", desc: "Balance verification and binding budget reservation." },
      { name: "Contract File", desc: "Definition of guarantees, insurance policies, supervisor and deadlines." },
      { name: "Audit & Safekeeping", desc: "Sealing of the contract draft and immutable storage in S3." },
    ],
    stamp: { label: "CDP issued", sub: "Budget reserved" },
    note: "Every change is logged with the user, date and previous value.",
  },
  gallery: {
    title: "System exhibits",
    hint: "Application gallery · Select a screenshot to enlarge it.",
    shots: {
      login: { title: "Institutional Access & Roles", description: "Secure authentication with RBAC permission control" },
      "contractor-form": { title: "Vendor Management", description: "Legal onboarding form with requirement validation" },
      "cdp-creation": { title: "Budget Certificate (CDP)", description: "Budget item allocation and funds availability control" },
      "master-info": { title: "Contract File", description: "Links the contractor, CDP, deadlines and supervision" },
      "audits-log": { title: "Audit Log", description: "Immutable event log by user and date" },
      "admin-panel": { title: "Institutional Settings", description: "Multi-tenant panel for the entity's parameters" },
    },
  },
  tech: {
    title: "Technical sheet: architecture and technologies",
    headers: ["Area", "Component", "Role in the system"],
    rows: [
      { category: "Frontend", detail: "Modular interface and typed reactive forms" },
      { category: "Frontend", detail: "Case file sync and state mutations" },
      { category: "Backend", detail: "REST services with contract business rules" },
      { category: "Backend", detail: "Database access layer with strict typing" },
      { category: "Database", detail: "Relational persistence with referential integrity" },
      { category: "Storage", detail: "Secure cloud storage for case files" },
      { category: "Security", detail: "Fine-grained access control by institutional role" },
      { category: "DevOps", detail: "Containerized environments and reproducible deployment" },
    ],
    note: "Case file documents are stored in AWS S3 / MinIO.",
  },
  closing: {
    navLabel: "Case study navigation",
    folioCaption: "Case file closing",
    preparedBy: "Prepared by",
    stamp: { label: "Approved", sub: "Case file complete" },
    back: "Back to experience",
    next: "Next case file",
    openCase: "Open case study",
  },
};

const content: Record<Lang, EspContent> = { es, en };

export function getEspContent(lang: Lang): EspContent {
  return content[lang];
}
