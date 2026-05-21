export const ndEase = [0.22, 1, 0.36, 1];

export const ndSpring = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.82
};

export const ndQuick = {
  duration: 0.24,
  ease: ndEase
};

export const getStageVariants = (reducedMotion = false) => ({
  enter: (direction = 1) => ({
    opacity: 0,
    x: reducedMotion ? 0 : direction * 26,
    y: reducedMotion ? 0 : 8,
    scale: reducedMotion ? 1 : 0.988,
    filter: reducedMotion ? 'none' : 'blur(10px)'
  }),
  center: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: reducedMotion ? { duration: 0.01 } : { duration: 0.34, ease: ndEase }
  },
  exit: (direction = 1) => ({
    opacity: 0,
    x: reducedMotion ? 0 : direction * -20,
    y: reducedMotion ? 0 : -4,
    scale: reducedMotion ? 1 : 0.992,
    filter: reducedMotion ? 'none' : 'blur(8px)',
    transition: reducedMotion ? { duration: 0.01 } : { duration: 0.2, ease: ndEase }
  })
});

export const getContainerStagger = (reducedMotion = false) => ({
  hidden: {},
  show: {
    transition: reducedMotion
      ? { staggerChildren: 0 }
      : { staggerChildren: 0.055, delayChildren: 0.06 }
  }
});

export const getCardVariants = (reducedMotion = false) => ({
  hidden: {
    opacity: 0,
    y: reducedMotion ? 0 : 14,
    scale: reducedMotion ? 1 : 0.985
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: reducedMotion ? { duration: 0.01 } : { duration: 0.28, ease: ndEase }
  }
});
