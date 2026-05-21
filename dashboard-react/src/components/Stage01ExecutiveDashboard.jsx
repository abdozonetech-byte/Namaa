import { motion } from 'motion/react';
import { buildConceptOutput } from '../data/conceptOutput.js';
import { getContainerStagger, getCardVariants, ndEase } from '../utils/motionConfig.js';

const copy = {
  ar: {
    title: 'دراسة أولية للسوق المغربي',
    subtitle: 'قراءة تنفيذية مختصرة تساعدك على فهم فرصة المشروع قبل الانتقال إلى الاستراتيجية.',
    decision: 'الخلاصة التنفيذية',
    evidence: 'أدلة السوق',
    readiness: 'القرار والتوصيات',
    sources: 'المصادر المعتمدة',
    marketSize: 'إشارة السوق',
    competition: 'ضغط المنافسة',
    legal: 'جاهزية الانطلاق',
    opportunity: 'قرار الفرصة',
    facts: 'حقائق مختصرة',
    risks: 'نقاط يجب التحقق منها',
    actions: 'الخطوات التالية',
    local: 'السياق المحلي',
    sourceNote: 'تظهر المصادر فقط للمعلومات التي تحتاج دعماً أو تحققاً.',
    exportLater: 'تفاصيل أكثر في التقرير النهائي'
  },
  fr: {
    title: 'Étude initiale du marché marocain',
    subtitle: 'Lecture exécutive courte pour comprendre l’opportunité avant la stratégie.',
    decision: 'Synthèse exécutive',
    evidence: 'Preuves marché',
    readiness: 'Décision & recommandations',
    sources: 'Sources utilisées',
    marketSize: 'Signal marché',
    competition: 'Pression concurrentielle',
    legal: 'Préparation au lancement',
    opportunity: 'Décision opportunité',
    facts: 'Faits clés',
    risks: 'Points à valider',
    actions: 'Prochaines actions',
    local: 'Contexte local',
    sourceNote: 'Les sources apparaissent uniquement pour les informations qui nécessitent preuve ou vérification.',
    exportLater: 'Plus de détails dans le rapport final'
  },
  en: {
    title: 'Moroccan market readiness study',
    subtitle: 'A short executive reading to understand the opportunity before strategy.',
    decision: 'Executive summary',
    evidence: 'Market evidence',
    readiness: 'Decision & recommendations',
    sources: 'Sources used',
    marketSize: 'Market signal',
    competition: 'Competition pressure',
    legal: 'Launch readiness',
    opportunity: 'Opportunity decision',
    facts: 'Key facts',
    risks: 'Validation points',
    actions: 'Next actions',
    local: 'Local context',
    sourceNote: 'Sources appear only for information that requires support or verification.',
    exportLater: 'More details in the final report'
  }
};

function score(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function MicroDonut({ value = 0, label, caption }) {
  const s = score(value);
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="nd-j2-donut" style={{ '--j2-score': s, '--j2-dash': (s / 100) * c, '--j2-circ': c }}>
      <svg viewBox="0 0 92 92" role="img" aria-label={`${label}: ${s}/100`}>
        <circle className="nd-j2-donut-bg" cx="46" cy="46" r={r} />
        <circle className="nd-j2-donut-fill" cx="46" cy="46" r={r} />
      </svg>
      <div><strong>{s}</strong><span>/100</span></div>
      <p>{label}</p>
      {caption && <small>{caption}</small>}
    </div>
  );
}

function SignalBars({ chart }) {
  if (!chart?.values?.length) return null;
  return (
    <div className="nd-j2-bars" aria-label={chart.label}>
      {chart.values.slice(0, 4).map((item) => {
        const s = score(item.value);
        return (
          <div className="nd-j2-bar-row" key={item.key || item.label}>
            <span>{item.label}</span>
            <div><i style={{ width: `${s}%` }} /></div>
            <b>{s}</b>
          </div>
        );
      })}
    </div>
  );
}

function FactPills({ facts = [], limit = 3 }) {
  const safe = facts.filter(Boolean).slice(0, limit);
  if (!safe.length) return null;
  return (
    <div className="nd-j2-facts">
      {safe.map((fact) => (
        <article key={`${fact.label}-${fact.value}`}>
          <span>{fact.label}</span>
          <strong>{fact.value}</strong>
          {fact.note && <small>{fact.note}</small>}
        </article>
      ))}
    </div>
  );
}

function BulletList({ items = [], numbered = false }) {
  const safe = items.filter(Boolean).slice(0, 4);
  if (!safe.length) return null;
  const Tag = numbered ? 'ol' : 'ul';
  return <Tag className={cx('nd-j2-list', numbered && 'is-numbered')}>{safe.map((item) => <li key={item}>{item}</li>)}</Tag>;
}

function SourceChips({ sources = [], limit = 1 }) {
  const safe = sources.filter(Boolean).slice(0, limit);
  if (!safe.length) return null;
  return (
    <div className="nd-j2-source-chips">
      {safe.map((source) => (
        <span key={`${source.id}-${source.sectionId || ''}`}>
          <i>{source.claimLabel}</i>
          <b>{source.name}</b>
          {source.reviewed && <em>{source.reviewed}</em>}
        </span>
      ))}
    </div>
  );
}

function Panel({ title, kicker, children, className = '', number }) {
  return (
    <motion.article className={cx('nd-j2-panel', className)} variants={getCardVariants(false)}>
      <header>
        <div>
          {kicker && <span>{kicker}</span>}
          <h3>{title}</h3>
        </div>
        {number && <b>{number}</b>}
      </header>
      {children}
    </motion.article>
  );
}

