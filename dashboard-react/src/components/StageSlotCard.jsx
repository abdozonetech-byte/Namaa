import { motion } from 'motion/react';
import { t } from '../utils/text.js';
import { getCardVariants, ndEase } from '../utils/motionConfig.js';
import { ui } from '../utils/dashboardI18n.js';
import { NamaaAvatar } from './NamaaAvatar.jsx';
import { buildConceptOutput } from '../data/conceptOutput.js';

const conceptLabels = {
  fr: { score: 'Adéquation', risk: 'Risque clé', source: 'Base source', next: 'Actions immédiates' },
  ar: { score: 'الملاءمة', risk: 'الخطر الأساسي', source: 'أساس المصادر', next: 'خطوات فورية' },
  en: { score: 'Fit score', risk: 'Key risk', source: 'Source basis', next: 'Immediate actions' }
};

const liveCopy = {
  fr: { ready: 'Sauvegardé', field: 'Domaine', market: 'Marché', language: 'Langue', idea: 'Idée', noIdea: 'Brief prêt pour les prochaines étapes.' },
  ar: { ready: 'محفوظ', field: 'المجال', market: 'السوق', language: 'اللغة', idea: 'الفكرة', noIdea: 'الموجز جاهز للمراحل القادمة.' },
  en: { ready: 'Saved', field: 'Field', market: 'Market', language: 'Language', idea: 'Idea', noIdea: 'Brief ready for the next stages.' }
};

function SlotVisual({ type, lang = 'fr' }) {
  if (type === 'meter') {
    return <div className="nd-slot-meter"><i style={{ width: '68%' }} /><i style={{ width: '44%' }} /><i style={{ width: '82%' }} /></div>;
  }

  if (type === 'timeline') {
    return <div className="nd-slot-timeline"><span /><span /><span /><span /></div>;
  }

  if (type === 'tags' || type === 'channels') {
    return <div className="nd-slot-tags"><span /><span /><span /><span /></div>;
  }

  if (type === 'palette') {
    return <div className="nd-slot-palette"><span /><span /><span /><span /></div>;
  }

  if (type === 'logo') {
    return (
      <div className="nd-logo-system nd-logo-system-avatar">
        <NamaaAvatar size="sm" className="nd-slot-avatar-mark" label={lang === 'ar' ? 'رمز نماء' : 'Namaa avatar mark'} />
        <span /><span />
      </div>
    );
  }

  if (type === 'mockup' || type === 'device') {
    return <div className="nd-device-slot"><i /><b /><b /><b /></div>;
  }

  if (type === 'phone') {
    return <div className="nd-phone-slot"><i /><b /><b /></div>;
  }

  if (type === 'creative-board') {
    return <div className="nd-creative-slot"><span /><span /><span /><span /></div>;
  }

  if (type === 'brand') {
    return (
      <div className="nd-brand-slot nd-brand-slot-avatar">
        <NamaaAvatar size="xs" className="nd-brand-avatar-mark" label={lang === 'ar' ? 'هوية نماء' : 'Namaa identity avatar'} />
        <span /><span />
      </div>
    );
  }

  return (
    <div className="nd-skeleton-stack">
      <div className="nd-skeleton is-wide" />
      <div className="nd-skeleton" />
      <div className="nd-skeleton is-short" />
    </div>
  );
}



function ConceptList({ items = [], className = '', numbered = false }) {
  const Tag = numbered ? 'ol' : 'ul';
  return <Tag className={`nd-concept-list ${numbered ? 'is-numbered' : ''} ${className}`}>{items.map((point) => <li key={point}>{point}</li>)}</Tag>;
}

function ConceptMetricGrid({ metrics = [] }) {
  return (
    <div className="nd-ia-metrics">
      {metrics.map((metric) => (
        <div className="nd-ia-metric" key={`${metric.label}-${metric.value}`}>
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
          <small>{metric.note}</small>
        </div>
      ))}
    </div>
  );
}

function SourceStrip({ sources = [], lang }) {
  if (!sources.length) return null;
  const prefix = lang === 'ar' ? 'مصادر هذه المعلومة' : lang === 'en' ? 'Evidence for this insight' : 'Preuves de cette information';
  return (
    <div className="nd-evidence-strip is-compact" aria-label={prefix}>
      {sources.slice(0, 1).map((source) => (
        <span className="nd-evidence-chip" key={`${source.sectionId}-${source.id}`}>
          <i>{source.claimLabel}</i>
          <b>{source.name}</b>
          {source.reviewed && <em>{source.reviewed}</em>}
        </span>
      ))}
    </div>
  );
}


function clampChartValue(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(0, Math.min(100, Math.round(number)));
}

function ChartFrame({ title, caption, children, className = '' }) {
  return (
    <div className={`nd-chart-frame ${className}`}>
      <div className="nd-chart-frame-head">
        <span>{title}</span>
        {caption && <small>{caption}</small>}
      </div>
      {children}
    </div>
  );
}

