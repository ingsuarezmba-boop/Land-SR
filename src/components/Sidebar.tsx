import {
  LayoutDashboard, FolderKanban, PlusCircle, Map, ListChecks,
  Building2, BarChart3, Calculator, FileStack, FileCheck2, Settings, Layers3,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useI18n } from '../i18n';

export type Route =
  | 'dashboard' | 'projects' | 'create' | 'map' | 'wizard'
  | 'cityvisit' | 'comps' | 'underwriting' | 'documents' | 'decision' | 'settings';

const items: { key: Route; tkey: string; icon: typeof Map; needsProject?: boolean }[] = [
  { key: 'dashboard', tkey: 'nav_dashboard', icon: LayoutDashboard },
  { key: 'projects', tkey: 'nav_projects', icon: FolderKanban },
  { key: 'create', tkey: 'nav_create', icon: PlusCircle },
  { key: 'map', tkey: 'nav_map', icon: Map, needsProject: true },
  { key: 'wizard', tkey: 'nav_wizard', icon: ListChecks, needsProject: true },
  { key: 'cityvisit', tkey: 'nav_cityvisit', icon: Building2, needsProject: true },
  { key: 'comps', tkey: 'nav_comps', icon: BarChart3, needsProject: true },
  { key: 'underwriting', tkey: 'nav_underwriting', icon: Calculator, needsProject: true },
  { key: 'documents', tkey: 'nav_documents', icon: FileStack, needsProject: true },
  { key: 'decision', tkey: 'nav_decision', icon: FileCheck2, needsProject: true },
  { key: 'settings', tkey: 'nav_settings', icon: Settings },
];

export function Sidebar({ route, setRoute }: { route: Route; setRoute: (r: Route) => void }) {
  const { activeId, projects, company } = useApp();
  const { t } = useI18n();
  const active = projects.find((p) => p.id === activeId);

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2.5 border-b border-slate-200 px-5 py-5">
        {company.logo ? (
          <img src={company.logo} alt="logo" className="h-9 w-9 rounded-lg object-cover" />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-deep">
            <Layers3 size={20} className="text-white" />
          </div>
        )}
        <div className="leading-tight">
          <p className="font-display text-base font-extrabold tracking-tight text-slate-900">{t('brand_name')}</p>
          <p className="text-[11px] font-medium text-accent">{t('brand_sub')}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
        {items.map(({ key, tkey, icon: Icon, needsProject }) => {
          const disabled = needsProject && !activeId;
          const isActive = route === key;
          return (
            <button
              key={key}
              disabled={disabled}
              onClick={() => setRoute(key)}
              className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition
                ${isActive ? 'bg-accent/10 text-accent' : disabled ? 'cursor-not-allowed text-slate-300' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <Icon size={18} className={isActive ? 'text-accent' : ''} />
              {t(tkey)}
            </button>
          );
        })}
      </nav>

      {active && (
        <div className="border-t border-slate-200 px-4 py-3">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">{t('active_project')}</p>
          <p className="truncate text-sm font-semibold text-slate-900">{active.address}</p>
          <p className="text-xs text-slate-500">{active.city}, {active.state}</p>
        </div>
      )}
    </aside>
  );
}