function ColumnHeader({ title, subtitle }) {
  return (
    <div className="nd-j2-column-header">
      <strong>{title}</strong>
      {subtitle && <span>{subtitle}</span>}
    </div>
  );
}

export function Stage01ExecutiveDashboard({ lang = 'fr', project, reducedMotion = false }) {
  const output = buildConceptOutput(project, lang);
  const c = copy[lang] || copy.fr;
  const charts = output.chartPlan?.charts || {};
  const variants = getContainerStagger(reducedMotion);

  return (
    <motion.section
      className="nd-j2-stage01"
      variants={variants}
      initial="hidden"
      animate="show"
      transition={{ duration: reducedMotion ? 0.01 : 0.24, ease: ndEase }}
    >
      <section className="nd-j2-hero" aria-label={c.decision}>
        <div className="nd-j2-hero-main">
          <span className="nd-j2-eyebrow">{c.title}</span>
          <h2>{output.projectName}</h2>
          <p>{output.initialDecisionText}</p>
          <div className="nd-j2-hero-meta">
            <span>{output.categoryLabel}</span>
            <span>{output.market}</span>
            <span>{output.scopeLabel}</span>
            <strong>{output.fitLabel}</strong>
          </div>
        </div>
        <div className="nd-j2-hero-summary">
          <span>{c.decision}</span>
          <strong>{output.fitLabel}</strong>
          <small>{c.subtitle}</small>
        </div>
        <MicroDonut value={charts.opportunityDecision?.score} label={c.opportunity} caption={output.status} />
      </section>

      <section className="nd-j2-metric-strip" aria-label="Stage 01 key indicators">
        <div><span>{c.marketSize}</span><strong>{score(charts.marketSignal?.score)}</strong><small>/100</small></div>
        <div><span>{c.competition}</span><strong>{score(charts.competition?.score)}</strong><small>/100</small></div>
        <div><span>{c.legal}</span><strong>{score(charts.readiness?.score)}</strong><small>/100</small></div>
        <div><span>{c.local}</span><strong>{output.cityRole}</strong><small>{output.hubDistance || output.regionName}</small></div>
      </section>

      <div className="nd-j2-grid">
        <div className="nd-j2-column nd-j2-market-col">
          <ColumnHeader title={c.evidence} subtitle={c.sourceNote} />
          <Panel title={c.evidence} kicker={c.local} number="01" className="is-evidence">
            <FactPills facts={[...(output.contextFacts || []), ...(output.marketFacts || [])]} limit={5} />
            <p>{output.contextText}</p>
            <SourceChips sources={[...(output.evidence?.context || []), ...(output.evidence?.marketSignal || [])]} limit={2} />
          </Panel>

          <Panel title={c.marketSize} kicker={output.labels?.marketSignalTitle} number="02" className="is-chart-heavy">
            <SignalBars chart={charts.marketSignal} />
            <p>{output.marketSignalText}</p>
            <SourceChips sources={output.evidence?.marketSignal || output.evidence?.opportunity} limit={1} />
          </Panel>

          <Panel title={c.competition} kicker={output.densityLabel} number="03">
            <div className="nd-j2-pressure">
              <span>{output.labels?.competition}</span>
              <div><i style={{ width: `${score(charts.competition?.score)}%` }} /></div>
              <strong>{score(charts.competition?.score)}/100</strong>
            </div>
            <p>{output.fieldDensityText}</p>
            <BulletList items={output.risks} />
            <SourceChips sources={output.evidence?.competition || output.evidence?.risks} limit={1} />
          </Panel>
        </div>

        <div className="nd-j2-column nd-j2-decision-col">
          <ColumnHeader title={c.readiness} subtitle={c.exportLater} />
          <Panel title={c.readiness} kicker={output.status} number="04" className="is-decision">
            <div className="nd-j2-readiness-grid">
              <MicroDonut value={charts.readiness?.score} label={c.legal} caption={output.verify} />
              <FactPills facts={output.readinessFacts} limit={2} />
            </div>
            <p>{output.legalSupportText}</p>
            <SourceChips sources={output.evidence?.readiness || output.evidence?.actions} limit={1} />
          </Panel>

          <Panel title={c.decision} kicker={output.fitLabel} number="05" className="is-summary">
            <p>{output.opportunityText}</p>
            <div className="nd-j2-success-boxes">
              {output.audience.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
            </div>
          </Panel>

          <Panel title={c.risks} kicker={output.labels?.notExactFigures} number="06">
            <BulletList items={output.risks} />
          </Panel>

          <Panel title={c.actions} kicker={c.exportLater} number="07" className="is-actions is-compact-action">
            <BulletList items={output.firstMoves} numbered />
          </Panel>
        </div>
      </div>

      <footer className="nd-j2-sources" aria-label={c.sources}>
        <div>
          <h3>{c.sources}</h3>
          <p>{c.sourceNote}</p>
        </div>
        <div className="nd-j2-source-grid">
          {output.sourceCards.slice(0, 5).map((source) => (
            <article key={source.id}>
              <strong>{source.name}</strong>
              <span>{source.claimLabel || source.role}</span>
              <small>{source.reviewed || source.freshness}</small>
            </article>
          ))}
        </div>
      </footer>
    </motion.section>
  );
}
