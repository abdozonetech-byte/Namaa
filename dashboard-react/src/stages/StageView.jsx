import { motion } from 'motion/react';
import { WorkspaceStats } from '../components/WorkspaceStats.jsx';
import { StageSlotCard } from '../components/StageSlotCard.jsx';
import { Stage01ExecutiveDashboard } from '../components/Stage01ExecutiveDashboard.jsx';
import { Stage02BrandDashboard } from '../components/Stage02BrandDashboard.jsx';
import { Stage03WebsiteDashboard } from '../components/Stage03WebsiteDashboard.jsx';
import { Stage04MarketingDashboard } from '../components/Stage04MarketingDashboard.jsx';
import { stageBlueprints } from '../data/stageBlueprints.js';
import { t } from '../utils/text.js';
import { getContainerStagger, getStageVariants, ndEase } from '../utils/motionConfig.js';

const organizationCopy = {
  fr: { main: 'Module principal', support: 'Espaces de support', review: 'Prêt pour contenu futur' },
  ar: { main: 'الوحدة الرئيسية', support: 'مساحات الدعم', review: 'جاهز للمحتوى القادم' },
  en: { main: 'Main module', support: 'Support spaces', review: 'Ready for future content' }
};

export function StageView({ stage, lang, project, direction = 1, reducedMotion = false }) {
  const blueprint = stageBlueprints[stage.id] || stageBlueprints.overview;
  const isOverview = stage.id === 'overview';
  const stageVariants = getStageVariants(reducedMotion);
  const gridVariants = getContainerStagger(reducedMotion);

  return (
    <motion.section
      key={stage.id}
      className={`nd-stage-view nd-stage-${blueprint.layout}`}
      custom={direction}
      variants={stageVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <motion.div
        className="nd-stage-progress"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={reducedMotion ? { duration: 0.01 } : { duration: 0.42, ease: ndEase }}
        aria-hidden="true"
      />

      {isOverview ? (
        <WorkspaceStats lang={lang} project={project} activeStage={stage.id} reducedMotion={reducedMotion} />
      ) : (
        <>
          <motion.div
            className="nd-stage-hero"
            layout
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: ndEase }}
          >
            <motion.span layoutId={`stage-number-${stage.id}`}>{stage.number}</motion.span>
            <div>
              <p>{t(blueprint.eyebrow, lang)}</p>
              <h2>{t(blueprint.title, lang)}</h2>
              <small>{t(blueprint.description, lang)}</small>
            </div>
            <em>{t(stage.status, lang)}</em>
          </motion.div>
          <motion.div
            className="nd-workspace-route"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04, duration: 0.22, ease: ndEase }}
            aria-hidden="true"
          >
            <span>{(organizationCopy[lang] || organizationCopy.fr).main}</span>
            <i />
            <span>{(organizationCopy[lang] || organizationCopy.fr).support}</span>
            <i />
            <span>{(organizationCopy[lang] || organizationCopy.fr).review}</span>
          </motion.div>
        </>
      )}

      {stage.id === 'concept' ? (
        <Stage01ExecutiveDashboard lang={lang} project={project} reducedMotion={reducedMotion} />
      ) : stage.id === 'brand' ? (
        <Stage02BrandDashboard lang={lang} project={project} reducedMotion={reducedMotion} />
      ) : stage.id === 'website' ? (
        <Stage03WebsiteDashboard lang={lang} project={project} reducedMotion={reducedMotion} />
      ) : stage.id === 'marketing' ? (
        <Stage04MarketingDashboard lang={lang} project={project} reducedMotion={reducedMotion} />
      ) : (
        <motion.div
          className={`nd-slot-grid nd-slot-grid-${blueprint.layout}`}
          variants={gridVariants}
          initial="hidden"
          animate="show"
        >
          {blueprint.slots.map((slot) => (
            <StageSlotCard key={`${stage.id}-${slot.id}`} slot={slot} lang={lang} project={project} stageId={stage.id} reducedMotion={reducedMotion} />
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}
