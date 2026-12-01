import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { Toaster } from "sonner";
import "@/App.css";
import { Cursor } from "./components/Cursor";
import { HomeNav } from "./components/HomeNav";
import { HomeHero } from "./components/sections/HomeHero";
import { About } from "./components/sections/About";
import { Marquee } from "./components/sections/Marquee";
import { Work } from "./components/sections/Work";
import { Services } from "./components/sections/Services";
import { Process } from "./components/sections/Process";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function App() {
  const reduce = useReducedMotion();
  const [introDone, setIntroDone] = useState(prefersReduced);

  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), 450);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reduce) return undefined;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, [reduce]);

  useEffect(() => {
    if (introDone) window.__lenis?.start();
    else window.__lenis?.stop();
  }, [introDone]);

  return (
    <div className="App bg-[#0A0A0B]">
      <motion.div aria-hidden data-testid="intro-fade" className="pointer-events-none fixed inset-0 z-[80] bg-black" initial={{ opacity: prefersReduced() ? 0 : 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.15 }} />
      <Cursor />
      <div className="grain" aria-hidden />
      <HomeNav ready={introDone} />
      <main>
        <HomeHero ready={introDone} />
        <About />
        <Marquee />
        <Work />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-center" toastOptions={{ style: { background: "#16161A", border: "1px solid rgba(124,92,255,0.35)", color: "#F4F4F6" } }} />
    </div>
  );
}

export default App;
