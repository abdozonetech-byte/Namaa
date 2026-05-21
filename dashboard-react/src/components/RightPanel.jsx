import { motion } from 'motion/react';
import { ndEase } from '../utils/motionConfig.js';
import { ui } from '../utils/dashboardI18n.js';
import { NamaaAvatar } from './NamaaAvatar.jsx';

const panelCopy = {
  fr: {
    header: 'Console projet',
    live: 'Workspace prêt',
    eyebrow: 'Résumé du workspace',
    status: 'Statut du projet',
    ready: 'Prêt',
    draft: 'Brief préparé',
    activeStage: 'Étape active',
    action: 'Prochaine action',
    actionText: 'Préparer le contenu premium de chaque étape.',
    review: 'Revue fondateur',
    reviewText: 'Elboubakry Abdessamad',
    export: 'Export PDF',
    exportText: 'Prévu pour une prochaine étape.',
    market: 'Marché',
    language: 'Langue',
    category: 'Domaine',
    statusNote: 'Espace sauvegardé et prêt à être enrichi.',
    founderNote: 'Zone réservée au retour stratégique.'
  },
  ar: {
    header: 'لوحة المشروع',
    live: 'المساحة جاهزة',
    eyebrow: 'ملخص مساحة العمل',
    status: 'حالة المشروع',
    ready: 'جاهز',
    draft: 'الموجز جاهز',
    activeStage: 'المرحلة الحالية',
    action: 'الخطوة التالية',
    actionText: 'تحضير المحتوى المتقدم لكل مرحلة.',
    review: 'مراجعة المؤسس',
    reviewText: 'Elboubakry Abdessamad',
    export: 'تصدير PDF',
    exportText: 'سيتم تفعيله في مرحلة لاحقة.',
    market: 'السوق',
    language: 'اللغة',
    category: 'المجال',
    statusNote: 'المساحة محفوظة وجاهزة للتطوير.',
    founderNote: 'مساحة مخصصة للمراجعة الاستراتيجية.'
  },
  en: {
    header: 'Project console',
    live: 'Workspace ready',
    eyebrow: 'Workspace summary',
    status: 'Project status',
    ready: 'Ready',
    draft: 'Brief ready',
    activeStage: 'Active stage',
    action: 'Next action',
    actionText: 'Prepare premium content for each stage.',
    review: 'Founder review',
    reviewText: 'Elboubakry Abdessamad',
    export: 'PDF Export',
    exportText: 'Available in a future upgrade.',
    market: 'Market',
    language: 'Language',
    category: 'Field',
    statusNote: 'Workspace saved and ready to be enriched.',
    founderNote: 'Reserved for strategic review.'
  }
};

const consoleItems = (copy, project, activeStageLabel) => [
  {
    id: 'status',
    tone: 'gold',
    label: copy.status,
    value: project.isReady ? copy.ready : copy.draft,
    note: copy.statusNote,
    meter: true,
    wide: true
  },
  { id: 'market', tone: 'cyan', label: copy.market, value: project.market },
  { id: 'language', tone: 'soft', label: copy.language, value: project.languageLabel },
  { id: 'stage', tone: 'cyan', label: copy.activeStage, value: activeStageLabel },
  { id: 'category', tone: 'soft', label: copy.category, value: project.category },
  { id: 'action', tone: 'gold', label: copy.action, value: copy.actionText, wide: true },
  { id: 'export', tone: 'soft', label: copy.export, value: copy.exportText },
  { id: 'founder', tone: 'avatar', label: copy.review, value: copy.reviewText, note: copy.founderNote, founder: true }
];

export function RightPanel({ project, activeStageLabel, activeStage }) {
  const copy = panelCopy[project.lang] || panelCopy.fr;
  const globalCopy = ui(project.lang);

  return (
    <motion.aside
      className="nd-right-panel nd-project-console-v32"
      aria-label={globalCopy.aria.rightPanel}
      key={`right-${activeStage}-${project.projectName}-${project.lang}`}
      initial={{ opacity: 0.9, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: ndEase }}
    >
      <div className="nd-console-header-v32">
        <div>
          <small>{copy.eyebrow}</small>
          <p>{copy.header}</p>
        </div>
        <span>{copy.live}</span>
      </div>

      <div className="nd-console-grid-v32">
        {consoleItems(copy, project, activeStageLabel).map((item, index) => (
          <motion.article
            key={`${activeStage}-${item.id}`}
            className={`nd-console-card-v32 nd-console-card-${item.tone}${item.wide ? ' is-wide' : ''}${item.founder ? ' is-founder' : ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.025, duration: 0.22, ease: ndEase }}
          >
            <div className="nd-console-label-row-v32">
              {item.founder && <NamaaAvatar size="xs" className="nd-console-avatar-v32" animated={false} />}
              <small>{item.label}</small>
            </div>
            <strong>{item.value}</strong>
            {item.meter && <div className="nd-meter nd-console-meter-v32"><i style={{ width: project.isReady ? '100%' : '62%' }} /></div>}
            {item.note && <p>{item.note}</p>}
          </motion.article>
        ))}
      </div>
    </motion.aside>
  );
}
