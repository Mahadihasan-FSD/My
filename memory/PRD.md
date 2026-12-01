# PRD — Mahadi Hasan Cinematic Portfolio

## Original problem statement
Build a landing page: আমি Mahadi Hasan, UI/UX Designer & Frontend Developer। আমার জন্য একটি dark-theme, cinematic personal portfolio website বানাও। Tech: React + Vite + Tailwind CSS + Framer Motion (GSAP optional). Language: English only. Brand: Tagline "I design interfaces people remember, and build them to perform."; #0A0A0B bg, off-white text, accent #7C5CFF; Space Grotesk + Inter. Sections: Hero (big name, role, floating orbs, CTA View Work/Contact), About (bio, photo placeholder, skills & tools Figma, React, Tailwind, Framer Motion, Supabase, TypeScript, Vite), Selected Work (Eleven Nation elevennation.shop, AEVY Fragrance aevyfragrance.shop — cinematic cards, hover preview, role, tech, live link), Services (UI/UX, Frontend, Full Stack), Process (Research → Design → Build → Launch), Contact (form + uimahadihasan@gmail.com + social placeholders), Footer. Animation: hero text reveal, floating/parallax, scroll reveals, Lenis, custom cursor, magnetic buttons, card scale + image reveal, cinematic intro, reduced-motion. Mobile-first, Lighthouse 90+, SEO/OG, reusable components, project data in separate file, working contact form.

User choices: built-in contact form emailing the owner; live-site screenshots for project cards; social links placeholder (#).

## Architecture
- Frontend: CRA (platform template, not Vite) + Tailwind + framer-motion + lenis. Data in `src/data/projects.js`, `src/data/site.js`. Components in `src/components/` (Intro, Cursor, Nav, Logo, motion/Reveal, motion/Magnetic, sections/*).
- Backend: FastAPI `POST /api/contact` → stores in `contact_messages` + sends email via Emergent managed Resend (`email_service.py`) to OWNER_EMAIL. Honeypot + 5 msgs/10min per IP.
- Screenshots of live sites saved at `public/work/*.webp`.

## Implemented (2026-12-01)
- Cinematic intro (counter + monogram, curtain lift), kinetic hero (char-stagger mask reveal, 3D mouse tilt, parallax orbs, rotating badge), About, editorial marquee, Work cards (clip-path reveal, parallax, spotlight hover, VIEW cursor), Services bento, Process timeline with scroll-drawn line, Contact form (real email verified 202), Footer. SVG MH favicon, SEO/OG/JSON-LD meta, reduced-motion support.

## Implemented (2026-12-01, iteration 2 — new home hero)
- Hero rebuilt to match user's reference: MH. nav with active underline, "Available for projects" pill, dark/light theme toggle (saved), wide extra-bold name (Archivo), italic serif headline (Instrument Serif), user portrait (cropped from upload → `public/mahadi-portrait.webp`), drawn/floating blue glow curves, mouse depth, scroll fade+scale, Selected Works slider (counter uses real project count: 01/02), black fade-in on load.
- Light mode applies site-wide via CSS overrides in index.css; rest of site keeps violet accent.

## Backlog
- P1: Real portrait photo, real social links, confirm project tech stacks, absolute OG image URL after domain is known
- P2: Case study detail pages, admin inbox for messages, Lighthouse tuning pass
