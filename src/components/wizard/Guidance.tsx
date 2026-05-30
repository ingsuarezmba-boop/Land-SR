import { useState } from 'react';
import { ChevronDown, BookOpen, ExternalLink, AlertTriangle, Lightbulb, Target } from 'lucide-react';
import { useI18n } from '../../i18n';

export interface GuidanceLink {
  label: string;
  url: string;
  desc?: { en: string; es: string };
}

export interface Guidance {
  what: { en: string; es: string };
  why: { en: string; es: string };
  sources: { en: string; es: string };
  risks: { en: string; es: string };
  links: GuidanceLink[];
}

export function GuidancePanel({ g }: { g: Guidance }) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-blue-200 bg-blue-50/60 no-print">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-accent"
      >
        <span className="flex items-center gap-2"><BookOpen size={16} /> {t('guidance_panel')}</span>
        <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="space-y-3 border-t border-blue-200 px-4 py-3 text-sm">
          <Block icon={<Lightbulb size={14} className="text-accent" />} title={t('guidance_what')} body={g.what[lang]} />
          <Block icon={<Target size={14} className="text-accent" />} title={t('guidance_why')} body={g.why[lang]} />
          <Block icon={<BookOpen size={14} className="text-accent" />} title={t('guidance_sources')} body={g.sources[lang]} />
          <Block icon={<AlertTriangle size={14} className="text-warn" />} title={t('guidance_risks')} body={g.risks[lang]} />
          {g.links.length > 0 && (
            <div>
              <p className="mb-1.5 flex items-center gap-1.5 font-semibold text-slate-700">
                <ExternalLink size={14} className="text-accent" /> {t('guidance_links')}
              </p>
              <div className="space-y-1.5">
                {g.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="flex items-start justify-between gap-3 rounded-lg bg-white px-3 py-2 transition hover:bg-slate-50">
                    <span>
                      <span className="font-medium text-accent">{l.label}</span>
                      {l.desc && <span className="block text-xs text-slate-500">{l.desc[lang]}</span>}
                    </span>
                    <ExternalLink size={13} className="mt-0.5 shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Block({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div>
      <p className="mb-0.5 flex items-center gap-1.5 font-semibold text-slate-700">{icon} {title}</p>
      <p className="text-slate-600">{body}</p>
    </div>
  );
}

// ---- Guidance content per wizard step ----
export const GUIDANCE: Record<string, Guidance> = {
  step1: {
    what: { en: 'Confirm who owns the lot, its legal description, and its transfer history.', es: 'Confirma quién es dueño del lote, su descripción legal y su historial de transferencias.' },
    why: { en: 'Rapid re-trading or a builder reselling can signal a hidden problem (no platting, floodplain).', es: 'El re-trading rápido o un constructor revendiendo puede indicar un problema oculto (sin platting, inundación).' },
    sources: { en: 'Dallas Central Appraisal District (DCAD), County Clerk records.', es: 'Distrito de Avalúos de Dallas (DCAD), registros del County Clerk.' },
    risks: { en: 'Multiple same-year transfers = high risk. Verify why the seller is not building.', es: 'Múltiples transferencias el mismo año = riesgo alto. Verifica por qué el vendedor no construye.' },
    links: [
      { label: 'Dallas CAD', url: 'https://www.dallascad.org' },
      { label: 'Dallas County Clerk Records', url: 'https://www.dallascounty.org/government/county-clerk/' },
    ],
  },
  step2: {
    what: { en: 'Verify the base zoning district and whether your intended use is allowed.', es: 'Verifica el distrito de zonificación base y si tu uso previsto está permitido.' },
    why: { en: 'If zoning does not allow the use, the project cannot proceed as planned.', es: 'Si la zonificación no permite el uso, el proyecto no puede proceder como se planeó.' },
    sources: { en: 'Dallas Zoning GIS, Dallas Development Services, Dallas Municipal Code.', es: 'GIS de Zonificación de Dallas, Servicios de Desarrollo de Dallas, Código Municipal.' },
    risks: { en: 'Always confirm overlays (PD/CD) which can override the base district.', es: 'Confirma siempre los overlays (PD/CD) que pueden anular el distrito base.' },
    links: [
      { label: 'Dallas Zoning GIS', url: 'https://gis.dallascityhall.com' },
      { label: 'Dallas Development Services', url: 'https://dallascityhall.com/departments/sustainabledevelopment' },
      { label: 'Dallas Municipal Code', url: 'https://codelibrary.amlegal.com/codes/dallas/latest/dallas_tx/' },
    ],
  },
  step4: {
    what: { en: 'Determine FEMA + city floodplain status and whether the home would sit in the flood zone.', es: 'Determina el estado de inundación FEMA + ciudad y si la casa quedaría en la zona inundable.' },
    why: { en: 'Building in the 100-year floodplain triggers surveys, fill permits, delays and major cost.', es: 'Construir en la zona de 100 años exige estudios, permisos de relleno, retrasos y costo mayor.' },
    sources: { en: 'FEMA Map Service Center, City Floodplain Management, County floodplain resources.', es: 'Centro de Mapas FEMA, Manejo de Inundaciones de la Ciudad, recursos del condado.' },
    risks: { en: 'Do not rely only on FEMA — the city GIS + engineering dept govern permit approval.', es: 'No confíes solo en FEMA — el GIS de la ciudad + ingeniería rigen la aprobación del permiso.' },
    links: [
      { label: 'FEMA Flood Maps', url: 'https://msc.fema.gov', desc: { en: 'Official flood hazard maps', es: 'Mapas oficiales de riesgo de inundación' } },
      { label: 'FEMA Hazard Lookup', url: 'https://hazards.fema.gov', desc: { en: 'Hazard data lookup', es: 'Consulta de datos de riesgo' } },
      { label: 'Dallas Floodplain Management', url: 'https://dallascityhall.com', desc: { en: 'City floodplain rules', es: 'Reglas de inundación de la ciudad' } },
      { label: 'Texas Water Development Board', url: 'https://www.twdb.texas.gov', desc: { en: 'State water & flood data', es: 'Datos estatales de agua e inundación' } },
    ],
  },
  step6: {
    what: { en: 'Confirm the lot is a legal, platted build site (clean Block & Lot).', es: 'Confirma que el lote es un sitio legal y platted (Block & Lot limpio).' },
    why: { en: 'An unplatted lot or "Part of Lot" may need a replat — months and $15k–$20k+.', es: 'Un lote sin platting o "Part of Lot" puede requerir replat — meses y $15k–$20k+.' },
    sources: { en: 'Dallas Plat Search, Dallas County Records, County Clerk records.', es: 'Búsqueda de Plats de Dallas, Registros del Condado, registros del County Clerk.' },
    risks: { en: '"Part of Lot" / "Block and Tract" descriptions are warning signs.', es: 'Las descripciones "Part of Lot" / "Block and Tract" son señales de alerta.' },
    links: [
      { label: 'Dallas Plat Search', url: 'https://gis.dallascityhall.com' },
      { label: 'Dallas County Records', url: 'https://www.dallascounty.org' },
      { label: 'County Clerk Records', url: 'https://www.dallascounty.org/government/county-clerk/' },
    ],
  },
  step7: {
    what: { en: 'Confirm water/sewer availability and site conditions (trees, soil, topo).', es: 'Confirma disponibilidad de agua/alcantarillado y condiciones del sitio (árboles, suelo, topografía).' },
    why: { en: 'Missing utilities, expansive soil or big trees add cost and permitting friction.', es: 'Servicios faltantes, suelo expansivo o árboles grandes añaden costo y fricción de permisos.' },
    sources: { en: 'Dallas Water Utilities, Oncor, Atmos Energy, Texas 811 Utility Locate.', es: 'Dallas Water Utilities, Oncor, Atmos Energy, Texas 811.' },
    risks: { en: 'No houses on both sides usually means utilities are unconfirmed.', es: 'Sin casas a ambos lados normalmente significa servicios sin confirmar.' },
    links: [
      { label: 'Dallas Water Utilities', url: 'https://dallascityhall.com/departments/waterutilities' },
      { label: 'Oncor', url: 'https://www.oncor.com' },
      { label: 'Atmos Energy', url: 'https://www.atmosenergy.com' },
      { label: 'Texas 811 Utility Locate', url: 'https://www.texas811.org' },
    ],
  },
  step9: {
    what: { en: 'Build a defensible ARV using recent comparable sales and absorption signals.', es: 'Construye un ARV defendible usando ventas comparables recientes y señales de absorción.' },
    why: { en: 'ARV drives the entire underwriting. Overbuilding vs comps destroys margin.', es: 'El ARV impulsa todo el underwriting. Sobre-construir vs comps destruye el margen.' },
    sources: { en: 'MLS, PropStream, Propelio, Crexi, Zillow, Realtor.com, Redfin.', es: 'MLS, PropStream, Propelio, Crexi, Zillow, Realtor.com, Redfin.' },
    risks: { en: 'No new construction nearby = market risk. Long days-on-market = absorption risk.', es: 'Sin construcción nueva cercana = riesgo de mercado. Muchos días en mercado = riesgo de absorción.' },
    links: [
      { label: 'PropStream', url: 'https://www.propstream.com' },
      { label: 'Propelio', url: 'https://propelio.com' },
      { label: 'Crexi', url: 'https://www.crexi.com' },
      { label: 'Zillow', url: 'https://www.zillow.com' },
      { label: 'Realtor.com', url: 'https://www.realtor.com' },
      { label: 'Redfin', url: 'https://www.redfin.com' },
    ],
  },
};
