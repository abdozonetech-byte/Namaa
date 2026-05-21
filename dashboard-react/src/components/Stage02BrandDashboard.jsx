import { motion } from 'motion/react';
import { buildBrandOutput } from '../data/brandOutput.js';
import { NamaaAvatar } from './NamaaAvatar.jsx';
import { getCardVariants, getContainerStagger, ndEase } from '../utils/motionConfig.js';

function BrandSignalStrip({ signals = [] }) {
  return (
    <div className="nd-brand-signal-strip" aria-label="Brand signals">
      {signals.map((signal) => (
        <div className="nd-brand-signal" key={signal.label}>
          <span>{signal.label}</span>
          <strong>{signal.value}</strong>
          <i><b style={{ width: `${Math.max(8, Math.min(100, signal.value))}%` }} /></i>
          <em>{signal.level}</em>
        </div>
      ))}
    </div>
  );
}

function BrandPalette({ colors = [] }) {
  return (
    <div className="nd-brand-palette-row" aria-label="Brand palette">
      {colors.map((color, index) => (
        <span className={`nd-brand-swatch nd-brand-swatch-${index + 1}`} key={`${color.role}-${color.label}`}>
          <i />
          <b>{color.label}</b>
          <small>{color.usage}</small>
        </span>
      ))}
    </div>
  );
}

function LogoDirectionCard({ direction }) {
  const initials = String(direction.projectName || 'Namaa').trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'N';
  return (
    <div className={`nd-brand-logo-direction nd-brand-logo-direction-${direction.style}`}>
      <div className="nd-brand-logo-direction-preview">
        <span>{direction.style === 'wordmark' ? String(direction.projectName || 'Namaa').slice(0, 16) : initials.slice(0, 2)}</span>
        {direction.style === 'combo' ? <i /> : null}
      </div>
      <strong>{direction.title}</strong>
      <p>{direction.note}</p>
    </div>
  );
}

function MockupLab({ items = [] }) {
  return (
    <div className="nd-brand-application-lab">
      {items.slice(0, 4).map((item, index) => (
        <div className={`nd-brand-app-card nd-brand-app-card-${index + 1}`} key={item.id}>
          <div><i /><i /><i /></div>
          <strong>{item.title}</strong>
        </div>
      ))}
    </div>
  );
}

function BrandMockupStudio({ items = [], projectName = 'Namaa' }) {
  const initials = String(projectName || 'Namaa').trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'N';
  return (
    <div className="nd-brand-mockup-studio-grid">
      {items.slice(0, 5).map((item, index) => (
        <article className={`nd-brand-mockup-scene nd-brand-mockup-scene-${index + 1}`} key={item.id}>
          <div className="nd-brand-mockup-frame">
            <span className="nd-brand-mockup-mark">{index === 0 ? String(projectName).slice(0, 14) : initials.slice(0, 2)}</span>
            <b />
            <i />
            <em />
          </div>
          <strong>{item.title}</strong>
          <small>{item.surface}</small>
        </article>
      ))}
    </div>
  );
}

function UsageNote({ note }) {
  if (!note) return null;
  return (
    <div className="nd-brand-usage-note">
      <span>{note.title}</span>
      <p>{note.shape}</p>
      <small>{note.validation}</small>
    </div>
  );
}

function BrandCard({ title, children, className = '' }) {
  return (
    <motion.article className={`nd-brand-card ${className}`} variants={getCardVariants(false)}>
      <h3>{title}</h3>
      {children}
    </motion.article>
  );
}

function BulletList({ items = [] }) {
  return <ul className="nd-brand-bullets">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function Stage02BrandDashboard({ lang = 'fr', project = {}, reducedMotion = false }) {
  const data = buildBrandOutput(project, lang);
  const gridVariants = getContainerStagger(reducedMotion);
  return (
    <motion.div className="nd-brand-dashboard nd-brand-dashboard-v03c" variants={gridVariants} initial="hidden" animate="show" data-lang={lang}>
      <motion.section className="nd-brand-hero-band" initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: ndEase }}>
        <div className="nd-brand-hero-copy">
          <span>{data.stage} · {data.status}</span>
          <h2>{data.projectName}</h2>
          <p>{data.snapshot.conclusion}</p>
          <div className="nd-brand-tags">{data.snapshot.badges.map((badge) => <em key={badge}>{badge}</em>)}</div>
        </div>
        <div className="nd-brand-hero-visual" aria-hidden="true">
          <NamaaAvatar size="md" className="nd-brand-hero-avatar" label="Namaa brand direction" />
          <div className="nd-brand-system-card">
            <small>{data.snapshot.archetype}</small>
            <LogoDirectionCard direction={data.logo.directions[2]} />
          </div>
        </div>
      </motion.section>

      <BrandSignalStrip signals={data.brandSignals} />

      <motion.div className="nd-brand-two-column" variants={gridVariants}>
        <div className="nd-brand-column nd-brand-column-strategy">
          <BrandCard title={data.personality.title} className="nd-brand-card-personality">
            <strong>{data.snapshot.archetype}</strong>
            <p>{data.personality.message}</p>
            <div className="nd-brand-archetypes">
              {data.personality.archetypes.map((item) => <span key={item.id}><b>{item.label}</b><small>{item.signals.join(' · ')}</small></span>)}
            </div>
          </BrandCard>
          <BrandCard title={data.voice.title} className="nd-brand-card-voice">
            <p>{data.voice.message}</p>
          </BrandCard>
          <BrandCard title={data.risks.title} className="nd-brand-card-risks">
            <BulletList items={data.risks.items} />
          </BrandCard>
        </div>
        <div className="nd-brand-column nd-brand-column-visual">
          <BrandCard title={data.visualSystem.title} className="nd-brand-card-visual">
            <BrandPalette colors={data.visualSystem.palette} />
            <div className="nd-brand-type-note"><span>{data.visualSystem.typographyTitle}</span><strong>{data.visualSystem.typography}</strong></div>
          </BrandCard>
          <BrandCard title={data.logoStudio.title} className="nd-brand-card-logo-triptych nd-brand-logo-studio-card">
            <div className="nd-brand-logo-triptych">{data.logo.directions.map((direction) => <LogoDirectionCard key={direction.id} direction={direction} />)}</div>
            <UsageNote note={data.logoStudio.usage} />
          </BrandCard>
        </div>
      </motion.div>

      <motion.section className="nd-brand-applications-panel nd-brand-applications-panel-v03d" variants={getCardVariants(reducedMotion)}>
        <div><span>{data.location}</span><h3>{data.mockupStudio.title}</h3></div>
        <BrandMockupStudio items={data.mockupStudio.items} projectName={data.projectName} />
      </motion.section>

      <motion.footer className="nd-brand-client-note" variants={getCardVariants(reducedMotion)}>
        <span>{data.location}</span>
        <p>{data.clientNote}</p>
      </motion.footer>
    </motion.div>
  );
}
