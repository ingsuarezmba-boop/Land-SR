import { FolderOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Step9 } from '../components/wizard/Step9';
import { Step10 } from '../components/wizard/Step10';
import { Route } from '../components/Sidebar';
import { PageHeader, PrintHeader, PrintFooter } from '../components/TopBar';
import { useI18n } from '../i18n';

export function CompsPage() {
  const { projects, activeId } = useApp();
  const { t } = useI18n();
  const p = projects.find((x) => x.id === activeId);
  if (!p) return null;
  return (
    <div className="space-y-5">
      <PrintHeader projectName={p.address} />
      <PageHeader title={t('nav_comps')} subtitle={p.address} />
      <Step9 project={p} />
      <PrintFooter />
    </div>
  );
}

export function UnderwritingPage() {
  const { projects, activeId } = useApp();
  const { t } = useI18n();
  const p = projects.find((x) => x.id === activeId);
  if (!p) return null;
  return (
    <div className="space-y-5">
      <PrintHeader projectName={p.address} />
      <PageHeader title={t('nav_underwriting')} subtitle={p.address} />
      <Step10 project={p} />
      <PrintFooter />
    </div>
  );
}

export function NoProject({ go }: { go: (r: Route) => void }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
        <FolderOpen size={28} className="text-accent" />
      </div>
      <h2 className="font-display text-xl font-bold text-slate-900">No project selected</h2>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        Select a project from the Projects list or create a new land analysis to use this section.
      </p>
      <div className="mt-5 flex gap-3">
        <button className="btn-ghost" onClick={() => go('projects')}>Browse Projects</button>
        <button className="btn-primary" onClick={() => go('create')}>Create Project</button>
      </div>
    </div>
  );
}
