import { motion } from 'motion/react';
import { t } from '../utils/text.js';
import { StageIcon } from './StageIcon.jsx';
import { ndSpring } from '../utils/motionConfig.js';
import { ui } from '../utils/dashboardI18n.js';

function flagDashboardExit(){ try { sessionStorage.setItem('namaa_show_saved_project_prompt', '1'); } catch {} }

export function Sidebar({ stages, activeStage, lang, onStageChange }) {
  const copy = ui(lang);
  return (
    <aside className="nd-sidebar" aria-label={copy.nav.dashboard}>
      <a className="nd-logo" href="index.html" aria-label={copy.nav.home} onClick={flagDashboardExit}>
        <img src="assets/img/namaaavatar-official.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      </a>
      <div className="nd-sidebar-brand-glow" aria-hidden="true" />
      <nav className="nd-stage-nav" aria-label={copy.nav.stages}>
        {stages.map((stage) => {
          const active = activeStage === stage.id;
          return (
            <motion.button
              key={stage.id}
              type="button"
              className={active ? 'is-active' : ''}
              onClick={() => onStageChange(stage.id)}
              aria-label={t(stage.label, lang)}
              data-tooltip={t(stage.label, lang)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={ndSpring}
            >
              {active && <motion.i layoutId="active-stage-pill" className="nd-active-pill" transition={ndSpring} />}
              {active && <motion.em layoutId="active-stage-line" className="nd-active-line" transition={ndSpring} />}
              <StageIcon name={stage.icon} />
            </motion.button>
          );
        })}
      </nav>
      <div className="nd-sidebar-spacer" />
      <a className="nd-sidebar-exit" href="index.html" aria-label={copy.nav.exit} onClick={flagDashboardExit}>↗</a>
    </aside>
  );
}
