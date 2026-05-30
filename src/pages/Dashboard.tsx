import { PlusCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateFeasibilityScore, money, pct } from '../utils/calculations';
import { Route } from '../components/Sidebar';
import { ScoreRing, StatCard, StatusChip, TrafficDot, RecBadge } from '../components/UI';
import { OFFICIAL_LINKS } from '../data/mockData';
import { PageHeader, PrintHeader, PrintFooter } from '../components/TopBar';
import { useI18n } from '../i18n';

export function Dashboard({ go }: { go: (r: Route, id?: string) => void }) {
  const { projects } = useApp();
  const { t } = useI18n();

  const results = projects.map((p) => ({ p, r: calculateFeasibilityScore(p) }));
  const approved = projects.filter((p) => p.status === 'Approved').length;
  const rejected = projects.filter((p) => p.status === 'Rejected').length;
  const inReview = projects.filter(
    (p) => p.status === 'In Review' || p.status === 'Needs City Visit'
  ).length;

  const avg = (arr: number[]) =>
    arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

  const avgProfit = avg(results.map((x) => x.r.underwriting.netProfit));
  const avgCash = avg(results.map((x) => x.r.underwriting.cashAtClosing));
  const avgRisk = avg(results.map((x) => 100 - x.r.subScores.risk));

  return (
    <div className="space-y-6">
      <PrintHeader />
      <PageHeader
        title={t('nav_dashboard')}
        subtitle={t('dash_sub')}
        actions={<button className="btn-primary" onClick={() => go('create')}><PlusCircle size={16} /> {t('create_new')}</button>}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label={t('lots_analyzed')} value={projects.length} />
        <StatCard label={t('approved')} value={approved} accent="#22c55e" />
        <StatCard label={t('rejected')} value={rejected} accent="#ef4444" />
        <StatCard label={t('in_review')} value={inReview} accent="#3b82f6" />
        <StatCard label={t('avg_profit')} value={money(avgProfit)} accent="#4ade80" />
        <StatCard label={t('avg_cash')} value={money(avgCash)} />
        <StatCard label={t('avg_risk')} value={pct(avgRisk)} accent="#f59e0b" />
        <StatCard
          label={t('avg_feasibility')}
          value={Math.round(avg(results.map((x) => x.r.score)))}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-slate-900">{t('recent_projects')}</h2>
            <button
              className="flex items-center gap-1 text-sm text-accent hover:text-accent"
              onClick={() => go('projects')}
            >
              {t('view_all')} <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {results.slice(0, 6).map(({ p, r }) => (
              <button
                key={p.id}
                onClick={() => go('wizard', p.id)}
                className="flex w-full items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-accent/40 hover:bg-slate-100"
              >
                <ScoreRing score={r.score} light={r.light} size={64} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <TrafficDot light={r.light} size={10} />
                    <p className="truncate font-semibold text-slate-900">{p.address}</p>
                  </div>
                  <p className="text-xs text-slate-500">
                    {p.city}, {p.county} · {p.dd.step2.baseZoning}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="font-mono text-sm font-semibold text-ok">
                    {money(r.underwriting.netProfit)}
                  </p>
                  <p className="text-xs text-slate-500">{pct(r.underwriting.margin)} margin</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <RecBadge rec={r.recommendation} />
                  <StatusChip status={p.status} />
                </div>
              </button>
            ))}
            {projects.length === 0 && (
              <p className="py-8 text-center text-sm text-slate-500">
                {t('no_projects')}
              </p>
            )}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-display text-lg font-semibold text-slate-900">{t('official_links')}</h2>
          <div className="space-y-1.5">
            {OFFICIAL_LINKS.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-accent"
              >
                <span className="truncate">{l.label}</span>
                <ExternalLink size={13} className="shrink-0 text-slate-500" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <PrintFooter />
    </div>
  );
}