import { Project } from '../../types';
import { Field } from '../UI';
import { useStep } from './stepHelpers';
import { money, pct, scenario, underwrite, costVariance, dealGrade, calculateFeasibilityScore } from '../../utils/calculations';
import { useI18n } from '../../i18n';

export function Step10({ project }: { project: Project }) {
  const [s, set] = useStep(project, 'step10');
  const { lang } = useI18n();
  const uw = underwrite(s);
  const variance = costVariance(s);
  const score = calculateFeasibilityScore(project).score;
  const grade = dealGrade(uw.margin, score);
  const gradeColor = grade === 'A+' || grade === 'A' ? '#16a34a' : grade === 'B' ? '#2563eb' : grade === 'C' ? '#d97706' : '#dc2626';

  const num = (k: keyof typeof s, label: string) => (
    <Field label={label}>
      <input type="number" className="input" value={(s[k] as number) || ''} onChange={(e) => set({ [k]: +e.target.value } as any)} />
    </Field>
  );

  const light = uw.netProfit >= s.targetProfit && uw.margin >= 12 ? 'ok' : uw.netProfit > 0 ? 'warn' : 'danger';
  const lightColor = light === 'ok' ? '#22c55e' : light === 'warn' ? '#f59e0b' : '#ef4444';
  const verdict = light === 'ok' ? 'I Would' : light === 'warn' ? 'Below Target' : "I Wouldn't";

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <Section title={lang==='es'?'Ingresos y Terreno':'Revenue & Lot'}>
          {num('arv', 'ARV')}
          {num('lotCost', 'Lot Cost')}
        </Section>
        <Section title={lang==='es'?'Construcción':'Construction'}>
          {num('livingSqft', lang==='es'?'Pies² Habitables':'Living Sqft')}
          {num('marketCostPerSqft', lang==='es'?'Costo Mercado /SF':'Market Cost /SF')}
          {num('actualCostPerSqft', lang==='es'?'Costo Real /SF (puja)':'Actual Cost /SF (bid)')}
          {num('costPerSqft', lang==='es'?'Costo Base /SF':'Base Cost /SF')}
          {num('contingencyPct', lang==='es'?'Contingencia %':'Contingency %')}
        </Section>
        <div className="card p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-accent">{lang==='es'?'Inteligencia de Costo':'Cost Intelligence'}</p>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div><p className="text-[10px] uppercase text-slate-400">{lang==='es'?'Mercado':'Market'}</p><p className="font-mono font-bold text-slate-900">${s.marketCostPerSqft}/SF</p></div>
            <div><p className="text-[10px] uppercase text-slate-400">{lang==='es'?'Real':'Actual'}</p><p className="font-mono font-bold text-slate-900">${s.actualCostPerSqft||'—'}/SF</p></div>
            <div><p className="text-[10px] uppercase text-slate-400">{lang==='es'?'Variación':'Variance'}</p><p className="font-mono font-bold" style={{color: variance>0?'#dc2626':variance<0?'#16a34a':'#475569'}}>{variance>0?'+':''}${variance}/SF</p></div>
          </div>
          <p className="mt-2 text-xs text-slate-500">{lang==='es'?'Variación = Costo Real − Costo de Mercado. Positivo = puja sobre el mercado.':'Variance = Actual − Market cost. Positive = bid above market.'}</p>
        </div>
        <Section title={lang==='es'?'Costos de Venta':'Sale Costs'}>
          {num('commissionPct', 'Realtor Commission %')}
          {num('closingCostPct', 'Closing Cost %')}
        </Section>
        <Section title={lang==='es'?'Costos Blandos':'Soft Costs'}>
          {num('softCostPct', lang==='es'?'Costos Blandos % (de costo duro)':'Soft Costs % (of hard cost)')}
          {num('holdingCost', 'Holding Cost')}
          {num('insurance', 'Insurance')}
          {num('taxes', 'Taxes')}
          {num('utilities', 'Utilities')}
          {num('permitFees', 'Permit Fees')}
          {num('platReplatCost', 'Plat/Replat Cost')}
          {num('floodRemediationCost', 'Floodplain Remediation')}
          {num('streetRepairCost', 'Street Repair')}
          {num('treeRemovalCost', 'Tree Removal')}
        </Section>
        <Section title={lang==='es'?'Financiamiento':'Financing'}>
          {num('loanAmount', lang==='es'?'Monto del Préstamo':'Loan Amount')}
          {num('financingPoints', lang==='es'?'Puntos %':'Financing Points %')}
          {num('financingCostPct', lang==='es'?'Costo Financiero % (supuesto)':'Financing Cost % (assumption)')}
          {num('interestRate', lang==='es'?'Tasa de Interés %':'Interest Rate %')}
          {num('loanTermMonths', lang==='es'?'Plazo (meses)':'Loan Term (months)')}
        </Section>
        <Section title={lang==='es'?'Objetivo':'Target'}>
          {num('targetProfit', lang==='es'?'Ganancia Neta Objetivo ($)':'Target Net Profit ($)')}
        </Section>
      </div>

      <div className="space-y-4">
        <div className="card sticky top-4 p-5" style={{ borderColor: `${lightColor}55` }}>
          <p className="text-xs uppercase tracking-wide text-slate-500">Net Profit</p>
          <p className="font-display text-3xl font-bold" style={{ color: lightColor }}>{money(uw.netProfit)}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-flex rounded-full px-3 py-1 text-sm font-bold" style={{ background: `${lightColor}22`, color: lightColor }}>{verdict}</span>
            <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-extrabold" style={{ background: `${gradeColor}1a`, color: gradeColor }}>{lang==='es'?'Grado':'Grade'} {grade}</span>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <Row label="Hard Construction Cost" value={money(uw.hardCost)} />
            <Row label="Contingency" value={money(uw.contingencyAmount)} />
            <Row label="Commission" value={money(uw.commission)} />
            <Row label="Closing Cost" value={money(uw.closingCost)} />
            <Row label="Soft Costs" value={money(uw.softCosts)} />
            <Row label="Financing Cost" value={money(uw.financingCost)} />
            <div className="my-2 border-t border-slate-200" />
            <Row label="Total Project Cost" value={money(uw.totalProjectCost)} strong />
            <Row label="Gross Profit" value={money(uw.grossProfit)} />
            <Row label="Profit Margin" value={pct(uw.margin)} />
            <Row label="ROI" value={pct(uw.roi)} />
            <Row label="Cash at Closing" value={money(uw.cashAtClosing)} />
            <Row label="Break-even Sale" value={money(uw.breakEven)} />
          </div>
        </div>

        <div className="card p-4">
          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500">Scenario Underwriting</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500">
                <th className="py-1">Case</th><th className="py-1 text-right">Net</th><th className="py-1 text-right">Margin</th>
              </tr>
            </thead>
            <tbody>
              {(['best', 'base', 'worst'] as const).map((k) => {
                const sc = scenario(s, k);
                const c = sc.netProfit >= 0 ? '#4ade80' : '#f87171';
                return (
                  <tr key={k} className="border-t border-slate-200">
                    <td className="py-1.5 capitalize text-slate-600">{k} case</td>
                    <td className="py-1.5 text-right font-mono" style={{ color: c }}>{money(sc.netProfit)}</td>
                    <td className="py-1.5 text-right font-mono text-slate-500">{pct(sc.margin)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-accent">{title}</p>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className={`font-mono ${strong ? 'font-bold text-slate-900' : 'text-slate-700'}`}>{value}</span>
    </div>
  );
}
