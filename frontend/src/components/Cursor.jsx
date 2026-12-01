import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export const Cursor = () => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches && !reduce);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      const labelled = t?.closest("[data-cursor]");
      setLabel(labelled ? labelled.getAttribute("data-cursor") : "");
      setHover(Boolean(t?.closest("a, button, input, textarea")));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = label ? 88 : hover ? 52 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      <motion.div style={{ x, y }} className="absolute left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#7C5CFF]" />
      <motion.div
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, backgroundColor: label ? "rgba(124,92,255,0.92)" : "rgba(124,92,255,0)" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-[#7C5CFF]/60"
      >
        {label && <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white">{label}</span>}
      </motion.div>
    </div>
  );
};
