import { Printer, Globe } from 'lucide-react';
import { ReactNode } from 'react';
import { useI18n } from '../i18n';
import { useApp } from '../context/AppContext';

export function doPrint() {
  window.print();
}

// Page header bar: title + subtitle on the left, actions + language + print on the right.
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  const { lang, setLang, t } = useI18n();

  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-4 no-print">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        {actions}
        <div className="flex items-center rounded-lg border border-slate-300 bg-white p-0.5">
          <button
            onClick={() => setLang('en')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${lang === 'en' ? 'bg-accent text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            🇺🇸 EN
          </button>
          <button
            onClick={() => setLang('es')}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${lang === 'es' ? 'bg-accent text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            🇪🇸 ES
          </button>
        </div>
        <button className="btn-ghost" onClick={doPrint} title={t('print')}>
          <Printer size={16} /> {t('print')}
        </button>
      </div>
    </header>
  );
}

// Printed letterhead: only visible when printing. Pulls company branding.
export function PrintHeader({ projectName }: { projectName?: string }) {
  const { company } = useApp();
  const { t } = useI18n();
  const date = new Date().toLocaleDateString();
  return (
    <div className="print-only mb-4 border-b-2 border-slate-800 pb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {company.logo && <img src={company.logo} alt="" style={{ height: 40 }} />}
          <div>
            <p style={{ fontWeight: 800, fontSize: 16 }}>{company.name || t('brand_name')}</p>
            <p style={{ fontSize: 11, color: '#444' }}>
              {company.address} {company.phone && `· ${company.phone}`} {company.website && `· ${company.website}`}
            </p>
          </div>
        </div>
        {company.logo2 && <img src={company.logo2} alt="" style={{ height: 36 }} />}
      </div>
      {projectName && <p style={{ marginTop: 6, fontWeight: 600 }}>{projectName}</p>}
      <p style={{ fontSize: 11, color: '#555' }}>{t('generated_on')}: {date}</p>
    </div>
  );
}

export function PrintFooter() {
  const { company } = useApp();
  const { t } = useI18n();
  return (
    <div className="print-only mt-6 border-t border-slate-300 pt-2" style={{ fontSize: 10, color: '#666' }}>
      {t('prepared_by')} {company.name || t('brand_name')} · {company.website} — {t('brand_name')} {t('brand_full')}
    </div>
  );
}
