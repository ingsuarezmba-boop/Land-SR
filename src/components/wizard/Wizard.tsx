import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Project, StepStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { StepChip, ProgressBar } from '../UI';
import { StepStatusSelect, stepProgress, DDKey } from './stepHelpers';
import { Step1, Step2, Step3, Step4, Step5, Step6, Step7, Step8 } from './Steps1to8';
import { Step9 } from './Step9';
import { Step10 } from './Step10';
import { Step11 } from './Step11';
import { Step13 } from './Step13';
import { Route } from '../Sidebar';
import { useI18n } from '../../i18n';
import { PageHeader, PrintHeader, PrintFooter } from '../TopBar';

interface StepDef {
  n: number;
  key: DDKey;
  title: string;
  desc: string;
  render: (p: Project) => JSX.Element;
}

const STEPS: StepDef[] = [
  { n: 1, key: 'step1', title: 'Property Identity', desc: 'Owner, deed history & legal description', render: (p) => <Step1 project={p} /> },
  { n: 2, key: 'step2', title: 'Zoning Verification', desc: 'Base zoning & allowed use', render: (p) => <Step2 project={p} /> },
  { n: 3, key: 'step3', title: 'PD / Conservation District', desc: 'Overlay districts & special rules', render: (p) => <Step3 project={p} /> },
  { n: 4, key: 'step4', title: 'Floodplain Risk', desc: 'FEMA + city GIS flood analysis', render: (p) => <Step4 project={p} /> },
  { n: 5, key: 'step5', title: 'Lot Dimensions & Envelope', desc: 'Setbacks & buildable area', render: (p) => <Step5 project={p} /> },
  { n: 6, key: 'step6', title: 'Platting / Legal Build Site', desc: 'Plat status & replat risk', render: (p) => <Step6 project={p} /> },
  { n: 7, key: 'step7', title: 'Utilities & Site Conditions', desc: 'Water, sewer, trees, soil', render: (p) => <Step7 project={p} /> },
  { n: 8, key: 'step8', title: 'Pavement Condition', desc: 'PCI & street requirements', render: (p) => <Step8 project={p} /> },
  { n: 9, key: 'step9', title: 'Market Comps', desc: 'Comparable sales & ARV', render: (p) => <Step9 project={p} /> },
  { n: 10, key: 'step10', title: 'Financial Underwriting', desc: 'Full deal calculator', render: (p) => <Step10 project={p} /> },
  { n: 11, key: 'step11', title: 'City Visit Tracker', desc: 'Department-by-department checklist', render: (p) => <Step11 project={p} /> },
  { n: 13, key: 'step13', title: 'Final Decision', desc: 'Scoring & recommendation', render: (p) => <Step13 project={p} /> },
];

export function Wizard({ go, initialStep = 0 }: { go: (r: Route, id?: string) => void; initialStep?: number }) {
  const { projects, activeId, updateProject } = useApp();
  const project = projects.find((p) => p.id === activeId);
  const [idx, setIdx] = useState(initialStep);
  const { t, lang } = useI18n();

  if (!project) return null;
  const step = STEPS[idx];
  const slice = project.dd[step.key] as { status: StepStatus };

  const setStatus = (status: StepStatus) => {
    updateProject(project.id, (p) => ({
      ...p,
      dd: { ...p.dd, [step.key]: { ...p.dd[step.key], status } },
    }));
  };

  const progress = stepProgress(project.dd);

  return (
    <div className="space-y-5">
      <PrintHeader projectName={project.address} />
      <PageHeader title={t('wizard_title')} subtitle={project.address} />
      <div className="w-full max-w-sm no-print">
        <div className="mb-1 flex justify-between text-xs text-slate-500">
          <span>{t('overall_progress')}</span><span>{progress}%</span>
        </div>
        <ProgressBar value={progress} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        {/* step rail */}
        <div className="card h-fit p-3">
          {STEPS.map((st, i) => {
            const stStatus = (project.dd[st.key] as { status: StepStatus }).status;
            const done = stStatus === 'Verified' || stStatus === 'Red Flag';
            return (
              <button
                key={st.key}
                onClick={() => setIdx(i)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  i === idx ? 'bg-accent/15 text-slate-900' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  done ? 'bg-ok text-slate-900' : i === idx ? 'bg-accent text-slate-900' : 'bg-slate-200 text-slate-600'
                }`}>
                  {done ? <Check size={13} /> : st.n}
                </span>
                <span className="truncate">{st.title}</span>
              </button>
            );
          })}
        </div>

        {/* step body */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {t('step_of', { n: step.n })}
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900">{step.title}</h2>
                <p className="text-sm text-slate-500">{step.desc}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <StepChip status={slice.status} />
                <StepStatusSelect value={slice.status} onChange={setStatus} />
              </div>
            </div>
            {step.render(project)}
          </div>

          <div className="flex justify-between">
            <button className="btn-ghost" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
              <ChevronLeft size={16} /> {t('previous')}
            </button>
            {idx < STEPS.length - 1 ? (
              <button className="btn-primary" onClick={() => setIdx((i) => Math.min(STEPS.length - 1, i + 1))}>
                {t('next')} <ChevronRight size={16} />
              </button>
            ) : (
              <button className="btn-primary" onClick={() => go('decision')}>
                {t('view_report')} <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
      <PrintFooter />
    </div>
  );
}