function DonutGauge({ chart }) {
  if (!chart) return null;
  const score = clampChartValue(chart.score);
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;
  return (
    <ChartFrame title={chart.label} caption={chart.supportingLabel} className="nd-chart-donut-card">
      <div className="nd-donut-gauge" style={{ '--nd-score': score, '--nd-dash': dash, '--nd-circumference': circumference }}>
        <svg viewBox="0 0 112 112" role="img" aria-label={`${chart.label}: ${score}/100`}>
          <circle className="nd-donut-bg" cx="56" cy="56" r={radius} />
          <circle className="nd-donut-fill" cx="56" cy="56" r={radius} />
        </svg>
        <strong>{score}<small>/100</small></strong>
      </div>
    </ChartFrame>
  );
}

function SignalBars({ chart }) {
  if (!chart?.values?.length) return null;
  return (
    <ChartFrame title={chart.label || chart.values[0]?.label} caption={chart.sourceRequired ? 'Source-backed signal' : ''} className="nd-chart-signal-card">
      <div className="nd-signal-bars">
        {chart.values.slice(0, 4).map((item) => {
          const score = clampChartValue(item.value);
          return (
            <div className="nd-signal-row" key={item.key || item.label}>
              <span>{item.label}</span>
              <div className="nd-signal-track"><i style={{ width: `${score}%` }} /></div>
              <b>{score}</b>
            </div>
          );
        })}
      </div>
    </ChartFrame>
  );
}

function PressureMeter({ chart }) {
  if (!chart) return null;
  const score = clampChartValue(chart.score);
  return (
    <ChartFrame title={chart.label} caption={chart.approximationLabel} className="nd-chart-pressure-card">
      <div className="nd-pressure-meter" style={{ '--nd-pressure': `${score}%` }}>
        <div className="nd-pressure-track"><i /></div>
        <div className="nd-pressure-meta"><strong>{score}/100</strong><span>{chart.approximationLabel}</span></div>
      </div>
    </ChartFrame>
  );
}

function ChecklistMeter({ chart }) {
  if (!chart?.values?.length) return null;
  return (
    <ChartFrame title={chart.label || 'Readiness'} caption={chart.sourceRequired ? 'Evidence-based readiness' : ''} className="nd-chart-checklist-card">
      <div className="nd-checklist-meter">
        {chart.values.slice(0, 3).map((item) => {
          const score = clampChartValue(item.value);
          return (
            <div className="nd-check-item" key={item.key || item.label}>
              <span>{item.label}</span>
              <b>{score}%</b>
              <div><i style={{ width: `${score}%` }} /></div>
            </div>
          );
        })}
      </div>
    </ChartFrame>
  );
}

function SourceConfidenceMini({ chart }) {
  if (!chart) return null;
  const score = clampChartValue(chart.score);
  return (
    <div className="nd-source-confidence-mini">
      <span>{chart.label}</span>
      <strong>{score}/100</strong>
      <div><i style={{ width: `${score}%` }} /></div>
    </div>
  );
}

function StudyFactGrid({ facts = [] }) {
  return (
    <div className="nd-study-fact-grid">
      {facts.filter(Boolean).map((fact) => (
        <div className="nd-study-fact" key={`${fact.label}-${fact.value}`}>
          <span>{fact.label}</span>
          <strong>{fact.value}</strong>
          {fact.note && <small>{fact.note}</small>}
        </div>
      ))}
    </div>
  );
}

