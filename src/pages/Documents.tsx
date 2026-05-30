import { useState } from 'react';
import { Plus, Trash2, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { uid } from '../data/mockData';
import { Field } from '../components/UI';
import { EvidenceFile } from '../types';
import { PageHeader, PrintHeader, PrintFooter } from '../components/TopBar';
import { useI18n } from '../i18n';

const DOC_TYPES = [
  'Survey', 'Topographic Survey', 'Title Commitment', 'Deed Restrictions', 'HOA Documents',
  'Plat', 'Replat Application', 'Zoning Screenshot', 'GIS Screenshot', 'Comps Report',
  'Construction Budget', 'Lender Quote', 'City Notes', 'Site Visit Photos',
];

export function Documents() {
  const { projects, activeId, updateProject } = useApp();
  const { t, lang } = useI18n();
  const p = projects.find((x) => x.id === activeId);
  const [draft, setDraft] = useState({ name: '', type: DOC_TYPES[0], status: 'Pending', notes: '' });
  if (!p) return null;

  const add = () => {
    if (!draft.name.trim()) return;
    const doc: EvidenceFile = { id: uid(), uploadDate: new Date().toISOString().slice(0, 10), ...draft };
    updateProject(p.id, (pr) => ({ ...pr, documents: [...pr.documents, doc] }));
    setDraft({ name: '', type: DOC_TYPES[0], status: 'Pending', notes: '' });
  };
  const remove = (id: string) =>
    updateProject(p.id, (pr) => ({ ...pr, documents: pr.documents.filter((d) => d.id !== id) }));

  return (
    <div className="space-y-5">
      <PrintHeader projectName={p.address} />
      <PageHeader title={t('nav_documents')} subtitle={p.address} />

      <div className="card p-5">
        <p className="mb-3 text-sm font-semibold text-slate-900">{lang==='es'?'Agregar Documento':'Add Document'}</p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <Field label="Name"><input className="input" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field>
          <Field label="Type">
            <select className="input" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })}>
              {DOC_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select className="input" value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
              <option>Pending</option><option>Received</option><option>Verified</option><option>Issue</option>
            </select>
          </Field>
          <Field label="Notes"><input className="input" value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} /></Field>
        </div>
        <button className="mt-3 btn-primary" onClick={add}><Plus size={14} /> Add</button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Upload Date</th><th className="px-4 py-3">Notes</th><th></th></tr>
          </thead>
          <tbody>
            {p.documents.map((d) => (
              <tr key={d.id} className="border-t border-slate-200">
                <td className="px-4 py-3"><span className="flex items-center gap-2 text-slate-900"><FileText size={15} className="text-accent" />{d.name}</span></td>
                <td className="px-4 py-3 text-slate-600">{d.type}</td>
                <td className="px-4 py-3"><span className="chip bg-accent/15 text-accent">{d.status}</span></td>
                <td className="px-4 py-3 text-slate-500">{d.uploadDate}</td>
                <td className="px-4 py-3 text-slate-500">{d.notes}</td>
                <td className="px-4 py-3 text-right"><button onClick={() => remove(d.id)} className="text-slate-500 hover:text-danger"><Trash2 size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {p.documents.length === 0 && <p className="py-10 text-center text-sm text-slate-500">{lang==='es'?'Aún no hay documentos guardados.':'No documents saved yet.'}</p>}
      </div>
      <PrintFooter />
    </div>
  );
}
