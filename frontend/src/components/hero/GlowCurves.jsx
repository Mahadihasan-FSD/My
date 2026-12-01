import { motion, useReducedMotion } from "framer-motion";

const draw = (delay, reduce) => ({
  initial: reduce ? false : { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration: 2.8, ease: [0.65, 0, 0.35, 1], delay }, opacity: { duration: 0.6, delay } },
});

export const GlowCurves = ({ ready }) => {
  const reduce = useReducedMotion();
  if (!ready) return null;
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      animate={reduce ? {} : { y: [0, -14, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="gc1" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2F7BFF" stopOpacity="0" />
          <stop offset="0.45" stopColor="#2F7BFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#9CC2FF" stopOpacity="0.6" />
        </linearGradient>
        <filter id="gblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <motion.path d="M470 900 C 650 560, 980 300, 1440 300" fill="none" stroke="url(#gc1)" strokeWidth="1.4" {...draw(0.3, reduce)} />
      <motion.path d="M960 900 C 1180 640, 1330 360, 1440 120" fill="none" stroke="url(#gc1)" strokeWidth="10" filter="url(#gblur)" {...draw(0.6, reduce)} />
      <motion.path d="M960 900 C 1180 640, 1330 360, 1440 120" fill="none" stroke="#BFD6FF" strokeWidth="1.6" {...draw(0.6, reduce)} />
      <motion.path d="M1180 0 C 1260 140, 1380 260, 1440 290" fill="none" stroke="url(#gc1)" strokeWidth="1" {...draw(1, reduce)} />
    </motion.svg>
  );
};
