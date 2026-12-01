import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowUpRight, Copy, Check, Loader2 } from "lucide-react";
import { SectionHead } from "../SectionHead";
import { Reveal } from "../motion/Reveal";
import { Magnetic } from "../motion/Magnetic";
import { site, socials } from "../../data/site";

const API = process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api` : "";
const empty = { name: "", email: "", message: "", company: "" };

const Field = ({ label, id, textarea, ...props }) => {
  const Comp = textarea ? "textarea" : "input";
  return (
    <label htmlFor={id} className="group block border-b border-white/15 pb-3 transition-colors focus-within:border-[#7C5CFF]">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#A1A1B0] group-focus-within:text-[#7C5CFF]">{label}</span>
      <Comp id={id} data-testid={`contact-${id}-input`} {...props} className={`mt-2 w-full resize-none bg-transparent font-display text-xl text-[#F4F4F6] placeholder:text-[#5A5A6E] focus:outline-none sm:text-2xl ${textarea ? "h-28" : ""}`} />
    </label>
  );
};

export const Contact = () => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return toast.error("Please tell me your name.");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return toast.error("Please enter a valid email.");
    if (form.message.trim().length < 10) return toast.error("Message should be at least 10 characters.");
    if (!API) return toast.error(`Form unavailable — email me at ${site.email}`);
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent. I'll get back to you soon.");
      setForm(empty);
    } catch (err) {
      toast.error(err?.response?.data?.detail && typeof err.response.data.detail === "string" ? err.response.data.detail : `Something went wrong — email me at ${site.email}`);
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { toast.error("Couldn't copy"); }
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 md:py-40">
      <div className="pointer-events-none absolute right-0 top-20 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.18),transparent_65%)] blur-2xl" />
      <SectionHead no="05" eyebrow="Contact" lines={["Have a project?", "Let's make it memorable."]} />
      <div className="relative grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A1A1B0]">Email</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a data-testid="contact-email-link" href={`mailto:${site.email}`} className="break-all font-display text-2xl font-medium text-[#F4F4F6] transition-colors hover:text-[#7C5CFF] sm:text-3xl">{site.email}</a>
              <button data-testid="contact-copy-email-button" onClick={copy} aria-label="Copy email" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#F4F4F6] transition-colors hover:border-[#7C5CFF]">
                {copied ? <Check size={16} className="text-[#7C5CFF]" /> : <Copy size={16} />}
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A1A1B0]">Elsewhere</p>
            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} data-testid={`social-link-${s.label.toLowerCase()}`} className="group flex items-center justify-between py-4 text-[#F4F4F6]">
                    <span className="font-display text-lg transition-transform duration-500 group-hover:translate-x-2">{s.label}</span>
                    <ArrowUpRight size={18} className="text-[#A1A1B0] transition-all duration-500 group-hover:rotate-45 group-hover:text-[#7C5CFF]" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="md:col-span-7">
          <form data-testid="contact-form" onSubmit={submit} className="space-y-8 rounded-[28px] border border-white/10 bg-[#111114]/70 p-6 backdrop-blur-xl sm:p-10" noValidate>
            <div className="grid gap-8 sm:grid-cols-2">
              <Field label="Your name" id="name" value={form.name} onChange={set("name")} placeholder="Jane Doe" autoComplete="name" />
              <Field label="Email" id="email" type="email" value={form.email} onChange={set("email")} placeholder="jane@company.com" autoComplete="email" />
            </div>
            <Field label="Project details" id="message" textarea value={form.message} onChange={set("message")} placeholder="Tell me about your idea, timeline and goals..." />
            <input type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} className="hidden" aria-hidden />
            <Magnetic strength={0.2}>
              <button data-testid="contact-submit-button" type="submit" disabled={loading} className="group flex items-center gap-3 rounded-full bg-[#7C5CFF] px-8 py-4 text-sm font-semibold text-white shadow-[0_0_40px_rgba(124,92,255,0.35)] transition-opacity disabled:opacity-60">
                {loading ? <Loader2 size={18} className="animate-spin" /> : null}
                {loading ? "Sending..." : "Send message"}
                {!loading && <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />}
              </button>
            </Magnetic>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
