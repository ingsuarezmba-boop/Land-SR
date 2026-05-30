import { useState } from 'react';
import { MapPin, AlertTriangle, Layers, Ruler, Square, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Alert } from '../components/UI';
import { PageHeader, PrintHeader, PrintFooter } from '../components/TopBar';
import { useI18n } from '../i18n';

interface Layer { key: string; en: string; es: string; color: string }

const LAYERS: Layer[] = [
  { key: 'parcels', en: 'Parcel Boundaries', es: 'Límites de Parcela', color: '#475569' },
  { key: 'zoning', en: 'Zoning', es: 'Zonificación', color: '#2563eb' },
  { key: 'flood', en: 'Floodplain', es: 'Inundación', color: '#0891b2' },
  { key: 'fema', en: 'FEMA Flood Maps', es: 'Mapas FEMA', color: '#06b6d4' },
  { key: 'utilities', en: 'Utilities', es: 'Servicios', color: '#16a34a' },
  { key: 'schools', en: 'Schools', es: 'Escuelas', color: '#7c3aed' },
  { key: 'crime', en: 'Crime', es: 'Criminalidad', color: '#be123c' },
  { key: 'topo', en: 'Topography', es: 'Topografía', color: '#a16207' },
  { key: 'futureland', en: 'Future Land Use', es: 'Uso Futuro del Suelo', color: '#0d9488' },
  { key: 'pd', en: 'Planned Developments (PD)', es: 'Desarrollos Planeados (PD)', color: '#d97706' },
  { key: 'permits', en: 'Building Permits', es: 'Permisos de Construcción', color: '#9333ea' },
  { key: 'newcon', en: 'New Construction', es: 'Construcción Nueva', color: '#22c55e' },
  { key: 'aerial', en: 'Aerial Imagery', es: 'Imagen Aérea', color: '#64748b' },
];

