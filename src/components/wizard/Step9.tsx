import { Plus, Trash2 } from 'lucide-react';
import { Project, CompRow } from '../../types';
import { Field, Toggle, Alert } from '../UI';
import { useStep } from './stepHelpers';
import { money } from '../../utils/calculations';
import { uid } from '../../data/mockData';
import { useI18n } from '../../i18n';
import { GuidancePanel, GUIDANCE } from './Guidance';

export function Step9({ project }: { project: Project }) {
  const [s, set] = useStep(project, 'step9');
  const { lang } = useI18n();

  const recalc = (comps: CompRow[]) => {
    if (!comps.length) return {};
    const prices = comps.map((c) => c.salePrice).filter(Boolean);
    const sqfts = comps.map((c) => c.sqft).filter(Boolean);
    const doms = comps.map((c) => c.daysOnMarket).filter(Boolean);
    const avg = (a: number[]) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
    return {
      minPrice: prices.length ? Math.min(...prices) : 0,
      maxPrice: prices.length ? Math.max(...prices) : 0,
      avgPrice: avg(prices),
      minSqft: sqfts.length ? Math.min(...sqfts) : 0,
      maxSqft: sqfts.length ? Math.max(...sqfts) : 0,
      avgDaysOnMarket: avg(doms),
    };
  };

  const updateComp = (id: string, patch: Partial<CompRow>) => {
    const comps = s.comps.map((c) => (c.id === id ? { ...c, ...patch } : c));
    set({ comps, ...recalc(comps) });
  };
  const addComp = () => {
    const comps = [...s.comps, { id: uid(), address: '', salePrice: 0, sqft: 0, daysOnMarket: 0, yearBuilt: 2024, distance: 0, notes: '' }];
    set({ comps });
  };
  const removeComp = (id: string) => {
    const comps = s.comps.filter((c) => c.id !== id);
    set({ comps, ...recalc(comps) });
  };

  const overbuilding = s.recommendedSqft > 0 && s.maxSqft > 0 && s.recommendedSqft > s.maxSqft;

  return (
    <div className="space-y-4">
      <GuidancePanel g={GUIDANCE.step9} />
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-2.5">Address</th>
              <th className="px-3 py-2.5">Sale Price ($)</th>
              <th className="px-3 py-2.5">Sqft (SF)</th>
              <th className="px-3 py-2.5">$/SqFt</th>
              <th className="px-3 py-2.5">DOM (Days)</th>
              <th className="px-3 py-2.5">Year</th>
              <th className="px-3 py-2.5">Dist (mi)</th>
              <th className="px-3 py-2.5">Notes</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {s.comps.map((c) => (
              <tr key={c.id} className="border-t border-slate-200">
                <td className="px-2 py-1.5"><input className="input !py-1" value={c.address} onChange={(e) => updateComp(c.id, { address: e.target.value })} /></td>
                <td className="px-2 py-1.5"><input type="number" className="input !py-1 w-24" placeholder="400000" value={c.salePrice || ''} onChange={(e) => updateComp(c.id, { salePrice: +e.target.value })} /></td>
                <td className="px-2 py-1.5"><input type="number" className="input !py-1 w-20" value={c.sqft || ''} onChange={(e) => updateComp(c.id, { sqft: +e.target.value })} /></td>
                <td className="px-2 py-1.5 font-mono text-slate-600">{c.sqft ? money(c.salePrice / c.sqft) : '—'}</td>
                <td className="px-2 py-1.5"><input type="number" className="input !py-1 w-16" value={c.daysOnMarket || ''} onChange={(e) => updateComp(c.id, { daysOnMarket: +e.target.value })} /></td>
                <td className="px-2 py-1.5"><input type="number" className="input !py-1 w-20" value={c.yearBuilt || ''} onChange={(e) => updateComp(c.id, { yearBuilt: +e.target.value })} /></td>
                <td className="px-2 py-1.5"><input type="number" step="0.1" className="input !py-1 w-16" value={c.distance || ''} onChange={(e) => updateComp(c.id, { distance: +e.target.value })} /></td>
                <td className="px-2 py-1.5"><input className="input !py-1" value={c.notes} onChange={(e) => updateComp(c.id, { notes: e.target.value })} /></td>
                <td className="px-2"><button onClick={() => removeComp(c.id)} className="text-slate-500 hover:text-danger"><Trash2 size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={addComp} className="m-3 btn-ghost"><Plus size={14} /> Add Comp</button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <Field label={`${lang==='es'?'Precio Mín. Comp':'Min Comp Price'} · USD ($)`} tip={lang==='es'?'El comparable de menor precio de venta.':'The lowest comparable sale price.'}><input type="number" className="input" placeholder="350000" value={s.minPrice || ''} onChange={(e) => set({ minPrice: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'Precio Máx. Comp':'Max Comp Price'} · USD ($)`} tip={lang==='es'?'El comparable de mayor precio de venta.':'The highest comparable sale price.'}><input type="number" className="input" placeholder="450000" value={s.maxPrice || ''} onChange={(e) => set({ maxPrice: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'Precio Prom. Comp':'Average Comp Price'} · USD ($)`} tip={lang==='es'?'Promedio de precios de venta comparables.':'Average of comparable sale prices.'}><input type="number" className="input" placeholder="400000" value={s.avgPrice || ''} onChange={(e) => set({ avgPrice: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'Sup. Mín. Comp':'Min Comp Lot'} · SF`} tip={lang==='es'?'Superficie habitable más pequeña entre comparables (pies cuadrados).':'Smallest comparable living area (square feet).'}><input type="number" className="input" value={s.minSqft || ''} onChange={(e) => set({ minSqft: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'Sup. Máx. Comp':'Max Comp Lot'} · SF`} tip={lang==='es'?'Superficie habitable más grande entre comparables (pies cuadrados).':'Largest comparable living area (square feet).'}><input type="number" className="input" value={s.maxSqft || ''} onChange={(e) => set({ maxSqft: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'Días en Mercado Prom.':'Avg Days on Market'} · ${lang==='es'?'Días':'Days'}`} tip={lang==='es'?'Promedio de días que tardan los comparables en venderse.':'Average days comps take to sell.'}><input type="number" className="input" value={s.avgDaysOnMarket || ''} onChange={(e) => set({ avgDaysOnMarket: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'ARV Recomendado':'Recommended ARV'} · USD ($)`} tip={lang==='es'?'Valor después de reparación objetivo para el nuevo build.':'After-repair value target for the new build.'}><input type="number" className="input" value={s.recommendedArv || ''} onChange={(e) => set({ recommendedArv: +e.target.value })} /></Field>
        <Field label={`${lang==='es'?'Sup. Objetivo':'Recommended Target'} · SF`} tip={lang==='es'?'Superficie habitable objetivo en pies cuadrados.':'Target living area in square feet.'}><input type="number" className="input" value={s.recommendedSqft || ''} onChange={(e) => set({ recommendedSqft: +e.target.value })} /></Field>
      </div>

      <div className="flex flex-wrap gap-6">
        <Toggle checked={s.newConstructionNearby} onChange={(v) => set({ newConstructionNearby: v })} label="New construction nearby?" />
        <Toggle checked={s.newBuildsSellingFast} onChange={(v) => set({ newBuildsSellingFast: v })} label="New builds selling fast?" />
      </div>
      <Field label="Design Notes (to compete with top comps)">
        <textarea className="input min-h-[60px]" value={s.designNotes} onChange={(e) => set({ designNotes: e.target.value })} />
      </Field>

      {!s.newConstructionNearby && <Alert tone="warn">No new construction nearby → market risk.</Alert>}
      {s.avgDaysOnMarket > 120 && <Alert tone="warn">Comps sit long on market → absorption risk.</Alert>}
      {overbuilding && <Alert tone="warn">Proposed product is larger than top comps → overbuilding risk.</Alert>}
    </div>
  );
}
