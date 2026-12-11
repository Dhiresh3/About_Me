import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Interactive magnetic button or link that gently pulls toward the cursor on hover.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  target,
  rel,
  type = 'button',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variants = {
    primary:
      'bg-[#0F172A] text-cyan-50 border border-slate-900 shadow-lg shadow-cyan-900/15 hover:bg-[#0E7490] hover:border-cyan-700 hover:shadow-cyan-500/25',
    secondary:
      'bg-white/75 backdrop-blur-md text-[#0F172A] border border-cyan-700/25 shadow-md shadow-slate-900/5 hover:border-cyan-500 hover:bg-white',
    cyan:
      'bg-gradient-to-r from-cyan-600 to-sky-600 text-white border border-cyan-500/40 shadow-lg shadow-cyan-500/25 hover:from-cyan-500 hover:to-blue-600',
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500';

  const MotionTag = href ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      type={href ? undefined : type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 18, mass: 0.5 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
