import { ReactNode, useState } from 'react';
import { Info } from 'lucide-react';
import { Light, ProjectStatus, Recommendation, StepStatus } from '../types';
import { lightColor, recColor } from '../utils/calculations';

// ---------- Traffic light dot ----------
export function TrafficDot({ light, size = 14 }: { light: Light; size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        background: lightColor[light],
        boxShadow: `0 0 12px ${lightColor[light]}aa`,
      }}
      className="inline-block rounded-full"
    />
  );
}

// ---------- Status chip ----------
const statusStyles: Record<ProjectStatus, string> = {
  Draft: 'bg-slate-100 text-slate-600',
  'In Review': 'bg-blue-50 text-blue-700',
  'Needs City Visit': 'bg-amber-50 text-amber-700',
  Approved: 'bg-emerald-50 text-emerald-700',
  Rejected: 'bg-red-50 text-red-700',
};

export function StatusChip({ status }: { status: ProjectStatus }) {
  return <span className={`chip ${statusStyles[status]}`}>{status}</span>;
}

const stepStyles: Record<StepStatus, string> = {
  'Not Started': 'bg-slate-100 text-slate-500',
  'In Progress': 'bg-blue-50 text-blue-700',
  Verified: 'bg-emerald-50 text-emerald-700',
  'Red Flag': 'bg-red-50 text-red-700',
  'Needs City Visit': 'bg-amber-50 text-amber-700',
};

export function StepChip({ status }: { status: StepStatus }) {
  return <span className={`chip ${stepStyles[status]}`}>{status}</span>;
}

export function RecBadge({ rec, large }: { rec: Recommendation; large?: boolean }) {
  return (
    <span
      className={`chip font-bold tracking-wide ${large ? 'text-base px-4 py-1.5' : ''}`}
      style={{ background: `${recColor[rec]}22`, color: recColor[rec] }}
    >
      {rec}
    </span>
  );
}

// ---------- Stat card ----------
export function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: ReactNode;
  sub?: string;
  accent?: string;
}) {
  return (
    <div className="card p-5 animate-rise">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p
        className="mt-2 font-display text-2xl font-bold"
        style={{ color: accent || '#0f172a' }}
      >
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
    </div>
  );
}

// ---------- Circular score ----------
export function ScoreRing({
  score,
  light,
  size = 120,
}: {
  score: number;
  light: Light;
  size?: number;
}) {
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const dash = (score / 100) * c;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#e2e8f0" strokeWidth={9} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={lightColor[light]}
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold" style={{ color: lightColor[light] }}>
          {Math.round(score)}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-slate-500">score</span>
      </div>
    </div>
  );
}

// ---------- Horizontal bar score ----------
export function BarScore({ label, value }: { label: string; value: number }) {
  const color = value >= 75 ? '#22c55e' : value >= 55 ? '#f59e0b' : '#ef4444';
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-500">{label}</span>
        <span className="font-mono font-semibold" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${value}%`, background: color, transition: 'width 0.5s ease' }}
        />
      </div>
    </div>
  );
}

// ---------- Progress bar ----------
export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-accent to-ok"
        style={{ width: `${value}%`, transition: 'width 0.4s ease' }}
      />
    </div>
  );
}

// ---------- Toggle ----------
export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 text-sm text-slate-700"
    >
      <span
        className={`relative h-5 w-9 rounded-full transition ${
          checked ? 'bg-accent' : 'bg-slate-200'
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${
            checked ? 'left-4' : 'left-0.5'
          }`}
        />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}

// ---------- Tooltip ----------
export function Tooltip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="text-slate-500 hover:text-accent"
      >
        <Info size={14} />
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 z-30 mb-2 w-52 -translate-x-1/2 rounded-lg bg-slate-200 px-3 py-2 text-xs text-slate-700 shadow-card">
          {text}
        </span>
      )}
    </span>
  );
}

// ---------- Field wrapper ----------
export function Field({
  label,
  tip,
  children,
}: {
  label: string;
  tip?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <span className="label">{label}</span>
        {tip && <Tooltip text={tip} />}
      </div>
      {children}
    </div>
  );
}

// ---------- Alert banner ----------
export function Alert({
  tone,
  children,
}: {
  tone: 'danger' | 'warn' | 'info' | 'ok';
  children: ReactNode;
}) {
  const map = {
    danger: 'bg-danger/10 border-danger/30 text-danger',
    warn: 'bg-warn/10 border-warn/30 text-warn',
    info: 'bg-accent/10 border-accent/30 text-accent',
    ok: 'bg-ok/10 border-ok/30 text-ok',
  };
  return (
    <div className={`rounded-lg border px-3 py-2 text-sm ${map[tone]}`}>{children}</div>
  );
}
