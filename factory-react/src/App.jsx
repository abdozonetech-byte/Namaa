import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { factoryI18n } from './data/factoryI18n.js';
import { getGlobalLang, isFactoryCompleted, markFactoryCompleted, normalizeForDashboard, prepareDashboardEntry, readBrief, syncLangAliases } from './utils/projectFactoryState.js';

const avatarSrc = 'assets/img/namaaavatar-official.png';
const logoMap = {
  fr: 'assets/img/Namaa FR.png',
  en: 'assets/img/Namaa FR.png',
  ar: 'assets/img/namaa arab.png'
};

function useFactoryProgress(brief) {
  const [progress, setProgress] = useState(() => isFactoryCompleted(brief) ? 100 : 0);
  const [complete, setComplete] = useState(() => isFactoryCompleted(brief));

  useEffect(() => {
    const alreadyReady = isFactoryCompleted(brief);
    if (alreadyReady) {
      setProgress(100);
      setComplete(true);
      return;
    }
    setProgress(0);
    setComplete(false);
    let current = 0;
    const steps = [4, 6, 5, 7, 4, 8, 6, 5, 7, 6, 8, 5, 6, 7, 4];
    const interval = window.setInterval(() => {
      current = Math.min(100, current + steps[Math.floor(Math.random() * steps.length)]);
      setProgress(current);
      if (current >= 100) {
        markFactoryCompleted(brief);
        setComplete(true);
        window.clearInterval(interval);
      }
    }, 520);
    return () => window.clearInterval(interval);
  }, [brief.projectName, brief.category, brief.market, brief.city, brief.language, brief.idea]);

  return { progress, complete };
}

function getStageState(index, progress) {
  const perStage = 100 / 5;
  const start = index * perStage;
  const end = start + perStage;
  if (progress >= end || progress === 100) return 'ready';
  if (progress >= start) return 'processing';
  return 'waiting';
}

