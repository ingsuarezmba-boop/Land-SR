import { DueDiligence, Project, StepStatus } from '../../types';
import { useApp } from '../../context/AppContext';

export type DDKey = keyof DueDiligence;

// Hook returning the current step slice + a typed setter that writes back to the project
export function useStep<K extends DDKey>(project: Project, key: K) {
  const { updateProject } = useApp();
  const slice = project.dd[key];

  const setSlice = (patch: Partial<DueDiligence[K]>) => {
    updateProject(project.id, (p) => ({
      ...p,
      dd: { ...p.dd, [key]: { ...p.dd[key], ...patch } },
    }));
  };

  return [slice, setSlice] as const;
}

export const STEP_STATUSES: StepStatus[] = [
  'Not Started',
  'In Progress',
  'Verified',
  'Red Flag',
  'Needs City Visit',
];

export function StepStatusSelect({
  value,
  onChange,
}: {
  value: StepStatus;
  onChange: (s: StepStatus) => void;
}) {
  return (
    <select
      className="input max-w-[200px]"
      value={value}
      onChange={(e) => onChange(e.target.value as StepStatus)}
    >
      {STEP_STATUSES.map((s) => (
        <option key={s}>{s}</option>
      ))}
    </select>
  );
}

// Returns how "complete" a step is for progress tracking
export function stepProgress(dd: DueDiligence): number {
  const statuses = [
    dd.step1.status,
    dd.step2.status,
    dd.step3.status,
    dd.step4.status,
    dd.step5.status,
    dd.step6.status,
    dd.step7.status,
    dd.step8.status,
    dd.step9.status,
    dd.step10.status,
    dd.step11.status,
    dd.step13.status,
  ];
  const done = statuses.filter((s) => s === 'Verified' || s === 'Red Flag').length;
  return Math.round((done / statuses.length) * 100);
}
