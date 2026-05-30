import { Download, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useI18n } from '../i18n';
import { PageHeader, PrintHeader, PrintFooter, doPrint } from '../components/TopBar';
import { Step13 } from '../components/wizard/Step13';

export function DecisionPage() {
  const { projects, activeId } = useApp();
  const { t, lang } = useI18n();
  const project = projects.find((p) => p.id === activeId);
  if (!project) return null;

  const exportPackage = () => {
    alert(
      t('export_package') +
        '\n\n' +
        (lang === 'es'
          ? 'El paquete incluye: mapas, fotos, documentos, análisis financiero, notas de ciudad, resultados de due diligence y recomendación final. Usa el diálogo de impresión para guardar como PDF.'
          : 'Package includes: maps, photos, documents, financial analysis, city notes, due diligence results and final recommendation. Use the print dialog to save as PDF.')
    );
    doPrint();
  };

  return (
    <div className="space-y-5">
      <PrintHeader projectName={project.address} />
      <PageHeader
        title={t('nav_decision')}
        subtitle={project.address}
        actions={
          <>
            <button className="btn-ghost" onClick={doPrint}><FileText size={16} /> {t('generate_pdf')}</button>
            <button className="btn-primary" onClick={exportPackage}><Download size={16} /> {t('export_package')}</button>
          </>
        }
      />
      <Step13 project={project} />
      <PrintFooter />
    </div>
  );
}