export function MapGis() {
  const { projects, activeId } = useApp();
  const { t, lang } = useI18n();
  const p = projects.find((x) => x.id === activeId);
  const [on, setOn] = useState<Record<string, boolean>>({ parcels: true, zoning: true, flood: true, newcon: true });
  const [opacity, setOpacity] = useState(70);
  const [tool, setTool] = useState<'none' | 'dist' | 'area'>('none');
  const [addr, setAddr] = useState(p?.address || '');

  if (!p) return null;
  const toggle = (k: string) => setOn((s) => ({ ...s, [k]: !s[k] }));

  const alerts: string[] = [];
  if (p.touchesFloodplain || p.dd.step4.floodplain100) alerts.push(lang==='es'?'El lote toca la zona inundable — se requiere revisión de ingeniería.':'Lot touches the floodplain — engineering review required.');
  if (!p.housesOnSides) alerts.push(lang==='es'?'Sin casas a ambos lados — servicios sin confirmar.':'No houses on both sides — utilities may be unconfirmed.');
  if (p.insidePd || p.dd.step3.insidePd) alerts.push(lang==='es'?'El lote está dentro de un Desarrollo Planeado (PD).':'Lot is inside a Planned Development (PD).');
  if (p.insideCd || p.dd.step3.insideCd) alerts.push(lang==='es'?'El lote está dentro de un Distrito de Conservación.':'Lot is inside a Conservation District.');
  if (p.lowPavement || (p.dd.step8.pci > 0 && p.dd.step8.pci < 70)) alerts.push(lang==='es'?'Condición de pavimento baja — posible trabajo vial requerido por la ciudad.':'Pavement Condition is low — possible city-required street work.');
  if (!p.previousStructure) alerts.push(lang==='es'?'Sin evidencia de estructura previa en el sitio.':'No evidence of a previous structure on site.');

  const activeLayers = LAYERS.filter((l) => on[l.key]);

  return (
    <div className="space-y-5">
      <PrintHeader projectName={p.address} />
      <PageHeader title={t('nav_map')} subtitle={p.address} />

      <div className="flex flex-wrap gap-2 no-print">
        <div className="relative flex-1 min-w-[240px]">
          <MapPin size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input className="input pl-9" value={addr} onChange={(e) => setAddr(e.target.value)} placeholder={t('enter_address')} />
        </div>
        <button className="btn-ghost">{t('locate')}</button>
        <button className={`btn-ghost ${tool==='dist'?'!border-accent !text-accent':''}`} onClick={() => setTool(tool==='dist'?'none':'dist')}><Ruler size={15} /> {t('measure_dist')}</button>
        <button className={`btn-ghost ${tool==='area'?'!border-accent !text-accent':''}`} onClick={() => setTool(tool==='area'?'none':'area')}><Square size={15} /> {t('measure_area')}</button>
        <a className="btn-ghost" href={`https://www.google.com/maps?q=${encodeURIComponent(p.address)}&layer=c`} target="_blank" rel="noreferrer"><Eye size={15} /> {t('street_view')}</a>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_270px]">
        <div className="space-y-4">
          <div className="card overflow-hidden">
            <GisMap on={on} opacity={opacity / 100} flood={p.touchesFloodplain || p.dd.step4.floodplain100} pd={p.insidePd} tool={tool} lang={lang} />
          </div>
          {/* Legend */}
          <div className="card p-4">
            <p className="mb-2 text-sm font-semibold text-slate-900">{t('legend')}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              {activeLayers.map((l) => (
                <span key={l.key} className="flex items-center gap-1.5 text-xs text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: l.color }} /> {lang==='es'?l.es:l.en}
                </span>
              ))}
              {activeLayers.length === 0 && <span className="text-xs text-slate-400">—</span>}
            </div>
          </div>
        </div>

        <div className="space-y-4 no-print">
          <div className="card p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900"><Layers size={16} /> {t('map_layers')}</div>
            <div className="space-y-0.5 max-h-[340px] overflow-y-auto">
              {LAYERS.map((l) => (
                <button key={l.key} onClick={() => toggle(l.key)} className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm transition hover:bg-slate-50">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: l.color }} /> {lang==='es'?l.es:l.en}
                  </span>
                  <span className={`relative h-4 w-7 rounded-full transition ${on[l.key] ? 'bg-accent' : 'bg-slate-300'}`}>
                    <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition ${on[l.key] ? 'left-3.5' : 'left-0.5'}`} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-900">
              <span>{t('transparency')}</span><span className="font-mono text-xs text-slate-500">{opacity}%</span>
            </div>
            <input type="range" min={10} max={100} value={opacity} onChange={(e) => setOpacity(+e.target.value)} className="w-full accent-blue-600" />
          </div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map((a, i) => (
            <Alert key={i} tone="warn"><span className="flex items-center gap-2"><AlertTriangle size={14} /> {a}</span></Alert>
          ))}
        </div>
      )}
      <PrintFooter />
    </div>
  );
}

function GisMap({ on, opacity, flood, pd, tool, lang }: { on: Record<string, boolean>; opacity: number; flood: boolean; pd: boolean; tool: string; lang: string }) {
  return (
    <svg viewBox="0 0 800 480" className="h-full w-full" style={{ background: on.aerial ? '#dfe6dd' : '#eef2f7' }}>
      <g opacity={opacity}>
        {on.parcels && Array.from({ length: 9 }).map((_, i) => (<line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={480} stroke="#cbd5e1" strokeWidth={1} />))}
        {on.parcels && Array.from({ length: 6 }).map((_, i) => (<line key={`h${i}`} x1={0} y1={i * 96} x2={800} y2={i * 96} stroke="#cbd5e1" strokeWidth={1} />))}
        <rect x={0} y={224} width={800} height={32} fill="#dbe2ea" />
        <rect x={384} y={0} width={32} height={480} fill="#dbe2ea" />
        <line x1={0} y1={240} x2={800} y2={240} stroke="#94a3b8" strokeDasharray="14 12" strokeWidth={2} />
        <line x1={400} y1={0} x2={400} y2={480} stroke="#94a3b8" strokeDasharray="14 12" strokeWidth={2} />

        {(on.flood || on.fema) && flood && (<path d="M0,360 Q200,330 360,380 T800,360 L800,480 L0,480 Z" fill="#06b6d4" opacity={0.3} />)}
        {(on.flood || on.fema) && flood && (<text x={120} y={440} fill="#0e7490" fontSize={13} fontWeight={700}>{lang==='es'?'INUNDACIÓN 100 AÑOS':'100-YR FLOODPLAIN'}</text>)}
        {on.pd && pd && (<rect x={420} y={20} width={340} height={200} fill="#d97706" opacity={0.14} stroke="#d97706" strokeDasharray="6 6" />)}
        {on.pd && pd && (<text x={440} y={42} fill="#b45309" fontSize={12} fontWeight={700}>PD 595</text>)}
        {on.zoning && <rect x={120} y={40} width={250} height={170} fill="#2563eb" opacity={0.1} />}
        {on.topo && Array.from({ length: 5 }).map((_, i) => (<path key={`t${i}`} d={`M${100+i*30},80 Q${300+i*20},${120+i*30} ${600},${100+i*40}`} stroke="#a16207" fill="none" strokeWidth={1} opacity={0.5} />))}
        {on.schools && <g><circle cx={680} cy={400} r={10} fill="#7c3aed" /><text x={680} y={404} fill="#fff" fontSize={11} fontWeight={700} textAnchor="middle">S</text></g>}
        {on.permits && [{x:520,y:120},{x:300,y:320}].map((c,i)=>(<rect key={i} x={c.x-6} y={c.y-6} width={12} height={12} fill="#9333ea" opacity={0.7} />))}
      </g>

      {/* subject lot (always full opacity) */}
      <g>
        <rect x={170} y={120} width={120} height={90} fill="#16a34a" opacity={0.2} stroke="#16a34a" strokeWidth={3} rx={4} />
        <rect x={170} y={120} width={120} height={90} fill="none" stroke="#16a34a" strokeWidth={3} rx={4} className="animate-pulse" />
        <circle cx={230} cy={165} r={7} fill="#16a34a" />
        <text x={230} y={108} fill="#15803d" fontSize={12} fontWeight={800} textAnchor="middle">{lang==='es'?'LOTE SUJETO':'SUBJECT LOT'}</text>
      </g>

      {on.newcon && [{ x: 520, y: 120 }, { x: 600, y: 300 }, { x: 300, y: 320 }, { x: 660, y: 160 }].map((c, i) => (
        <g key={i} opacity={opacity}>
          <circle cx={c.x} cy={c.y} r={9} fill="#22c55e" opacity={0.3} /><circle cx={c.x} cy={c.y} r={4} fill="#16a34a" />
          <text x={c.x} y={c.y - 12} fill="#15803d" fontSize={9} textAnchor="middle">COMP</text>
        </g>
      ))}

      {/* measurement tool overlay */}
      {tool === 'dist' && (<g><line x1={230} y1={165} x2={520} y2={120} stroke="#dc2626" strokeWidth={2} strokeDasharray="5 4" /><text x={375} y={135} fill="#dc2626" fontSize={11} fontWeight={700}>0.18 mi</text></g>)}
      {tool === 'area' && (<g><rect x={170} y={120} width={120} height={90} fill="#dc2626" opacity={0.12} stroke="#dc2626" strokeWidth={2} strokeDasharray="5 4" /><text x={230} y={235} fill="#dc2626" fontSize={11} fontWeight={700} textAnchor="middle">7,113 SF</text></g>)}
    </svg>
  );
}
