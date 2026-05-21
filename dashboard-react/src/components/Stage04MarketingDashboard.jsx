import { motion } from 'motion/react';
import { buildMarketingOutput } from '../data/marketingOutput.js';
import { getCardVariants, getContainerStagger } from '../utils/motionConfig.js';

function ScoreBars({ scores }) {
  return (
    <div className="nd-mkt-score-bars" aria-label="Marketing readiness scores">
      {scores.map((score) => {
        const value = Math.max(0, Math.min(100, Number(score.value) || 0));
        return (
          <div className="nd-mkt-score" key={score.label}>
            <span>{score.label}</span>
            <b>{value}%</b>
            <i style={{ '--value': `${value}%` }} />
          </div>
        );
      })}
    </div>
  );
}

function FunnelPath({ funnel }) {
  return (
    <article className="nd-mkt-card nd-mkt-card-funnel">
      <h3>{funnel.title}</h3>
      <div className="nd-mkt-funnel-path">
        {funnel.steps.slice(0, 5).map((step, index) => (
          <div key={`${step}-${index}`} className="nd-mkt-funnel-step">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}

function ChannelBoard({ channels }) {
  return (
    <article className="nd-mkt-card nd-mkt-card-channels">
      <h3>{channels.title}</h3>
      <div className="nd-mkt-channel-list">
        {channels.items.slice(0, 4).map((channel) => (
          <section key={channel.id} className={`nd-mkt-channel nd-mkt-channel-${channel.rank}`}>
            <div>
              <span>{channel.priorityLabel}</span>
              <h4>{channel.name}</h4>
              <p>{channel.role}</p>
            </div>
            <b>{channel.score}%</b>
          </section>
        ))}
      </div>
    </article>
  );
}

function PillarList({ title, items, ordered = false }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <article className="nd-mkt-card nd-mkt-list-card">
      <h3>{title}</h3>
      <Tag>
        {items.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
      </Tag>
    </article>
  );
}

export function Stage04MarketingDashboard({ lang, project, reducedMotion = false }) {
  const output = buildMarketingOutput(project, lang);
  const gridVariants = getContainerStagger(reducedMotion);
  const cardVariants = getCardVariants(reducedMotion);

  return (
    <motion.div className="nd-mkt-stage" variants={gridVariants} initial="hidden" animate="show">
      <motion.section className="nd-mkt-hero" variants={cardVariants}>
        <div className="nd-mkt-hero-copy">
          <span>{output.stage}</span>
          <h2>{output.snapshot.title}</h2>
          <p>{output.snapshot.strategy}</p>
          <div className="nd-mkt-badges">
            {output.snapshot.badges.map((badge) => <em key={badge}>{badge}</em>)}
          </div>
        </div>
        <div className="nd-mkt-hero-meta">
          <strong>{output.projectName}</strong>
          <small>{output.categoryLabel}</small>
          <small>{output.location}</small>
          <b>{output.snapshot.cta}</b>
        </div>
      </motion.section>

      <motion.section className="nd-mkt-metrics" variants={cardVariants}>
        {output.metricStrip.map((metric) => (
          <div key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </motion.section>

      <motion.section className="nd-mkt-main-grid" variants={gridVariants}>
        <motion.div className="nd-mkt-column" variants={cardVariants}>
          <ChannelBoard channels={output.channels} />
          <FunnelPath funnel={output.funnel} />
          <article className="nd-mkt-card nd-mkt-card-offer">
            <h3>{output.offer.title}</h3>
            <p>{output.offer.angle}</p>
            <div className="nd-mkt-offer-flow">
              {output.offer.points.map((point) => <span key={point}>{point}</span>)}
            </div>
          </article>
        </motion.div>

        <motion.div className="nd-mkt-column" variants={cardVariants}>
          <article className="nd-mkt-card nd-mkt-card-scores">
            <h3>{output.status}</h3>
            <ScoreBars scores={output.scores} />
            <p>{output.snapshot.caution}</p>
          </article>
          <PillarList title={output.content.title} items={output.content.pillars} />
          <PillarList title={output.kpis.title} items={output.kpis.items} ordered />
          <PillarList title={output.risks.title} items={output.risks.items} />
        </motion.div>
      </motion.section>
    </motion.div>
  );
}
