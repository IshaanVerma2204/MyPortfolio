import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, MotionConfig, useInView, useScroll, useSpring } from 'framer-motion';
import {
  Github, Linkedin, Mail, ArrowUpRight, ArrowRight, Menu, X, MapPin, Copy, Check, GraduationCap, Award,
} from 'lucide-react';
import {
  profile, stats, experience, featuredProjects, moreProjects, skills, marquee, education, certs,
  type Experience, type Project,
} from './data';

const NAV = [
  { id: 'work', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const ease = [0.22, 1, 0.36, 1] as const;

// ─── Small helpers ────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </motion.div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-muted border border-line bg-white/[0.02]">{children}</span>;
}

function SectionHead({ index, label, title }: { index: string; label: string; title: ReactNode }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="font-mono text-xs tracking-widest uppercase text-muted mb-4">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.02]">{title}</h2>
    </Reveal>
  );
}

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now(), dur = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}

function Clock() {
  const fmt = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const i = setInterval(() => setT(fmt()), 15000); return () => clearInterval(i); }, []);
  return <span>{t} IST</span>;
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <>
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[60]" style={{ scaleX: progress }} />
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-bg/80 backdrop-blur-xl border-b border-line' : 'border-b border-transparent'}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-ink text-bg grid place-items-center font-display font-bold text-sm group-hover:bg-accent transition-colors">IV</span>
            <span className="font-medium text-sm text-ink hidden sm:block">Ishaan Verma</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n, i) => (
              <a key={n.id} href={`#${n.id}`} className="px-3 py-2 text-sm text-muted hover:text-ink transition-colors">
                <span className="font-mono text-[10px] text-accent mr-1">0{i + 1}</span>{n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden lg:block font-mono text-xs text-muted"><Clock /></span>
            <a href={`mailto:${profile.email}`} className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-bg text-sm font-medium hover:bg-accent transition-colors">
              Let's talk <ArrowUpRight size={15} />
            </a>
            <button onClick={() => setOpen(true)} className="md:hidden p-2 -mr-2 text-ink" aria-label="Open menu"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-bg flex flex-col px-6 pt-5 pb-10">
            <div className="flex justify-between items-center">
              <span className="w-8 h-8 rounded-lg bg-ink text-bg grid place-items-center font-display font-bold text-sm">IV</span>
              <button onClick={() => setOpen(false)} className="p-2 -mr-2 text-ink" aria-label="Close menu"><X size={24} /></button>
            </div>
            <nav className="flex flex-col mt-12 flex-1">
              {NAV.map((n, i) => (
                <motion.a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i + 0.05, ease }}
                  className="flex items-baseline gap-4 py-4 border-b border-line font-display text-4xl font-semibold text-ink">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>{n.label}
                </motion.a>
              ))}
            </nav>
            <div className="flex gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-full border border-line grid place-items-center text-ink"><Github size={20} /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-full border border-line grid place-items-center text-ink"><Linkedin size={20} /></a>
              <a href={`mailto:${profile.email}`} className="flex-[2] py-3 rounded-full bg-accent text-bg font-semibold grid place-items-center">Email me</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, []);
  const current = experience.find(e => e.current);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 px-5 sm:px-8 overflow-hidden">
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="hero-spotlight absolute inset-0 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-line bg-surface/70 backdrop-blur text-xs text-muted mb-10">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-70" />
            <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
          </span>
          Open to full-time roles &amp; collaborations
        </motion.div>

        <h1 className="font-display font-semibold tracking-tight text-ink leading-[0.95] text-[18vw] sm:text-[11vw] lg:text-[8.5rem]">
          {['Ishaan', 'Verma'].map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease }}>
                {i === 1 ? <>{w}<span className="text-accent">.</span></> : w}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid md:grid-cols-12 gap-10 items-end">
          <motion.div className="md:col-span-7" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }}>
            <p className="text-xl sm:text-2xl text-ink leading-snug max-w-xl">
              Full stack AI engineer building <em className="font-serif text-accent">agentic systems</em> and the infrastructure that keeps them fast, cheap, and reliable.
            </p>
            <p className="mt-5 text-muted max-w-lg leading-relaxed">{profile.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:bg-ink transition-colors">
                See my work <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line text-ink hover:border-ink transition-colors">
                <Github size={17} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line text-ink hover:border-ink transition-colors">
                <Linkedin size={17} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {current && (
            <motion.a href="#work" className="md:col-span-5 group block rounded-2xl border border-line bg-surface/80 backdrop-blur p-6 hover:border-accent/60 transition-colors"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }}>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
                <span>Currently</span>
                <ArrowUpRight size={16} className="text-muted group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="mt-4 text-lg text-ink font-medium">{current.role}</p>
              <p className="text-accent">@ {current.company}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {current.metrics?.slice(2).map(m => (
                  <div key={m.label} className="rounded-xl bg-bg/60 border border-line px-3 py-2.5">
                    <p className="font-display text-xl font-semibold text-ink">{m.value}</p>
                    <p className="text-[11px] text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-muted"><MapPin size={12} />{profile.location} · <Clock /></p>
            </motion.a>
          )}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative border-y border-line py-5 overflow-hidden bg-surface/40 marquee-mask">
      <div className="flex w-max animate-marquee gap-10">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl sm:text-3xl text-muted/80 whitespace-nowrap">
            {m}<span className="text-accent text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="px-5 sm:px-8 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 border-l border-t border-line">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="border-r border-b border-line p-6 sm:p-8">
            <p className="font-display text-4xl sm:text-5xl font-semibold text-ink tracking-tight">
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
            </p>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────
function ExperienceRow({ job, i }: { job: Experience; i: number }) {
  return (
    <Reveal delay={i * 0.05} className="grid md:grid-cols-12 gap-6 md:gap-10 py-10 sm:py-12 border-t border-line">
      <div className="md:col-span-4">
        <div className="md:sticky md:top-24">
          <p className="font-mono text-xs text-muted">{job.period}</p>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink">{job.company}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
            {job.current && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-300 border border-emerald-400/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />Current
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="md:col-span-8">
        <p className="text-lg text-accent font-medium">{job.role}</p>
        {job.summary && <p className="mt-2 text-ink/90 leading-relaxed">{job.summary}</p>}
        {job.metrics && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-line bg-line">
            {job.metrics.map(m => (
              <div key={m.label} className="bg-surface p-4">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-ink">{m.value}</p>
                <p className="mt-1 text-xs text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        )}
        <ul className="mt-6 space-y-3">
          {job.points.map((p, k) => (
            <li key={k} className="flex gap-3 text-muted leading-relaxed">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">{job.stack.map(s => <Tag key={s}>{s}</Tag>)}</div>
      </div>
    </Reveal>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function FeaturedProject({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={0.05}>
      <a href={p.link} target="_blank" rel="noopener noreferrer"
        className="group relative grid lg:grid-cols-12 gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-10 overflow-hidden hover:border-accent/50 transition-colors">
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-accent/0 group-hover:bg-accent/10 blur-3xl transition-colors duration-700 pointer-events-none" />
        <div className="lg:col-span-7 relative">
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-accent">0{i + 1}</span><span className="w-8 h-px bg-line" /><span>{p.type}</span>
          </div>
          <h3 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-ink tracking-tight flex items-center gap-3">
            {p.title}
            <ArrowUpRight className="w-8 h-8 text-muted group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
          </h3>
          <p className="mt-4 text-muted leading-relaxed max-w-xl">{p.desc}</p>
          <div className="mt-6 flex flex-wrap gap-2">{p.tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="rounded-2xl border border-line bg-bg/70 p-5 font-mono text-[13px]">
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-line" /><span className="w-2.5 h-2.5 rounded-full bg-line" /><span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
            </div>
            <p className="text-muted/70">// highlights</p>
            <ul className="mt-2 space-y-3">
              {p.highlights?.map(h => (
                <li key={h} className="flex gap-2 text-ink/85 leading-relaxed"><span className="text-accent">→</span>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

function SmallProject({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 4) * 0.05}>
      <a href={p.link} target="_blank" rel="noopener noreferrer"
        className="group h-full flex flex-col rounded-2xl border border-line bg-surface/60 p-5 hover:bg-surface hover:border-ink/30 transition-colors">
        <div className="flex justify-between items-start gap-3">
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider">{p.type}</p>
          <ArrowUpRight size={16} className="text-muted group-hover:text-accent shrink-0 transition-colors" />
        </div>
        <h4 className="mt-3 text-lg font-semibold text-ink">{p.title}</h4>
        <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{p.desc}</p>
        <p className="mt-4 font-mono text-[11px] text-muted/80">{p.tags.join(' · ')}</p>
      </a>
    </Reveal>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard unavailable */ }
  };
  return (
    <button onClick={copy} className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line text-ink hover:border-ink transition-colors">
      {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
      {copied ? 'Copied!' : 'Copy email'}
    </button>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-ink font-sans selection:bg-accent selection:text-bg">
        <div className="noise" aria-hidden />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Stats />

          <section id="work" className="px-5 sm:px-8 py-20 sm:py-28 scroll-mt-16">
            <div className="max-w-6xl mx-auto">
              <SectionHead index="01" label="Experience" title={<>Where I've been <em className="font-serif font-normal text-accent">shipping</em></>} />
              <div className="border-b border-line">
                {experience.map((job, i) => <ExperienceRow key={job.company} job={job} i={i} />)}
              </div>
            </div>
          </section>

          <section id="projects" className="px-5 sm:px-8 py-20 sm:py-28 scroll-mt-16">
            <div className="max-w-6xl mx-auto">
              <SectionHead index="02" label="Projects" title={<>Selected <em className="font-serif font-normal text-accent">work</em></>} />
              <div className="space-y-6">
                {featuredProjects.map((p, i) => <FeaturedProject key={p.title} p={p} i={i} />)}
              </div>
              <Reveal className="mt-20 mb-8 flex items-end justify-between gap-4">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">More projects</h3>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors">
                  All repos on GitHub <ArrowUpRight size={15} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Reveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {moreProjects.map((p, i) => <SmallProject key={p.title} p={p} i={i} />)}
              </div>
            </div>
          </section>

          <section id="skills" className="px-5 sm:px-8 py-20 sm:py-28 scroll-mt-16">
            <div className="max-w-6xl mx-auto">
              <SectionHead index="03" label="Skills" title={<>The <em className="font-serif font-normal text-accent">toolkit</em></>} />
              <div className="border-t border-line">
                {Object.entries(skills).map(([cat, items], i) => (
                  <Reveal key={cat} delay={i * 0.05} className="grid md:grid-cols-12 gap-4 py-6 border-b border-line">
                    <p className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-muted pt-2">{cat}</p>
                    <div className="md:col-span-9 flex flex-wrap gap-2">
                      {items.map(s => (
                        <span key={s} className="px-3.5 py-1.5 rounded-full border border-line text-sm text-ink/90 hover:border-accent hover:text-accent transition-colors cursor-default">{s}</span>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="mt-16 grid lg:grid-cols-2 gap-6">
                <Reveal className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted"><GraduationCap size={16} className="text-accent" />Education</div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ink">{education.school}</h3>
                  <p className="mt-1 text-muted">{education.degree}</p>
                  <div className="mt-6 flex items-end justify-between">
                    <span className="font-mono text-xs text-muted">{education.period}</span>
                    <span className="text-right"><span className="font-display text-4xl font-semibold text-accent">{education.gpa}</span><span className="text-muted text-sm"> CGPA</span></span>
                  </div>
                  <div className="mt-6 pt-6 border-t border-line">
                    <p className="text-ink font-medium">{education.school2}</p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-bg/60 border border-line p-3"><p className="font-display text-2xl font-semibold text-ink">{education.class12}</p><p className="text-xs text-muted">Class 12 (PCMB)</p></div>
                      <div className="rounded-xl bg-bg/60 border border-line p-3"><p className="font-display text-2xl font-semibold text-ink">{education.class10}</p><p className="text-xs text-muted">Class 10</p></div>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={0.08} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted"><Award size={16} className="text-accent" />Certifications</div>
                  <ul className="mt-4">
                    {certs.map(c => (
                      <li key={c.name} className="flex items-start justify-between gap-4 py-3 border-b border-line last:border-0">
                        <div>
                          <p className="text-sm text-ink font-medium leading-snug">{c.name}</p>
                          <p className="text-xs text-muted mt-0.5">{c.issuer}{c.date && ` · ${c.date}`}</p>
                        </div>
                        {c.score && <span className="font-mono text-sm text-accent shrink-0">{c.score}</span>}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </section>

          <section id="contact" className="px-5 sm:px-8 py-24 sm:py-36 scroll-mt-16 border-t border-line">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-xs tracking-widest uppercase text-muted mb-6"><span className="text-accent">04</span> / Contact</p>
                <h2 className="font-display font-semibold tracking-tight text-ink leading-[0.95] text-6xl sm:text-8xl lg:text-9xl">
                  Let's build<br /><em className="font-serif font-normal text-accent">something.</em>
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-12 grid md:grid-cols-12 gap-8 items-end">
                <div className="md:col-span-7">
                  <p className="text-muted text-lg max-w-md">Open to full-time roles, internships, and interesting problems in AI systems and backend engineering.</p>
                  <a href={`mailto:${profile.email}`} className="mt-6 inline-block font-display text-2xl sm:text-4xl text-ink underline decoration-line decoration-2 underline-offset-8 hover:decoration-accent transition-colors break-all">{profile.email}</a>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:bg-ink transition-colors"><Mail size={17} />Say hello</a>
                    <CopyEmail />
                  </div>
                </div>
                <div className="md:col-span-5 flex flex-col gap-0 border-t border-line">
                  {[
                    { label: 'GitHub', href: profile.github, Icon: Github },
                    { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
                    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, Icon: ArrowUpRight },
                  ].map(({ label, href, Icon }) => (
                    <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="group flex items-center justify-between py-4 border-b border-line text-ink hover:text-accent transition-colors">
                      <span className="text-lg">{label}</span>
                      <Icon size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="px-5 sm:px-8 py-8 border-t border-line">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-muted">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>{profile.location} · <Clock /></span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
