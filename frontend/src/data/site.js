import { PenTool, Code2, Layers, Search, Figma, Rocket } from "lucide-react";

export const site = {
  name: "Mahadi Hasan",
  role: "UI/UX Designer & Frontend Developer",
  tagline: "I design interfaces people remember, and build them to perform.",
  email: "uimahadihasan@gmail.com",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export const tools = ["Figma", "React", "Tailwind CSS", "Framer Motion", "Supabase", "TypeScript", "Vite"];

export const skills = ["Interface Design", "Design Systems", "Prototyping", "Motion Design", "Responsive Frontend", "Performance"];

export const services = [
  {
    no: "01",
    icon: PenTool,
    title: "UI/UX Design",
    text: "Research-led interfaces with a clear point of view — from wireframes and flows to polished, motion-ready design systems in Figma.",
    items: ["User flows & wireframes", "Visual & interaction design", "Design systems", "Interactive prototypes"],
  },
  {
    no: "02",
    icon: Code2,
    title: "Frontend Development",
    text: "Pixel-faithful, accessible and fast React builds with purposeful animation.",
    items: ["React + TypeScript", "Tailwind CSS", "Framer Motion", "Lighthouse 90+"],
  },
  {
    no: "03",
    icon: Layers,
    title: "Full Stack Development",
    text: "End-to-end products: auth, databases, APIs and storefronts wired to a frontend that feels effortless.",
    items: ["Supabase & APIs", "Auth & data", "E-commerce flows", "Deployment"],
  },
];

export const steps = [
  { no: "01", icon: Search, title: "Research", text: "Understand the people, the business and the problem before a single pixel moves." },
  { no: "02", icon: Figma, title: "Design", text: "Shape flows, systems and visuals — then prototype the motion that brings them alive." },
  { no: "03", icon: Code2, title: "Build", text: "Translate design into clean, reusable, performant code with care for every detail." },
  { no: "04", icon: Rocket, title: "Launch", text: "Test, optimise and ship — then measure and refine what real users experience." },
];

export const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "Behance", href: "#" },
  { label: "GitHub", href: "#" },
];
