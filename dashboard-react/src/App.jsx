import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, useReducedMotion } from 'motion/react';
import { stages } from './data/stages.js';
import { useNamaaProjectState } from './hooks/useNamaaProjectState.js';
import { Sidebar } from './components/Sidebar.jsx';
import { Topbar } from './components/Topbar.jsx';
import { RightPanel } from './components/RightPanel.jsx';
import { MobileNav } from './components/MobileNav.jsx';
import { StageView } from './stages/StageView.jsx';
import { t } from './utils/text.js';
import { ndSpring } from './utils/motionConfig.js';
import { readSavedActiveStage, saveActiveStage } from './utils/projectStateBridge.js';
import './styles/dashboard.css';
import './styles/dashboard-nextgen-workspace.css';
import './styles/dashboard-arabic-rtl-organization.css';
import './styles/dashboard-project-console-v32.css';
import './styles/dashboard-arabic-layout-v33.css';
import './styles/dashboard-stage01-real-output-v02e.css';
import './styles/dashboard-stage01-live-insights-v02f.css';
import './styles/dashboard-stage01-information-architecture-v02g1.css';
import './styles/dashboard-stage01-premium-layout-v02g4.css';
import './styles/dashboard-stage01-charts-v02i4.css';
import './styles/dashboard-stage01-morocco-study-rebuild-v02i6.css';
import './styles/dashboard-stage01-executive-polish-v02i7.css';
import './styles/dashboard-stage01-final-layout-v02j2.css';
import './styles/dashboard-stage01-final-polish-v02j3.css';
import './styles/dashboard-stage02-brand-v03b.css';
import './styles/dashboard-stage03-website-v04b.css';
import './styles/dashboard-stage04-marketing-v05b.css';

export default function App() {
  const project = useNamaaProjectState();
  const shouldReduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(() => readSavedActiveStage('concept'));
  const [transitionDirection, setTransitionDirection] = useState(1);


  useEffect(() => {
    const markReady = () => {
      try {
        const app = document.querySelector('.nd-app');
        if (!app) return;
        app.setAttribute('data-namaa-react-committed', 'true');
        document.body?.classList.add('namaa-react-dashboard-mounted');
        document.body?.classList.remove('namaa-react-dashboard-fallback');
        window.NAMAA_REACT_DASHBOARD_READY?.();
      } catch {}
    };
    const raf = window.requestAnimationFrame ? window.requestAnimationFrame(markReady) : window.setTimeout(markReady, 0);
    const safety = window.setTimeout(markReady, 250);
    return () => {
      if (window.cancelAnimationFrame) window.cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, []);

  const activeIndex = useMemo(
    () => stages.findIndex((item) => item.id === activeStage),
    [activeStage]
  );

  const stage = stages[activeIndex] || stages[0];

  useEffect(() => {
    document.documentElement.lang = project.lang;
    document.documentElement.dir = project.dir;
    document.body?.classList.toggle('is-rtl', project.lang === 'ar');
    document.body?.classList.toggle('is-ltr', project.lang !== 'ar');
  }, [project.lang, project.dir]);

  const handleStageChange = (nextStage) => {
    if (nextStage === activeStage) return;
    const nextIndex = stages.findIndex((item) => item.id === nextStage);
    setTransitionDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveStage(nextStage);
    saveActiveStage(nextStage);
  };

  return (
    <MotionConfig reducedMotion="user" transition={ndSpring}>
      <LayoutGroup id="namaa-dashboard-motion-system">
        <div className="nd-app" dir={project.dir} data-lang={project.lang} data-motion-ready="true">
          <Sidebar stages={stages} activeStage={activeStage} lang={project.lang} onStageChange={handleStageChange} />
          <main className="nd-main">
            <Topbar project={project} />
            <div className="nd-workspace">
              <div className="nd-content">
                <AnimatePresence mode="wait" custom={transitionDirection} initial={false}>
                  <StageView
                    key={stage.id}
                    stage={stage}
                    lang={project.lang}
                    project={project}
                    direction={transitionDirection}
                    reducedMotion={shouldReduceMotion}
                  />
                </AnimatePresence>
              </div>
              <RightPanel project={project} activeStageLabel={t(stage.label, project.lang)} activeStage={stage.id} />
            </div>
          </main>
          <MobileNav stages={stages} activeStage={activeStage} lang={project.lang} onStageChange={handleStageChange} />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
