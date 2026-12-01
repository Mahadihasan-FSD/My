import { motion, useTransform, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

const mask = "radial-gradient(ellipse 52% 60% at 50% 44%, #000 50%, transparent 100%)";

export const Portrait = ({ ready, sx, sy, scrollY }) => {
  const reduce = useReducedMotion();
  const x = useTransform(sx, [-0.5, 0.5], reduce ? [0, 0] : [18, -18]);
  const y = useTransform(sy, [-0.5, 0.5], reduce ? [0, 0] : [12, -12]);
  const py = useTransform(scrollY, [0, 1], reduce ? [0, 0] : [0, 120]);

  return (
    <motion.div style={{ y: py }} className="pointer-events-none absolute right-[-22%] top-[64px] aspect-square w-[118%] opacity-60 sm:right-[-6%] sm:w-[78%] sm:opacity-70 lg:bottom-0 lg:right-[3%] lg:top-auto lg:h-[90%] lg:w-auto lg:opacity-100">
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(47,123,255,0.4),transparent_65%)] blur-3xl" />
      <motion.div style={{ x, y }} className="relative h-full w-full">
        <motion.img
          src="/mahadi-portrait.webp"
          alt="Mahadi Hasan portrait"
          width="730"
          height="730"
          fetchpriority="high"
          data-testid="hero-portrait"
          initial={reduce ? false : { opacity: 0, scale: 1.08, filter: "blur(12px)" }}
          animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
          className="h-full w-full object-cover"
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        />
      </motion.div>
    </motion.div>
  );
};
