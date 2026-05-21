import { motion } from 'motion/react';
import { ndEase } from '../utils/motionConfig.js';

const AVATAR_SRC = 'assets/img/namaaavatar-official.png';

export function NamaaAvatar({ className = '', size = 'md', animated = true, label = 'Namaa AI' }) {
  return (
    <motion.figure
      className={`nd-namaa-avatar nd-namaa-avatar-${size} ${className}`.trim()}
      aria-label={label}
      initial={animated ? { opacity: 0, scale: 0.94 } : false}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.34, ease: ndEase }}
    >
      <span className="nd-avatar-aura" aria-hidden="true" />
      <img src={AVATAR_SRC} alt="" aria-hidden="true" loading="lazy" decoding="async" />
    </motion.figure>
  );
}
