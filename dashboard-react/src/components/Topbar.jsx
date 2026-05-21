import { ui } from '../utils/dashboardI18n.js';

const labels = {
  fr: { workspace: 'Espace projet Namaa', exit: 'Quitter', saved: 'Résultat sauvegardé', draft: 'Brief préparé', category: 'Catégorie du projet', market: 'Marché', language: 'Langue de sortie' },
  ar: { workspace: 'مساحة مشروع نماء', exit: 'الخروج من لوحة المشروع', saved: 'النتيجة محفوظة', draft: 'الموجز جاهز', category: 'مجال المشروع', market: 'السوق', language: 'لغة المخرجات' },
  en: { workspace: 'Namaa Project Workspace', exit: 'Exit', saved: 'Saved result', draft: 'Brief prepared', category: 'Project category', market: 'Market', language: 'Output language' }
};

function flagDashboardExit(){ try { sessionStorage.setItem('namaa_show_saved_project_prompt', '1'); } catch {} }

export function Topbar({ project }) {
  const copy = labels[project.lang] || labels.fr;
  const globalCopy = ui(project.lang);
  const statusLabel = project.isReady ? copy.saved : copy.draft;

  return (
    <header className="nd-topbar nd-topbar-pro">
      <div className="nd-title-block">
        <p className="nd-eyebrow">{copy.workspace}</p>
        <h1>{project.projectName}</h1>
      </div>

      <div className="nd-meta" aria-label={globalCopy.aria.metadata}>
        <span title={copy.category}>{project.category}</span>
        <span title={copy.market}>{project.market}</span>
        <span title={copy.language}>{project.languageLabel}</span>
        <span className="nd-status-dot">{statusLabel}</span>
        <a className="nd-exit" href="index.html" onClick={flagDashboardExit}>{copy.exit}</a>
      </div>
    </header>
  );
}
