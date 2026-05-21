import { motion } from 'motion/react';
import { buildWebsiteOutput } from '../data/websiteOutput.js';
import { getContainerStagger, getCardVariants } from '../utils/motionConfig.js';

function DeviceChrome({ children, title, variant = 'desktop' }) {
  return (
    <div className={`nd-web-device nd-web-device-${variant}`}>
      <div className="nd-web-device-chrome" aria-hidden="true">
        <span /><span /><span />
        <b>{title}</b>
      </div>
      <div className="nd-web-device-screen">{children}</div>
    </div>
  );
}

function DemoHero({ output, compact = false }) {
  return (
    <section className="nd-web-demo-hero">
      <div className="nd-web-demo-kicker">{output.snapshot.type}</div>
      <h3>{output.snapshot.goal}</h3>
      <p>{compact ? output.preview.mobileHint : output.preview.desktopHint}</p>
      <div className="nd-web-demo-actions">
        <button>{output.snapshot.route}</button>
        {!compact && <span>{output.location}</span>}
      </div>
    </section>
  );
}

function DemoProof({ output }) {
  return (
    <section className="nd-web-demo-proof">
      {output.signals.slice(0, 3).map((signal) => (
        <div key={signal.label}>
          <strong>{signal.value}%</strong>
          <span>{signal.label}</span>
        </div>
      ))}
    </section>
  );
}

function DemoSections({ output, limit = 5 }) {
  return (
    <section className="nd-web-demo-sections">
      {output.architecture.sections.slice(0, limit).map((section) => (
        <article key={section.id}>
          <span>{String(section.index).padStart(2, '0')}</span>
          <div>
            <strong>{section.title}</strong>
            <p>{section.points.slice(0, 2).join(' • ')}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function DemoCTA({ output }) {
  return (
    <section className="nd-web-demo-cta">
      <small>{output.trustConversion.title}</small>
      <strong>{output.trustConversion.conversionPath.join(' → ')}</strong>
      <button>{output.snapshot.route}</button>
    </section>
  );
}

function DesktopPreview({ output }) {
  return (
    <DeviceChrome title={output.projectName} variant="desktop">
      <div className="nd-web-demo-page">
        <DemoHero output={output} />
        <DemoProof output={output} />
        <DemoSections output={output} />
        <DemoCTA output={output} />
      </div>
    </DeviceChrome>
  );
}

function MobilePreview({ output }) {
  return (
    <DeviceChrome title={output.projectName} variant="phone">
      <div className="nd-web-demo-page nd-web-demo-page-mobile">
        <DemoHero output={output} compact />
        <DemoProof output={output} />
        <DemoSections output={output} limit={4} />
        <DemoCTA output={output} />
      </div>
    </DeviceChrome>
  );
}

function SignalChip({ item }) {
  const value = Math.max(0, Math.min(100, Number(item.value) || 0));
  return (
    <div className="nd-web-signal-chip">
      <span>{value}%</span>
      <b>{item.label}</b>
      <i style={{ '--signal': `${value}%` }} />
    </div>
  );
}

function SupportCard({ title, children, items }) {
  return (
    <article className="nd-web-support-card">
      <h3>{title}</h3>
      {children}
      {items?.length ? <ul>{items.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul> : null}
    </article>
  );
}

export function Stage03WebsiteDashboard({ lang, project, reducedMotion = false }) {
  const output = buildWebsiteOutput(project, lang);
  const gridVariants = getContainerStagger(reducedMotion);
  const cardVariants = getCardVariants(reducedMotion);
  const isAr = lang === 'ar';

  return (
    <motion.div className="nd-web-stage nd-web-stage-v04c" variants={gridVariants} initial="hidden" animate="show">
      <motion.div className="nd-web-preview-shell" variants={cardVariants}>
        <div className="nd-web-preview-head">
          <div>
            <span>{output.stage}</span>
            <h2>{output.snapshot.type}</h2>
            <p>{output.snapshot.goal}</p>
          </div>
          <div className="nd-web-preview-meta">
            <strong>{output.projectName}</strong>
            <small>{output.location}</small>
            <em>{output.snapshot.route}</em>
          </div>
        </div>

        <div className="nd-web-device-stage" aria-label={isAr ? 'معاينة الموقع على الديسكتوب والموبايل' : 'Desktop and mobile website preview'}>
          <DesktopPreview output={output} />
          <MobilePreview output={output} />
        </div>
      </motion.div>

      <motion.div className="nd-web-signal-board" variants={cardVariants}>
        {output.signals.map((signal) => <SignalChip key={signal.label} item={signal} />)}
      </motion.div>

      <div className="nd-web-support-grid">
        <motion.div variants={cardVariants}>
          <SupportCard title={output.architecture.title} items={output.architecture.sections.map((section) => `${section.index}. ${section.title}`)}>
            <p>{output.previewNote}</p>
          </SupportCard>
        </motion.div>
        <motion.div variants={cardVariants}>
          <SupportCard title={output.trustConversion.title} items={output.trustConversion.trustElements}>
            <p>{output.trustConversion.route}</p>
          </SupportCard>
        </motion.div>
        <motion.div variants={cardVariants}>
          <SupportCard title={output.seo.title} items={output.seo.notes}>
            <p>{output.seo.scopeLabel}: {output.scope}</p>
          </SupportCard>
        </motion.div>
        <motion.div variants={cardVariants}>
          <SupportCard title={output.risks.title} items={output.risks.items}>
            <p>{output.snapshot.type}</p>
          </SupportCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
