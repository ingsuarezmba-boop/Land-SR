import { useState } from 'react';
import { Rocket } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { newProject } from '../data/mockData';
import { BuildType } from '../types';
import { Route } from '../components/Sidebar';
import { Field } from '../components/UI';
import { PageHeader } from '../components/TopBar';
import { useI18n } from '../i18n';

export function CreateProject({ go }: { go: (r: Route, id?: string) => void }) {
  const { addProject, setActiveId } = useApp();
  const { t } = useI18n();
  const [f, setF] = useState({
    address: '',
    city: 'Dallas',
    county: 'Dallas County',
    state: 'TX',
    zip: '',
    parcelId: '',
    askingPrice: 0,
    buildType: 'Single Family' as BuildType,
    expectedArv: 0,
    expectedSqft: 0,
    expectedCostPerSqft: 118,
    notes: '',
  });

  const set = (k: keyof typeof f, v: any) => setF((p) => ({ ...p, [k]: v }));

  const start = () => {
    if (!f.address.trim()) {
      alert('Property address is required.');
      return;
    }
    const p = newProject({
      ...f,
      status: 'Draft',
    });
    // seed DD step inputs from the form
    p.dd.step1.address = f.address;
    p.dd.step1.parcelId = f.parcelId;
    p.dd.step2.intendedUse = f.buildType + ' Residence';
    p.dd.step10.arv = f.expectedArv;
    p.dd.step10.lotCost = f.askingPrice;
    p.dd.step10.livingSqft = f.expectedSqft;
    p.dd.step10.costPerSqft = f.expectedCostPerSqft;
    addProject(p);
    setActiveId(p.id);
    go('wizard', p.id);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title={t('create_title')} subtitle={t('create_sub')} />

      <div className="card space-y-5 p-6">
        <Field label={t('f_address')}>
          <input
            className="input"
            placeholder="e.g. 6203 Kim Rock"
            value={f.address}
            onChange={(e) => set('address', e.target.value)}
          />
        </Field>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Field label={t('f_city')}>
            <input className="input" value={f.city} onChange={(e) => set('city', e.target.value)} />
          </Field>
          <Field label={t('f_county')}>
            <input className="input" value={f.county} onChange={(e) => set('county', e.target.value)} />
          </Field>
          <Field label={t('f_state')}>
            <input className="input" value={f.state} onChange={(e) => set('state', e.target.value)} />
          </Field>
          <Field label={t('f_zip')}>
            <input className="input" value={f.zip} onChange={(e) => set('zip', e.target.value)} />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label={t('f_parcel')}>
            <input
              className="input"
              value={f.parcelId}
              onChange={(e) => set('parcelId', e.target.value)}
            />
          </Field>
          <Field label={t('f_asking')}>
            <input
              type="number"
              className="input"
              value={f.askingPrice || ''}
              onChange={(e) => set('askingPrice', +e.target.value)}
            />
          </Field>
        </div>

        <Field label={t('f_buildtype')}>
          <select
            className="input"
            value={f.buildType}
            onChange={(e) => set('buildType', e.target.value as BuildType)}
          >
            <option>Single Family</option>
            <option>Duplex</option>
            <option>Townhome</option>
            <option>Multifamily</option>
          </select>
        </Field>

        <div className="grid grid-cols-3 gap-4">
          <Field label={t('f_arv')}>
            <input
              type="number"
              className="input"
              value={f.expectedArv || ''}
              onChange={(e) => set('expectedArv', +e.target.value)}
            />
          </Field>
          <Field label={t('f_sqft')}>
            <input
              type="number"
              className="input"
              value={f.expectedSqft || ''}
              onChange={(e) => set('expectedSqft', +e.target.value)}
            />
          </Field>
          <Field label={t('f_cps')}>
            <input
              type="number"
              className="input"
              value={f.expectedCostPerSqft || ''}
              onChange={(e) => set('expectedCostPerSqft', +e.target.value)}
            />
          </Field>
        </div>

        <Field label={t('f_notes')}>
          <textarea
            className="input min-h-[80px]"
            value={f.notes}
            onChange={(e) => set('notes', e.target.value)}
          />
        </Field>

        <button className="btn-primary w-full" onClick={start}>
          <Rocket size={16} /> {t('start_dd')}
        </button>
      </div>
    </div>
  );
}
