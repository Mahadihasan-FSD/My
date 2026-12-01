import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { Toaster } from "sonner";
import "@/App.css";
import { Intro } from "./components/Intro";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/sections/Hero";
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
  const finishIntro = useCallback(() => setIntroDone(true), []);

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
    if (introDone) { window.__lenis?.start(); document.body.style.overflow = ""; }
    else { window.__lenis?.stop(); document.body.style.overflow = "hidden"; }
  }, [introDone]);

  return (
    <div className="App bg-[#0A0A0B]">
      <AnimatePresence>{!introDone && <Intro key="intro" onComplete={finishIntro} />}</AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav ready={introDone} />
      <main>
        <Hero ready={introDone} />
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
