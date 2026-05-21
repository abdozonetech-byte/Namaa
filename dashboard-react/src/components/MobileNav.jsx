import { motion } from 'motion/react';
import { t } from '../utils/text.js';
import { StageIcon } from './StageIcon.jsx';
import { ndSpring } from '../utils/motionConfig.js';
import { ui } from '../utils/dashboardI18n.js';

export function MobileNav({ stages, activeStage, lang, onStageChange }) {
  const copy = ui(lang);
  return (
    <nav className="nd-mobile-nav" aria-label={copy.nav.mobileStages}>
      {stages.map((stage) => {
        const active = activeStage === stage.id;
        return (
          <motion.button
            key={stage.id}
            type="button"
            className={active ? 'is-active' : ''}
            onClick={() => onStageChange(stage.id)}
            aria-label={t(stage.label, lang)}
            whileTap={{ scale: 0.94 }}
          >
            {active && <motion.i layoutId="mobile-active-stage" className="nd-mobile-active-pill" transition={ndSpring} />}
            <StageIcon name={stage.icon} />
            <span>{t(stage.label, lang)}</span>
          </motion.button>
        );
      })}
    </nav>
  );
}
