import { useState, useRef } from 'react';
import { Plus, RotateCcw, ExternalLink, Upload, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { uid, OFFICIAL_LINKS } from '../data/mockData';
import { Field, Alert } from '../components/UI';
import { CityLinks } from '../types';
import { PageHeader, PrintHeader, PrintFooter } from '../components/TopBar';
import { useI18n } from '../i18n';

export function Settings() {
  const { links, addLink, updateLink, company, setCompany, resetData } = useApp();
  const { t, lang } = useI18n();
  const logoRef = useRef<HTMLInputElement>(null);
  const logo2Ref = useRef<HTMLInputElement>(null);

  const onLogo = (which: 'logo' | 'logo2', file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCompany((c) => ({ ...c, [which]: reader.result as string }));
    reader.readAsDataURL(file);
  };
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<Omit<CityLinks, 'id'>>({
    city: '', county: '', zoningUrl: '', gisUrl: '', appraisalUrl: '',
    permitUrl: '', floodplainUrl: '', pavementUrl: '', notes: '',
  });

  const save = () => {
    if (!draft.city.trim()) return;
    addLink({ id: uid(), ...draft });
    setAdding(false);
    setDraft({ city: '', county: '', zoningUrl: '', gisUrl: '', appraisalUrl: '', permitUrl: '', floodplainUrl: '', pavementUrl: '', notes: '' });
  };

  return (
    <div className="space-y-6">
      <PrintHeader />
      <PageHeader
        title={t('nav_settings')}
        subtitle={lang==='es'?'Marca, enlaces de ciudad/condado y datos':'Branding, city/county links & app data'}
        actions={<button className="btn-ghost" onClick={() => { if (confirm(lang==='es'?'¿Restablecer todos los datos demo?':'Reset all data to seeded demo projects?')) resetData(); }}><RotateCcw size={15} /> {t('reset_demo')}</button>}
      />

      {/* Company Branding */}
      <div className="card p-5">
        <h2 className="mb-4 flex items-center gap-2 font-display font-semibold text-slate-900"><Building2 size={18} className="text-accent" /> {t('company_branding')}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label={t('company_name')}><input className="input" value={company.name} onChange={(e) => setCompany((c) => ({ ...c, name: e.target.value }))} /></Field>
          <Field label={t('company_website')}><input className="input" value={company.website} onChange={(e) => setCompany((c) => ({ ...c, website: e.target.value }))} /></Field>
          <Field label={t('company_address')}><input className="input" value={company.address} onChange={(e) => setCompany((c) => ({ ...c, address: e.target.value }))} /></Field>
          <Field label={t('company_phone')}><input className="input" value={company.phone} onChange={(e) => setCompany((c) => ({ ...c, phone: e.target.value }))} /></Field>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <p className="label">{t('company_logo')}</p>
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                {company.logo ? <img src={company.logo} alt="logo" className="h-full w-full object-cover" /> : <Building2 size={22} className="text-slate-300" />}
              </div>
              <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={(e) => onLogo('logo', e.target.files?.[0])} />
              <button className="btn-ghost" onClick={() => logoRef.current?.click()}><Upload size={15} /> {t('upload_logo')}</button>
              {company.logo && <button className="btn-ghost !text-danger" onClick={() => setCompany((c) => ({ ...c, logo: '' }))}>✕</button>}
            </div>
          </div>
          <div>
            <p className="label">{t('company_logo2')}</p>
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                {company.logo2 ? <img src={company.logo2} alt="logo2" className="h-full w-full object-cover" /> : <Building2 size={22} className="text-slate-300" />}
              </div>
              <input ref={logo2Ref} type="file" accept="image/*" className="hidden" onChange={(e) => onLogo('logo2', e.target.files?.[0])} />
              <button className="btn-ghost" onClick={() => logo2Ref.current?.click()}><Upload size={15} /> {t('upload_logo')}</button>
              {company.logo2 && <button className="btn-ghost !text-danger" onClick={() => setCompany((c) => ({ ...c, logo2: '' }))}>✕</button>}
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">{lang==='es'?'Estos elementos aparecen automáticamente en reportes impresos, exportaciones PDF y resúmenes ejecutivos.':'These elements automatically appear in printed reports, PDF exports and executive summaries.'}</p>
      </div>

      <div className="card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display font-semibold text-slate-900">{lang==='es'?'Conjuntos de Enlaces de Ciudad/Condado':'City / County Link Sets'}</h2>
          <button className="btn-primary" onClick={() => setAdding((v) => !v)}><Plus size={14} /> {lang==='es'?'Agregar Ciudad':'Add City'}</button>
        </div>

        {adding && (
          <div className="mb-5 grid grid-cols-1 gap-3 rounded-xl border border-accent/20 bg-accent/5 p-4 md:grid-cols-2">
            <Field label="City Name"><input className="input" value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} /></Field>
            <Field label="County"><input className="input" value={draft.county} onChange={(e) => setDraft({ ...draft, county: e.target.value })} /></Field>
            <Field label="Zoning URL"><input className="input" value={draft.zoningUrl} onChange={(e) => setDraft({ ...draft, zoningUrl: e.target.value })} /></Field>
            <Field label="GIS URL"><input className="input" value={draft.gisUrl} onChange={(e) => setDraft({ ...draft, gisUrl: e.target.value })} /></Field>
            <Field label="Appraisal District URL"><input className="input" value={draft.appraisalUrl} onChange={(e) => setDraft({ ...draft, appraisalUrl: e.target.value })} /></Field>
            <Field label="Permit Office URL"><input className="input" value={draft.permitUrl} onChange={(e) => setDraft({ ...draft, permitUrl: e.target.value })} /></Field>
            <Field label="Floodplain URL"><input className="input" value={draft.floodplainUrl} onChange={(e) => setDraft({ ...draft, floodplainUrl: e.target.value })} /></Field>
            <Field label="Pavement URL"><input className="input" value={draft.pavementUrl} onChange={(e) => setDraft({ ...draft, pavementUrl: e.target.value })} /></Field>
            <div className="md:col-span-2"><Field label="Notes"><textarea className="input min-h-[50px]" value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} /></Field></div>
            <div className="md:col-span-2"><button className="btn-primary" onClick={save}>Save City</button></div>
          </div>
        )}

        <div className="space-y-3">
          {links.map((l) => (
            <div key={l.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">{l.city} <span className="text-sm font-normal text-slate-500">· {l.county}</span></p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  ['Zoning', l.zoningUrl], ['GIS', l.gisUrl], ['Appraisal', l.appraisalUrl],
                  ['Permit', l.permitUrl], ['Floodplain', l.floodplainUrl], ['Pavement', l.pavementUrl],
                ].filter(([, u]) => u).map(([label, url]) => (
                  <a key={label} href={url as string} target="_blank" rel="noreferrer" className="chip bg-accent/10 text-accent hover:bg-accent/20">{label} ↗</a>
                ))}
              </div>
              {l.notes && <p className="mt-2 text-xs text-slate-500">{l.notes}</p>}
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="mb-3 font-display font-semibold text-slate-900">{lang==='es'?'Enlaces Oficiales de Referencia':'Official Reference Links'}</h2>
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {OFFICIAL_LINKS.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-accent">
              <span className="truncate">{l.label}</span><ExternalLink size={13} className="shrink-0 text-slate-500" />
            </a>
          ))}
        </div>
      </div>

      <Alert tone="info">{lang==='es'?'Los proyectos se guardan automáticamente en el localStorage del navegador y persisten entre sesiones en este dispositivo.':"Projects are saved automatically to your browser's localStorage. They persist between sessions on this device."}</Alert>
      <PrintFooter />
    </div>
  );
}
