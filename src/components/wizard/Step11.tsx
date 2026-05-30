import { useState } from 'react';
import { Upload, FileText, MapPin, Sparkles } from 'lucide-react';
import { Project, CityVisitItem, VisitStatus, FeasibilityRating } from '../../types';
import { Field } from '../UI';
import { useStep } from './stepHelpers';
import { useI18n } from '../../i18n';

const STATUS_COLOR: Record<VisitStatus, string> = {
  'Not Started': '#94a3b8',
  Scheduled: '#3b82f6',
  Completed: '#16a34a',
  'Follow-Up Required': '#f59e0b',
};

const RATING_COLOR: Record<FeasibilityRating, string> = {
  Excellent: '#16a34a',
  Good: '#22c55e',
  Acceptable: '#f59e0b',
  Risky: '#f97316',
  'Not Feasible': '#dc2626',
  Unrated: '#94a3b8',
};

const VISIT_STATUSES: VisitStatus[] = ['Not Started', 'Scheduled', 'Completed', 'Follow-Up Required'];
const RATINGS: FeasibilityRating[] = ['Unrated', 'Excellent', 'Good', 'Acceptable', 'Risky', 'Not Feasible'];

export function Step11({ project }: { project: Project }) {
  const [s, set] = useStep(project, 'step11');
  const { lang } = useI18n();
  const [summary, setSummary] = useState('');

  const update = (id: string, patch: Partial<CityVisitItem>) => {
    set({ items: s.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) });
  };

  const completed = s.items.filter((i) => i.status === 'Completed').length;
  const followups = s.items.filter((i) => i.status === 'Follow-Up Required').length;
  const scheduled = s.items.filter((i) => i.status === 'Scheduled').length;

  const generateSummary = () => {
    const lines: string[] = [];
    const done = s.items.filter((i) => i.status === 'Completed');
    const issues = s.items.filter((i) => i.status === 'Follow-Up Required');
    const notFeasible = s.items.filter((i) => i.feasibility === 'Not Feasible' || i.feasibility === 'Risky');
    if (lang === 'es') {
      lines.push(`Resumen de visitas a la ciudad para ${project.address}:`);
      lines.push(`\u2022 ${done.length} de ${s.items.length} departamentos completados.`);
      if (scheduled) lines.push(`\u2022 ${scheduled} visita(s) programada(s).`);
      if (issues.length) lines.push(`\u2022 Requieren seguimiento: ${issues.map((i) => i.label).join(', ')}.`);
      if (notFeasible.length) lines.push(`\u2022 \u00c1reas de riesgo / no factibles: ${notFeasible.map((i) => i.label).join(', ')}.`);
      else lines.push('\u2022 No se detectaron departamentos con factibilidad negativa.');
    } else {
      lines.push(`City visit summary for ${project.address}:`);
      lines.push(`\u2022 ${done.length} of ${s.items.length} departments completed.`);
      if (scheduled) lines.push(`\u2022 ${scheduled} visit(s) scheduled.`);
      if (issues.length) lines.push(`\u2022 Follow-up required: ${issues.map((i) => i.label).join(', ')}.`);
      if (notFeasible.length) lines.push(`\u2022 Risk / not-feasible areas: ${notFeasible.map((i) => i.label).join(', ')}.`);
      else lines.push('\u2022 No departments flagged as non-feasible.');
    }
    setSummary(lines.join('\n'));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-sm">
        <span className="chip bg-emerald-100 text-emerald-700">{completed} {lang === 'es' ? 'completadas' : 'completed'}</span>
        <span className="chip bg-blue-100 text-blue-700">{scheduled} {lang === 'es' ? 'programadas' : 'scheduled'}</span>
        <span className="chip bg-amber-100 text-amber-700">{followups} {lang === 'es' ? 'seguimiento' : 'follow-up'}</span>
        <button className="btn-primary ml-auto !py-1.5 text-xs" onClick={generateSummary}>
          <Sparkles size={13} /> {lang === 'es' ? 'Generar Resumen' : 'Generate Summary'}
        </button>
      </div>

      {summary && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-slate-700 whitespace-pre-line print-summary">
          {summary}
        </div>
      )}

      <div className="space-y-3">
        {s.items.map((it) => (
          <div key={it.id} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLOR[it.status] }} />
                <span className="font-semibold text-slate-900">{it.label}</span>
                {it.feasibility !== 'Unrated' && (
                  <span className="chip" style={{ background: `${RATING_COLOR[it.feasibility]}1a`, color: RATING_COLOR[it.feasibility] }}>
                    {it.feasibility}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <select className="input max-w-[170px] !py-1.5" value={it.status} onChange={(e) => update(it.id, { status: e.target.value as VisitStatus })}>
                  {VISIT_STATUSES.map((v) => <option key={v}>{v}</option>)}
                </select>
                <select className="input max-w-[150px] !py-1.5" value={it.feasibility} onChange={(e) => update(it.id, { feasibility: e.target.value as FeasibilityRating })}>
                  {RATINGS.map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-4">
              <Field label={lang === 'es' ? 'Nombre del Personal' : 'Staff Name'}><input className="input !py-1.5" value={it.staffName} onChange={(e) => update(it.id, { staffName: e.target.value })} /></Field>
              <Field label={lang === 'es' ? 'Fecha de Visita' : 'Date of Visit'}><input type="date" className="input !py-1.5" value={it.date} onChange={(e) => update(it.id, { date: e.target.value })} /></Field>
              <Field label={lang === 'es' ? 'Coordenadas GPS' : 'GPS Coordinates'}>
                <div className="relative">
                  <MapPin size={13} className="absolute left-2.5 top-2.5 text-slate-500" />
                  <input className="input !py-1.5 pl-7" placeholder="32.7767, -96.7970" value={it.gps} onChange={(e) => update(it.id, { gps: e.target.value })} />
                </div>
              </Field>
              <Field label={lang === 'es' ? 'Resultado' : 'Outcome'}><input className="input !py-1.5" value={it.outcome} onChange={(e) => update(it.id, { outcome: e.target.value })} /></Field>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 no-print">
              <button className="btn-ghost !py-1.5 text-xs" onClick={() => update(it.id, { attachments: it.attachments + 1 })}>
                <Upload size={13} /> {lang === 'es' ? 'Subir Foto' : 'Photo'}
              </button>
              <button className="btn-ghost !py-1.5 text-xs" onClick={() => update(it.id, { attachments: it.attachments + 1 })}>
                <FileText size={13} /> {lang === 'es' ? 'Subir PDF' : 'PDF'}
              </button>
              <button className="btn-ghost !py-1.5 text-xs" onClick={() => update(it.id, { attachments: it.attachments + 1 })}>
                <Upload size={13} /> {lang === 'es' ? 'Correspondencia' : 'City Correspondence'}
              </button>
              {it.attachments > 0 && (
                <span className="chip bg-slate-100 text-slate-600 self-center">{it.attachments} {lang === 'es' ? 'archivos' : 'files'}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <Field label={lang === 'es' ? 'Notas Generales del Personal (texto enriquecido)' : 'Rich Text Notes from City Staff'}>
        <textarea className="input min-h-[90px]" value={s.generalNotes} onChange={(e) => set({ generalNotes: e.target.value })} />
      </Field>
    </div>
  );
}
