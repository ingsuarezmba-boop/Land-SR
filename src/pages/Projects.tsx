import { useState } from 'react';
import { PlusCircle, Trash2, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateFeasibilityScore, money, pct } from '../utils/calculations';
import { Route } from '../components/Sidebar';
import { StatusChip, TrafficDot, RecBadge } from '../components/UI';
import { PageHeader, PrintHeader, PrintFooter } from '../components/TopBar';
import { useI18n } from '../i18n';

export function Projects({ go }: { go: (r: Route, id?: string) => void }) {
  const { projects, deleteProject, setActiveId } = useApp();
  const { t } = useI18n();
  const [q, setQ] = useState('');

  const filtered = projects.filter((p) =>
    `${p.address} ${p.city} ${p.county}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PrintHeader />
      <PageHeader
        title={t('nav_projects')}
        subtitle={`${projects.length} ${t('lots_analyzed').toLowerCase()}`}
        actions={<button className="btn-primary" onClick={() => go('create')}><PlusCircle size={16} /> {t('create_new')}</button>}
      />

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
        <input
          className="input pl-9"
          placeholder={t('search')}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">{t('property')}</th>
              <th className="px-4 py-3">{t('zoning')}</th>
              <th className="px-4 py-3">{t('status')}</th>
              <th className="px-4 py-3 text-center">{t('score')}</th>
              <th className="px-4 py-3 text-right">{t('net_profit')}</th>
              <th className="px-4 py-3 text-center">{t('decision')}</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const r = calculateFeasibilityScore(p);
              return (
                <tr
                  key={p.id}
                  className="cursor-pointer border-t border-slate-200 transition hover:bg-slate-50"
                  onClick={() => go('wizard', p.id)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <TrafficDot light={r.light} size={10} />
                      <div>
                        <p className="font-semibold text-slate-900">{p.address}</p>
                        <p className="text-xs text-slate-500">
                          {p.city}, {p.county}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.dd.step2.baseZoning}</td>
                  <td className="px-4 py-3">
                    <StatusChip status={p.status} />
                  </td>
                  <td className="px-4 py-3 text-center font-mono font-semibold text-slate-900">
                    {Math.round(r.score)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`font-mono font-semibold ${
                        r.underwriting.netProfit >= 0 ? 'text-ok' : 'text-danger'
                      }`}
                    >
                      {money(r.underwriting.netProfit)}
                    </span>
                    <p className="text-xs text-slate-500">{pct(r.underwriting.margin)}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <RecBadge rec={r.recommendation} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete ${p.address}?`)) {
                          deleteProject(p.id);
                          setActiveId(null);
                        }
                      }}
                      className="text-slate-500 hover:text-danger"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-500">{t('no_match')}</p>
        )}
      </div>
      <PrintFooter />
    </div>
  );
}
