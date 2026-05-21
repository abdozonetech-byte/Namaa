import { motion } from 'motion/react';
import { ndEase } from '../utils/motionConfig.js';
import { stages } from '../data/stages.js';
import { t } from '../utils/text.js';
import { ui } from '../utils/dashboardI18n.js';
import { NamaaAvatar } from './NamaaAvatar.jsx';

const copy = {
  fr: {
    label: 'STATISTIQUES DU WORKSPACE',
    title: 'Système de projet préparé',
    subtitle: 'Une vue claire pour suivre le brief, la progression et les espaces prêts pour les prochaines étapes.',
    tabs: ['Étapes', 'Flux', 'Prêt'],
    flow: ['Brief', 'Factory', 'Dashboard', 'Review'],
    metrics: [
      { value: '06', label: 'Étapes' },
      { value: '100%', label: 'Structure' },
      { value: 'Prêt', label: 'Workspace' }
    ],
    live: 'Pipeline projet'
  },
  ar: {
    label: 'إحصائيات مساحة العمل',
    title: 'نظام المشروع الجاهز',
    subtitle: 'قاعدة بصرية منظمة لتتبع الموجز، المراحل، والمساحات الجاهزة للمحتوى القادم.',
    tabs: ['المراحل', 'التدفق', 'جاهز'],
    flow: ['الموجز', 'المصنع', 'الداشبورد', 'المراجعة'],
    metrics: [
      { value: '06', label: 'مساحات' },
      { value: '100%', label: 'الهيكلة' },
      { value: 'جاهز', label: 'المساحة' }
    ],
    live: 'مسار المشروع'
  },
  en: {
    label: 'WORKSPACE STATISTICS',
    title: 'Prepared Project System',
    subtitle: 'A clean visual base to track the brief, stages, and future content slots.',
    tabs: ['Stages', 'Flow', 'Ready'],
    flow: ['Brief', 'Factory', 'Dashboard', 'Review'],
    metrics: [
      { value: '06', label: 'Spaces' },
      { value: '100%', label: 'Structure' },
      { value: 'Ready', label: 'Workspace' }
    ],
    live: 'Project pipeline'
  }
};

export function WorkspaceStats({ lang, project, activeStage, reducedMotion = false }) {
  const text = copy[lang] || copy.fr;
  const globalCopy = ui(lang);

  return (
    <article className="nd-stats-card nd-premium-stats">
      <div className="nd-stats-head">
        <div className="nd-stats-titlebox">
          <p className="nd-eyebrow">{text.label}</p>
          <h2>{text.title}</h2>
          <p className="nd-stats-subtitle">{text.subtitle}</p>
        </div>
        <div className="nd-stats-tabs" aria-label={globalCopy.aria.workspaceViews}>
          {text.tabs.map((tab, index) => <span key={tab} className={index === 2 ? 'is-selected' : ''}>{tab}</span>)}
        </div>
      </div>

      <div className="nd-stats-metrics" aria-label={globalCopy.aria.metrics}>
        {text.metrics.map((metric) => (
          <motion.div
            key={metric.label}
            className="nd-stats-metric"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: ndEase }}
          >
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="nd-project-snapshot nd-project-snapshot-avatar" aria-label={globalCopy.aria.snapshot}>
        <NamaaAvatar size="xs" className="nd-snapshot-avatar" animated={false} />
        <span>{project?.projectName}</span>
        <span>{project?.category}</span>
        <span>{project?.market}</span>
      </div>

      <div className="nd-stage-pills nd-stage-pills-pro">
        {stages.slice(1).map((stage, index) => (
          <motion.span
            key={stage.id}
            layout
            className={activeStage === stage.id || (activeStage === 'overview' && index === 0) ? 'is-active' : ''}
          >
            <b>{stage.number}</b>{t(stage.label, lang)}
          </motion.span>
        ))}
      </div>

      <div className="nd-chart-wrap nd-chart-pro" aria-hidden="true">
        <div className="nd-chart-label">{text.live}</div>
        <svg viewBox="0 0 760 260" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ndLine" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#f4d873" />
              <stop offset="0.55" stopColor="#ffd980" />
              <stop offset="1" stopColor="#6fe9ff" />
            </linearGradient>
            <linearGradient id="ndFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#f4d873" stopOpacity="0.25" />
              <stop offset="1" stopColor="#6fe9ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="nd-chart-fill" d="M20 210 C120 120 180 190 270 126 C360 62 445 158 536 92 C628 28 680 92 740 48 L740 240 L20 240 Z" />
          <path className="nd-chart-dash" d="M20 172 C136 105 206 164 292 108 C392 44 474 132 570 72 C650 28 690 62 740 35" />
          <motion.path
            className="nd-chart-line"
            d="M20 210 C120 120 180 190 270 126 C360 62 445 158 536 92 C628 28 680 92 740 48"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0.01 : 1.15, ease: ndEase }}
          />
          {[20, 270, 536, 740].map((x, i) => <circle key={x} className="nd-chart-dot" cx={x} cy={[210, 126, 92, 48][i]} r="6" />)}
        </svg>
      </div>

      <div className="nd-flow-labels nd-flow-labels-pro">
        {text.flow.map((item, index) => <span key={item}><i>{`0${index + 1}`}</i>{item}</span>)}
      </div>
    </article>
  );
}
