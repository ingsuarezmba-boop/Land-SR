import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Lang = 'en' | 'es';

type Dict = Record<string, { en: string; es: string }>;

// Central translation dictionary. Use t('key') everywhere.
export const DICT: Dict = {
  // Brand
  brand_name: { en: 'LAND SR', es: 'LAND SR' },
  brand_sub: { en: 'Strategic Real Estate', es: 'Bienes Raíces Estratégicos' },
  brand_full: {
    en: 'Strategic Real Estate & Land Acquisition Platform',
    es: 'Plataforma Estratégica de Adquisición de Terrenos',
  },

  // Nav
  nav_dashboard: { en: 'Dashboard', es: 'Panel' },
  nav_projects: { en: 'Projects', es: 'Proyectos' },
  nav_create: { en: 'Create Project', es: 'Crear Proyecto' },
  nav_map: { en: 'Map & GIS Center', es: 'Mapa y Centro GIS' },
  nav_wizard: { en: 'Due Diligence Wizard', es: 'Asistente de Due Diligence' },
  nav_cityvisit: { en: 'City Visit Tracker', es: 'Registro de Visitas a la Ciudad' },
  nav_comps: { en: 'Comps', es: 'Comparables' },
  nav_underwriting: { en: 'Underwriting Calculator', es: 'Calculadora Financiera' },
  nav_documents: { en: 'Document Center', es: 'Centro de Documentos' },
  nav_decision: { en: 'Final Decision Report', es: 'Reporte de Decisión Final' },
  nav_settings: { en: 'Settings', es: 'Configuración' },
  active_project: { en: 'Active Project', es: 'Proyecto Activo' },

  // Common actions
  print: { en: 'Print', es: 'Imprimir' },
  generate_pdf: { en: 'Generate PDF', es: 'Generar PDF' },
  export_package: { en: 'Export Full Due Diligence Package', es: 'Exportar Paquete Completo de Due Diligence' },
  create_new: { en: 'Create New Land Analysis', es: 'Crear Nuevo Análisis de Terreno' },
  start_dd: { en: 'Start Due Diligence', es: 'Iniciar Due Diligence' },
  next: { en: 'Next', es: 'Siguiente' },
  previous: { en: 'Previous', es: 'Anterior' },
  view_all: { en: 'View all', es: 'Ver todo' },
  view_report: { en: 'View Full Report', es: 'Ver Reporte Completo' },
  add: { en: 'Add', es: 'Agregar' },
  save: { en: 'Save', es: 'Guardar' },
  search: { en: 'Search…', es: 'Buscar…' },
  open_resource: { en: 'Open Resource', es: 'Abrir Recurso' },
  locate: { en: 'Locate', es: 'Ubicar' },

  // Dashboard
  dash_sub: { en: 'Portfolio overview · Dallas–Fort Worth land feasibility', es: 'Resumen de portafolio · Factibilidad de terrenos Dallas–Fort Worth' },
  lots_analyzed: { en: 'Lots Analyzed', es: 'Terrenos Analizados' },
  approved: { en: 'Approved', es: 'Aprobados' },
  rejected: { en: 'Rejected', es: 'Rechazados' },
  in_review: { en: 'In Review', es: 'En Revisión' },
  avg_profit: { en: 'Avg. Est. Profit', es: 'Ganancia Prom. Est.' },
  avg_cash: { en: 'Avg. Cash at Closing', es: 'Capital Prom. al Cierre' },
  avg_risk: { en: 'Avg. Risk Level', es: 'Nivel de Riesgo Prom.' },
  avg_feasibility: { en: 'Avg. Feasibility', es: 'Factibilidad Prom.' },
  recent_projects: { en: 'Recent Projects', es: 'Proyectos Recientes' },
  official_links: { en: 'Official Links', es: 'Enlaces Oficiales' },
  no_projects: { en: 'No projects yet. Create your first land analysis.', es: 'Aún no hay proyectos. Crea tu primer análisis.' },

  // Status / recommendation
  st_draft: { en: 'Draft', es: 'Borrador' },
  st_inreview: { en: 'In Review', es: 'En Revisión' },
  st_needcity: { en: 'Needs City Visit', es: 'Requiere Visita' },
  st_approved: { en: 'Approved', es: 'Aprobado' },
  st_rejected: { en: 'Rejected', es: 'Rechazado' },

  rec_buy: { en: 'BUY', es: 'COMPRAR' },
  rec_buycond: { en: 'BUY WITH CONDITIONS', es: 'COMPRAR CON CONDICIONES' },
  rec_negotiate: { en: 'NEGOTIATE', es: 'NEGOCIAR' },
  rec_hold: { en: 'HOLD', es: 'EN ESPERA' },
  rec_pass: { en: 'PASS', es: 'NO COMPRAR' },
  rec_donotbuy: { en: 'DO NOT BUY', es: 'NO COMPRAR' },

  // Projects table
  property: { en: 'Property', es: 'Propiedad' },
  zoning: { en: 'Zoning', es: 'Zonificación' },
  status: { en: 'Status', es: 'Estado' },
  score: { en: 'Score', es: 'Puntaje' },
  net_profit: { en: 'Net Profit', es: 'Ganancia Neta' },
  decision: { en: 'Decision', es: 'Decisión' },
  no_match: { en: 'No matching projects.', es: 'No hay proyectos coincidentes.' },

  // Create form
  create_title: { en: 'Create New Land Analysis', es: 'Crear Nuevo Análisis de Terreno' },
  create_sub: { en: "Enter the basics — you'll complete due diligence next.", es: 'Ingresa lo básico — luego completarás el due diligence.' },
  f_address: { en: 'Property Address', es: 'Dirección de la Propiedad' },
  f_city: { en: 'City', es: 'Ciudad' },
  f_county: { en: 'County', es: 'Condado' },
  f_state: { en: 'State', es: 'Estado' },
  f_zip: { en: 'Zip Code', es: 'Código Postal' },
  f_parcel: { en: 'Parcel ID / Account #', es: 'ID de Parcela / Cuenta #' },
  f_asking: { en: 'Asking Price ($)', es: 'Precio de Venta ($)' },
  f_buildtype: { en: 'Target Build Type', es: 'Tipo de Construcción' },
  f_arv: { en: 'Expected ARV ($)', es: 'ARV Esperado ($)' },
  f_sqft: { en: 'Expected Living Sqft', es: 'Pies² Habitables Esperados' },
  f_cps: { en: 'Cost / Sqft ($)', es: 'Costo / Pie² ($)' },
  f_notes: { en: 'Notes', es: 'Notas' },

  // Wizard
  wizard_title: { en: 'Due Diligence Wizard', es: 'Asistente de Due Diligence' },
  overall_progress: { en: 'Overall progress', es: 'Progreso general' },
  step_of: { en: 'Step {n} of 13', es: 'Paso {n} de 13' },
  guidance_what: { en: 'What is this verification?', es: '¿Qué es esta verificación?' },
  guidance_why: { en: 'Why it matters', es: 'Por qué importa' },
  guidance_sources: { en: 'Recommended sources', es: 'Fuentes recomendadas' },
  guidance_risks: { en: 'Risk warnings', es: 'Advertencias de riesgo' },
  guidance_links: { en: 'Helpful links', es: 'Enlaces útiles' },
  guidance_panel: { en: 'Guidance & Resources', es: 'Guía y Recursos' },

  // Pavement
  pci_guide: { en: 'PCI Rating Guide', es: 'Guía de Calificación PCI' },
  pci_help: { en: 'Pavement Condition Index — a 0–100 score of roadway quality used by public works.', es: 'Índice de Condición del Pavimento — puntaje 0–100 de calidad de la vía usado por obras públicas.' },

  // Decision report sections
  exec_summary: { en: 'Executive Summary', es: 'Resumen Ejecutivo' },
  property_overview: { en: 'Property Overview', es: 'Resumen de la Propiedad' },
  gis_analysis: { en: 'GIS Analysis', es: 'Análisis GIS' },
  zoning_findings: { en: 'Zoning Findings', es: 'Hallazgos de Zonificación' },
  flood_findings: { en: 'Floodplain Findings', es: 'Hallazgos de Inundación' },
  utility_findings: { en: 'Utility Findings', es: 'Hallazgos de Servicios' },
  market_analysis: { en: 'Market Analysis', es: 'Análisis de Mercado' },
  construction_analysis: { en: 'Construction Analysis', es: 'Análisis de Construcción' },
  financial_analysis: { en: 'Financial Analysis', es: 'Análisis Financiero' },
  risk_assessment: { en: 'Risk Assessment', es: 'Evaluación de Riesgo' },
  cityvisit_findings: { en: 'City Visit Findings', es: 'Hallazgos de Visita a la Ciudad' },
  recommendation: { en: 'Recommendation', es: 'Recomendación' },
  investment_grade: { en: 'Investment Grade', es: 'Grado de Inversión' },
  deal_score: { en: 'Deal Score', es: 'Calificación del Deal' },
  category_scores: { en: 'Category Scores', es: 'Puntajes por Categoría' },
  top_positive: { en: 'Top Positive Factors', es: 'Principales Factores Positivos' },
  top_redflags: { en: 'Top Red Flags', es: 'Principales Alertas' },
  next_steps: { en: 'Required Next Steps Before Closing', es: 'Próximos Pasos Antes del Cierre' },
  offer_terms: { en: 'Offer & Closing Terms', es: 'Términos de Oferta y Cierre' },

  // Settings
  company_branding: { en: 'Company Branding', es: 'Marca de la Empresa' },
  company_name: { en: 'Company Name', es: 'Nombre de la Empresa' },
  company_website: { en: 'Website', es: 'Sitio Web' },
  company_address: { en: 'Address', es: 'Dirección' },
  company_phone: { en: 'Phone Number', es: 'Teléfono' },
  company_logo: { en: 'Company Logo', es: 'Logo de la Empresa' },
  company_logo2: { en: 'Secondary Logo', es: 'Logo Secundario' },
  upload_logo: { en: 'Upload logo', es: 'Subir logo' },
  reset_demo: { en: 'Reset Demo Data', es: 'Restablecer Datos Demo' },

  // Map
  map_layers: { en: 'Map Layers', es: 'Capas del Mapa' },
  legend: { en: 'Legend', es: 'Leyenda' },
  transparency: { en: 'Layer Transparency', es: 'Transparencia de Capas' },
  measure_dist: { en: 'Distance Tool', es: 'Herramienta de Distancia' },
  measure_area: { en: 'Area Tool', es: 'Herramienta de Área' },
  street_view: { en: 'Street View', es: 'Vista de Calle' },
  enter_address: { en: 'Enter address to locate…', es: 'Ingresa dirección para ubicar…' },

  generated_on: { en: 'Generated', es: 'Generado' },
  page: { en: 'Page', es: 'Página' },
  prepared_by: { en: 'Prepared by', es: 'Preparado por' },
};

interface I18n {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof DICT | string, vars?: Record<string, string | number>) => string;
}

const Ctx = createContext<I18n | null>(null);
const LANG_KEY = 'landsr.lang';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'es' || saved === 'en' ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string, vars?: Record<string, string | number>) => {
    const entry = (DICT as Dict)[key];
    let str = entry ? entry[lang] : key;
    if (vars) for (const k in vars) str = str.replace(`{${k}}`, String(vars[k]));
    return str;
  };

  return <Ctx.Provider value={{ lang, setLang: setLangState, t }}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