function FactoryOrb({ progress, t }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div className="rf-orb-shell" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55 }}>
      <div className="rf-orb-rings" aria-hidden="true">
        <span /><span /><span />
      </div>
      <motion.div
        className="rf-avatar-frame"
        animate={reduceMotion ? {} : { y: [0, -10, 0], rotate: [0, 1.4, 0, -1.2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img src={avatarSrc} alt="Namaa avatar" width="330" height="330" />
      </motion.div>
      <div className="rf-orb-scan" aria-hidden="true" />
      <div className="rf-orb-progress" aria-label={`${t.progress} ${Math.round(progress)}%`}>
        <span style={{ '--value': `${progress}%` }} />
      </div>
    </motion.div>
  );
}

function StageRail({ progress, t }) {
  return (
    <div className="rf-stage-rail" role="list" aria-label="Factory stages">
      {t.stages.map((stage, index) => {
        const state = getStageState(index, progress);
        return (
          <motion.div
            className={`rf-stage-node is-${state}`}
            key={stage}
            role="listitem"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
          >
            <span className="rf-stage-icon">{['✦','◆','◈','✺','✧'][index]}</span>
            <strong>{stage}</strong>
            <small>{t.stageStatus[state]}</small>
          </motion.div>
        );
      })}
    </div>
  );
}

function FlowNodes({ progress, t }) {
  return (
    <div className="rf-flow-nodes" aria-label="Factory flow">
      {t.nodes.map((node, index) => {
        const state = progress >= ((index + 1) / t.nodes.length) * 100 ? 'ready' : progress >= (index / t.nodes.length) * 100 ? 'active' : 'waiting';
        return <span key={node} className={`is-${state}`}><i />{node}</span>;
      })}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(getGlobalLang());
  const brief = useMemo(() => readBrief(), [lang]);
  const t = factoryI18n[lang] || factoryI18n.fr;
  const result = useMemo(() => normalizeForDashboard(brief), [brief]);
  const { progress, complete } = useFactoryProgress(brief);
  const messageIndex = Math.min(t.messages.length - 1, Math.floor(progress / 22));

  useEffect(() => {
    const onLanguage = (event) => setLang(event.detail?.lang || getGlobalLang());
    window.addEventListener('namaa:language-change', onLanguage);
    return () => window.removeEventListener('namaa:language-change', onLanguage);
  }, []);

  useEffect(() => {
    syncLangAliases(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-rtl', lang === 'ar');
  }, [lang]);

  return (
    <MotionConfig transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} reducedMotion="user">
      <div className="react-factory" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <header className="rf-header">
          <a href="index.html" className="rf-logo" aria-label={t.back}>
            <span className="rf-logo-mark">
              <img src={logoMap[lang] || logoMap.fr} alt="Namaa" />
              <span className="rf-logo-aura" aria-hidden="true" />
            </span>
          </a>

          <div className="rf-brand-engine" aria-label={t.engineLabel}>
            <span className="rf-engine-orbit" aria-hidden="true">
              <i />
              <b />
            </span>
            <div>
              <small>{t.engineLabel}</small>
              <strong>{complete ? t.engineReady : t.engineActive}</strong>
            </div>
          </div>

          <button className="rf-back" onClick={() => { window.location.href = 'index.html'; }} type="button">
            <span>{t.back}</span>
            <i aria-hidden="true">↗</i>
          </button>
        </header>

        <main className="rf-main">
          <section className="rf-dna-card">
            <div className="rf-card-head">
              <span>{t.dna}</span>
              <b>{t.detected}</b>
            </div>
            <h1>{result.projectName}</h1>
            <p>{result.description || t.subtitle}</p>
            <div className="rf-dna-grid">
              <div><small>{t.category}</small><strong>{result.projectField}</strong></div>
              <div><small>{t.market}</small><strong>{result.marketDisplay || result.marketLabel || result.cityLabel || result.city}</strong></div>
              <div><small>{t.language}</small><strong>{result.language}</strong></div>
              <div><small>{t.status}</small><strong>{complete ? t.ready : progress > 8 ? t.building : t.preparing}</strong></div>
            </div>
          </section>

          <section className="rf-center-stage" aria-live="polite">
            <span className="rf-eyebrow">{t.eyebrow}</span>
            <h2>{t.title}</h2>
            <AnimatePresence mode="wait">
              <motion.p key={messageIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                {complete ? (lang === 'ar' ? 'مشروعك جاهز. افتح لوحة نماء الآن.' : lang === 'en' ? 'Your project is ready. Open the Namaa dashboard now.' : 'Votre projet est prêt. Ouvrez le dashboard Namaa.') : t.messages[messageIndex]}
              </motion.p>
            </AnimatePresence>
            <FactoryOrb progress={progress} t={t} />
            <div className="rf-progress-row"><strong>{t.progress}</strong><b>{Math.round(progress)}%</b></div>
            <div className="rf-progress"><motion.span animate={{ width: `${progress}%` }} /></div>
            <FlowNodes progress={progress} t={t} />
            <a href="project-result.html" className={`rf-open ${complete ? 'is-ready' : 'is-locked'}`} aria-disabled={!complete} onClick={(event) => { if (!complete) { event.preventDefault(); return; } prepareDashboardEntry(); }}>
              <span>{complete ? t.open : t.locked}</span>
              <i aria-hidden="true">→</i>
            </a>
            <small className="rf-unlock">{t.unlock}</small>
          </section>

          <aside className="rf-status-card">
            <div className="rf-card-head"><span>{t.status}</span><b>{Math.round(progress)}%</b></div>
            <StageRail progress={progress} t={t} />
          </aside>
        </main>

        <div className="rf-bottom-entry">
          <div><strong>{complete ? t.ready : t.bottomTitle}</strong><small>{complete ? t.open : t.bottomText}</small></div>
          <a href="project-result.html" className={complete ? 'is-ready' : 'is-disabled'} onClick={(event) => { if (!complete) { event.preventDefault(); return; } prepareDashboardEntry(); }}>{t.open}</a>
        </div>
      </div>
    </MotionConfig>
  );
}
