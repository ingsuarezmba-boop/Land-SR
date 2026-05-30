import { CheckCircle2, AlertTriangle, ArrowRight, Building, Map as MapIcon, Droplets, Wrench, TrendingUp, Hammer, DollarSign, ShieldAlert, Landmark } from 'lucide-react';
import { Project, Recommendation } from '../../types';
import { Field } from '../UI';
import { useStep } from './stepHelpers';
import { ScoreRing, BarScore, RecBadge } from '../UI';
import { calculateFeasibilityScore, money, pct, lightLabel, effectiveCostPerSqft, costVariance } from '../../utils/calculations';
import { useI18n } from '../../i18n';

// Map auto recommendation to the executive 3-tier scale
function memoRecommendation(rec: Recommendation): { key: string; icon: string; color: string } {
  if (rec === 'BUY') return { key: 'rec_buy', icon: '✅', color: '#16a34a' };
  if (rec === 'NEGOTIATE' || rec === 'HOLD') return { key: 'rec_buycond', icon: '⚠', color: '#d97706' };
  return { key: 'rec_donotbuy', icon: '❌', color: '#dc2626' };
}

export function Step13({ project }: { project: Project }) {
  const [s, set] = useStep(project, 'step13');
  const r = calculateFeasibilityScore(project);
  const { t, lang } = useI18n();
  const dd = project.dd;
  const memo = memoRecommendation(r.recommendation);

  return (
    <div className="space-y-5">
      {/* hero */}
      <div className="card flex flex-col items-center gap-6 p-6 md:flex-row md:items-stretch">
        <div className="flex flex-col items-center justify-center">
          <ScoreRing score={r.score} light={r.light} size={150} />
          <p className="mt-2 text-sm font-semibold" style={{ color: lightLabelColor(r.light) }}>{lightLabel[r.light]}</p>
        </div>
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-slate-500">{t('recommendation')}</span>
            <span className="chip text-base font-bold px-4 py-1.5" style={{ background: `${memo.color}1a`, color: memo.color }}>
              {memo.icon} {t(memo.key)}
            </span>
            <span className="ml-auto flex items-center gap-3">
              <Grade label={t('investment_grade')} grade={r.dealGrade} />
              <Grade label={t('deal_score')} grade={r.dealGrade} />
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <Metric label={t('net_profit')} value={money(r.underwriting.netProfit)} good={r.underwriting.netProfit >= 0} />
            <Metric label="Margin" value={pct(r.underwriting.margin)} good={r.underwriting.margin >= 12} />
            <Metric label="ROI" value={pct(r.underwriting.roi)} good={r.underwriting.roi >= 0} />
            <Metric label={lang === 'es' ? 'Costo Total' : 'Total Cost'} value={money(r.underwriting.totalProjectCost)} />
            <Metric label={lang === 'es' ? 'Capital al Cierre' : 'Cash at Closing'} value={money(r.underwriting.cashAtClosing)} />
            <Metric label={lang === 'es' ? 'Ganancia Mín.' : 'Min Req. Profit'} value={money(r.minRequiredProfit)} />
          </div>
        </div>
      </div>

      {/* category scores */}
      <div className="card p-5">
        <h3 className="mb-4 font-display font-semibold text-slate-900">{t('category_scores')}</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <BarScore label={lang === 'es' ? 'Riesgo' : 'Risk'} value={r.subScores.risk} />
          <BarScore label={lang === 'es' ? 'Financiero' : 'Financial'} value={r.subScores.financial} />
          <BarScore label={lang === 'es' ? 'Construibilidad' : 'Buildability'} value={r.subScores.buildability} />
          <BarScore label={lang === 'es' ? 'Mercado' : 'Market'} value={r.subScores.market} />
          <BarScore label={lang === 'es' ? 'Legal / Planeación' : 'Legal / Planning'} value={r.subScores.legalPlanning} />
        </div>
      </div>

      {/* Executive memo sections */}
      <MemoSection icon={<Building size={16} />} title={t('exec_summary')} body={buildNarrative(project, r, lang)} />
      <div className="grid gap-5 md:grid-cols-2">
        <MemoSection icon={<Landmark size={16} />} title={t('property_overview')} body={
          `${project.address} · ${project.city}, ${project.county}, ${project.state} ${project.zip}. ${lang==='es'?'Parcela':'Parcel'} ${project.parcelId || 'N/A'}. ${lang==='es'?'Tipo':'Type'}: ${project.buildType}. ${lang==='es'?'Precio de venta':'Asking'}: ${money(project.askingPrice)}.`} />
        <MemoSection icon={<MapIcon size={16} />} title={t('gis_analysis')} body={
          `${dd.step2.baseZoning} ${lang==='es'?'zonificación':'zoning'}. ${project.insidePd?`${lang==='es'?'Dentro de':'Inside'} PD ${dd.step3.pdNumber}. `:''}${project.housesOnSides?(lang==='es'?'Casas a ambos lados. ':'Houses on both sides. '):(lang==='es'?'Sin casas a los lados. ':'No houses on both sides. ')}`} />
        <MemoSection icon={<Building size={16} />} title={t('zoning_findings')} body={
          `${lang==='es'?'Zonificación base':'Base zoning'}: ${dd.step2.baseZoning}. ${lang==='es'?'Uso previsto':'Intended use'}: ${dd.step2.intendedUse}. ${lang==='es'?'¿Permitido?':'Allowed?'}: ${dd.step2.useAllowed}.`} />
        <MemoSection icon={<Droplets size={16} />} title={t('flood_findings')} body={
          `FEMA: ${dd.step4.femaStatus||'N/A'}. ${dd.step4.floodplain100?(lang==='es'?'En zona de inundación de 100 años. ':'In 100-yr floodplain. '):(lang==='es'?'Sin exposición a 100 años. ':'No 100-yr exposure. ')}${dd.step4.structureTouchesFloodplain?(lang==='es'?'La estructura toca la zona inundable.':'Structure touches floodplain.'):''}`} />
        <MemoSection icon={<Wrench size={16} />} title={t('utility_findings')} body={
          `${lang==='es'?'Agua':'Water'}: ${dd.step7.water}. ${lang==='es'?'Alcantarillado':'Sewer'}: ${dd.step7.sewer}. ${dd.step7.retainingWallNeeded?(lang==='es'?'Requiere muro de contención. ':'Retaining wall needed. '):''}${dd.step7.soilTestRecommended?(lang==='es'?'Se recomienda prueba de suelo.':'Soil test recommended.'):''}`} />
        <MemoSection icon={<TrendingUp size={16} />} title={t('market_analysis')} body={
          `${lang==='es'?'Precio promedio comp':'Avg comp price'}: ${money(dd.step9.avgPrice)}. ${lang==='es'?'ARV recomendado':'Recommended ARV'}: ${money(dd.step9.recommendedArv)}. ${dd.step9.newConstructionNearby?(lang==='es'?'Construcción nueva cercana activa.':'Active new construction nearby.'):(lang==='es'?'Sin construcción nueva cercana.':'No new construction nearby.')}`} />
        <MemoSection icon={<Hammer size={16} />} title={t('construction_analysis')} body={
          `${lang==='es'?'Costo efectivo':'Effective cost'}: $${effectiveCostPerSqft(dd.step10)}/SF. ${lang==='es'?'Mercado':'Market'}: $${dd.step10.marketCostPerSqft}/SF. ${lang==='es'?'Variación':'Variance'}: ${costVariance(dd.step10)>=0?'+':''}$${costVariance(dd.step10)}/SF. ${dd.step10.livingSqft} SF.`} />
        <MemoSection icon={<DollarSign size={16} />} title={t('financial_analysis')} body={
          `${lang==='es'?'Costo total':'Total cost'}: ${money(r.underwriting.totalProjectCost)}. ${lang==='es'?'Ganancia neta':'Net profit'}: ${money(r.underwriting.netProfit)} (${pct(r.underwriting.margin)}). ROI: ${pct(r.underwriting.roi)}.`} />
        <MemoSection icon={<ShieldAlert size={16} />} title={t('risk_assessment')} body={
          r.redFlags.length ? r.redFlags.join('; ') + '.' : (lang==='es'?'No se detectaron alertas significativas.':'No significant red flags detected.')} />
        <MemoSection icon={<Landmark size={16} />} title={t('cityvisit_findings')} body={
          `${dd.step11.items.filter(i=>i.status==='Completed').length}/${dd.step11.items.length} ${lang==='es'?'departamentos completados.':'departments completed.'} ${dd.step11.items.filter(i=>i.status==='Follow-Up Required').length} ${lang==='es'?'requieren seguimiento.':'need follow-up.'}`} />
      </div>

      {/* positives / red flags */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-display font-semibold text-ok"><CheckCircle2 size={18} /> {t('top_positive')}</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {r.positives.length ? r.positives.map((p, i) => <li key={i} className="flex gap-2"><span className="text-ok">✓</span>{p}</li>) : <li className="text-slate-400">—</li>}
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="mb-3 flex items-center gap-2 font-display font-semibold text-danger"><AlertTriangle size={18} /> {t('top_redflags')}</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {r.redFlags.length ? r.redFlags.map((f, i) => <li key={i} className="flex gap-2"><span className="text-danger">!</span>{f}</li>) : <li className="text-slate-400">—</li>}
          </ul>
        </div>
      </div>

      {/* next steps */}
      <div className="card p-5">
        <h3 className="mb-3 flex items-center gap-2 font-display font-semibold text-accent"><ArrowRight size={18} /> {t('next_steps')}</h3>
        <ol className="space-y-2 text-sm text-slate-600">
          {r.nextSteps.map((n, i) => <li key={i} className="flex gap-3"><span className="font-mono text-accent">{i + 1}.</span>{n}</li>)}
        </ol>
      </div>

      {/* offer terms */}
      <div className="card p-5 no-print">
        <h3 className="mb-4 font-display font-semibold text-slate-900">{t('offer_terms')}</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Field label={lang==='es'?'Precio de Oferta Sugerido ($)':'Suggested Offer Price ($)'}><input type="number" className="input" value={s.suggestedOfferPrice || ''} onChange={(e) => set({ suggestedOfferPrice: +e.target.value })} /></Field>
          <Field label={lang==='es'?'Precio Máx. de Terreno ($)':'Max Allowable Lot Price ($)'}><input type="number" className="input" value={s.maxLotPrice || ''} onChange={(e) => set({ maxLotPrice: +e.target.value })} /></Field>
          <Field label={lang==='es'?'Periodo Due Diligence (días)':'Due Diligence Period (days)'}><input type="number" className="input" value={s.dueDiligencePeriodDays || ''} onChange={(e) => set({ dueDiligencePeriodDays: +e.target.value })} /></Field>
          <Field label={lang==='es'?'Anular Recomendación':'Override Recommendation'}>
            <select className="input" value={s.overrideRecommendation || ''} onChange={(e) => set({ overrideRecommendation: (e.target.value || undefined) as any })}>
              <option value="">{lang==='es'?'Automático':'Auto'} ({r.recommendation})</option>
              <option>BUY</option><option>NEGOTIATE</option><option>HOLD</option><option>PASS</option>
            </select>
          </Field>
        </div>
        <Field label={lang==='es'?'Condiciones de Arras Recomendadas':'Recommended Earnest Money Conditions'}><textarea className="input mt-3 min-h-[60px]" value={s.earnestMoneyNotes} onChange={(e) => set({ earnestMoneyNotes: e.target.value })} /></Field>
        <Field label={lang==='es'?'Notas del Analista':'Analyst Notes'}><textarea className="input mt-3 min-h-[60px]" value={s.analystNotes} onChange={(e) => set({ analystNotes: e.target.value })} /></Field>
      </div>
    </div>
  );
}

function Grade({ label, grade }: { label: string; grade: string }) {
  const color = grade === 'A+' || grade === 'A' ? '#16a34a' : grade === 'B' ? '#2563eb' : grade === 'C' ? '#d97706' : '#dc2626';
  return (
    <span className="flex flex-col items-center">
      <span className="text-[10px] uppercase tracking-wide text-slate-400">{label}</span>
      <span className="font-display text-xl font-extrabold" style={{ color }}>{grade}</span>
    </span>
  );
}

function MemoSection({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="card p-5">
      <h3 className="mb-2 flex items-center gap-2 font-display font-semibold text-slate-900">{icon} {title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{body}</p>
    </div>
  );
}

function Metric({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="text-[10px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className={`font-mono text-lg font-bold ${good === undefined ? 'text-slate-900' : good ? 'text-ok' : 'text-danger'}`}>{value}</p>
    </div>
  );
}

function lightLabelColor(light: string) {
  return ({ green: '#16a34a', yellow: '#d97706', orange: '#ea580c', red: '#dc2626' } as Record<string,string>)[light] || '#111';
}

function buildNarrative(p: Project, r: ReturnType<typeof calculateFeasibilityScore>, lang: string): string {
  const dd = p.dd;
  const parts: string[] = [];
  if (lang === 'es') {
    parts.push(`Con base en zonificación, inundación, platting, servicios, condiciones del sitio, comparables y análisis financiero, ${p.address} se recomienda como ${r.recommendation} (grado ${r.dealGrade}).`);
    if (dd.step4.floodplain100 && dd.step4.structureTouchesFloodplain) parts.push('El lote está en zona de inundación de 100 años y la estructura la toca — condición que descalifica la compra.');
    else if (!dd.step4.floodplain100 && !dd.step4.floodplain500) parts.push('No hay exposición a la zona de inundación de FEMA.');
    parts.push(dd.step6.platted === 'Yes' ? 'El lote parece correctamente platted con descripción legal limpia.' : 'El platting no está confirmado, lo que puede añadir meses y costo (replat ~$15k–$20k).');
    if (r.underwriting.netProfit < 0) parts.push(`El deal arroja una pérdida de ${money(Math.abs(r.underwriting.netProfit))}.`);
    else parts.push(`El deal arroja ~${money(r.underwriting.netProfit)} de ganancia neta a un margen de ${pct(r.underwriting.margin)}.`);
  } else {
    parts.push(`Based on zoning, floodplain, platting, utilities, site conditions, comps and financial underwriting, ${p.address} is recommended as ${r.recommendation} (grade ${r.dealGrade}).`);
    if (dd.step4.floodplain100 && dd.step4.structureTouchesFloodplain) parts.push('The lot sits in the 100-year floodplain and the structure touches it, a deal-breaking condition.');
    else if (!dd.step4.floodplain100 && !dd.step4.floodplain500) parts.push('There is no FEMA floodplain exposure.');
    parts.push(dd.step6.platted === 'Yes' ? 'The lot appears properly platted with a clean legal description.' : 'Platting is not yet confirmed, which can add months and significant cost (replat ~$15k–$20k).');
    if (r.underwriting.netProfit < 0) parts.push(`The deal underwrites to a loss of ${money(Math.abs(r.underwriting.netProfit))}.`);
    else parts.push(`The deal underwrites to roughly ${money(r.underwriting.netProfit)} net profit at a ${pct(r.underwriting.margin)} margin.`);
  }
  return parts.join(' ');
}