function ConceptLiveValue({ slot, lang, project }) {
  const output = buildConceptOutput(project, lang);
  const labels = output.labels || conceptLabels[lang] || conceptLabels.fr;
  const id = slot.id;

  if (id === 'snapshot') {
    return (
      <div className="nd-concept-live nd-study-snapshot">
        <StudyFactGrid facts={output.snapshot} />
        <div className="nd-study-decision-pill"><span>{labels.initialDecision}</span><strong>{output.initialDecisionText}</strong></div>
        <div className="nd-ia-badges">{output.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
    );
  }

  if (id === 'context') {
    return (
      <div className="nd-concept-live nd-study-context">
        <StudyFactGrid facts={output.contextFacts} />
        <ConceptMetricGrid metrics={output.metrics} />
        <p>{output.contextText}</p>
        {output.localSignals.length > 0 && <ConceptList items={output.localSignals} />}
        <SourceStrip sources={output.evidence?.context} lang={lang} />
      </div>
    );
  }

  if (id === 'marketSignal' || id === 'opportunity') {
    return (
      <div className="nd-concept-live nd-study-market">
        <div className="nd-live-eyebrow"><span>{labels.marketSignalTitle || labels.opportunity}</span><i>{output.fitLabel}</i></div>
        <SignalBars chart={output.chartPlan?.charts?.marketSignal} />
        <StudyFactGrid facts={output.marketFacts} />
        <p>{output.marketSignalText}</p>
        <SourceStrip sources={output.evidence?.marketSignal || output.evidence?.opportunity} lang={lang} />
      </div>
    );
  }

  if (id === 'competition' || id === 'risks') {
    return (
      <div className="nd-concept-live nd-study-competition">
        <PressureMeter chart={output.chartPlan?.charts?.competition} />
        <p>{output.fieldDensityText}</p>
        <ConceptList items={output.risks} />
        <SourceStrip sources={output.evidence?.competition || output.evidence?.risks} lang={lang} />
      </div>
    );
  }

  if (id === 'readiness' || id === 'actions') {
    return (
      <div className="nd-concept-live nd-study-readiness">
        <ChecklistMeter chart={output.chartPlan?.charts?.readiness} />
        <StudyFactGrid facts={output.readinessFacts} />
        <p>{output.legalSupportText}</p>
        <SourceStrip sources={output.evidence?.readiness || output.evidence?.actions} lang={lang} />
      </div>
    );
  }

  if (id === 'validation' || id === 'audience') {
    return (
      <div className="nd-concept-live nd-study-validation">
        <div className="nd-study-decision-row">
          <DonutGauge chart={output.chartPlan?.charts?.opportunityDecision} />
          <div>
            <div className="nd-live-eyebrow"><span>{labels.initialDecision}</span><i>{output.status}</i></div>
            <p>{output.initialDecisionText}</p>
          </div>
        </div>
        <ConceptList items={output.firstMoves} numbered />
        <SourceStrip sources={output.evidence?.validation || output.evidence?.actions} lang={lang} />
      </div>
    );
  }

  if (id === 'sources') {
    return (
      <div className="nd-concept-live nd-study-sources">
        <SourceConfidenceMini chart={output.chartPlan?.charts?.sourceConfidence} />
        <div className="nd-ia-source-grid">
          {output.sourceCards.map((source) => (
            <article className="nd-ia-source" key={source.id}>
              <div className="nd-source-headline"><strong>{source.name}</strong><em>{source.trust}</em></div>
              <span>{source.claimLabel} · {source.role}</span>
              <small>{source.insight}</small>
              <div className="nd-source-meta">
                {source.reviewed && <em>{source.reviewed}</em>}
                {source.freshness && <em>{source.freshness}</em>}
              </div>
            </article>
          ))}
        </div>
        <p className="nd-source-rule">{output.sourceDisplayRule}</p>
      </div>
    );
  }

  return null;
}

function ProjectLiveValue({ slot, stageId, lang, project }) {
  if (stageId !== 'overview') return null;
  const copy = liveCopy[lang] || liveCopy.fr;
  const globalCopy = ui(lang);

  if (slot.id === 'brief') {
    return (
      <div className="nd-slot-live-value">
        <span className="is-accent">{project.projectName}</span>
        <span>{copy.field}: {project.category}</span>
        <span>{copy.market}: {project.market}</span>
        <span>{copy.language}: {project.languageLabel}</span>
      </div>
    );
  }

  if (slot.id === 'readiness') {
    return (
      <div className="nd-slot-live-value">
        <span className={project.isReady ? 'is-accent' : ''}>{project.isReady ? copy.ready : copy.noIdea}</span>
        {project.completedAt && <small>{new Date(project.completedAt).toLocaleDateString(lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-US')}</small>}
      </div>
    );
  }

  if (slot.id === 'map') {
    return (
      <div className="nd-slot-live-value">
        <span>{globalCopy.slots.mapPath}</span>
        <small>{project.isReady ? copy.ready : copy.noIdea}</small>
      </div>
    );
  }

  if (slot.id === 'review') {
    return (
      <div className="nd-slot-live-value">
        <span>Elboubakry Abdessamad</span>
        <small>{project.idea || globalCopy.slots.reviewHint}</small>
      </div>
    );
  }

  return null;
}

export function StageSlotCard({ slot, lang, project, stageId, reducedMotion }) {
  const cardVariants = getCardVariants(reducedMotion);
  const globalCopy = ui(lang);
  const isConceptStage = stageId === 'concept';

  return (
    <motion.article
      className={`nd-slot-card nd-slot-${slot.type} nd-slot-id-${slot.id} nd-size-${slot.size || 'compact'} ${isConceptStage ? `nd-exec-card nd-exec-${slot.id}` : ''}`}
      variants={cardVariants}
      whileHover={reducedMotion ? undefined : { y: -4, scale: 1.008 }}
      transition={{ duration: 0.22, ease: ndEase }}
    >
      <div className="nd-slot-head">
        <span>{t(slot.title, lang)}</span>
        <b>{slot.number}</b>
      </div>
      <div className="nd-slot-status" aria-hidden="true"><i /> <small>{isConceptStage ? (lang === 'ar' ? 'تحليل جاهز' : lang === 'en' ? 'Analysis ready' : 'Analyse prête') : globalCopy.slots.prepared}</small></div>
      {!isConceptStage && <SlotVisual type={slot.type} lang={lang} />}
      {isConceptStage ? <ConceptLiveValue slot={slot} lang={lang} project={project} /> : <ProjectLiveValue slot={slot} stageId={stageId} lang={lang} project={project} />}
      {!isConceptStage && <p>{t(slot.hint, lang)}</p>}
    </motion.article>
  );
}
