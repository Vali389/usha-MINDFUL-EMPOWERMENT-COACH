import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Menu, X, Phone, Mail, Instagram, Check, Sparkles, Brain, Heart, Users, Mic,
  Briefcase, Palette, Home, Wallet, TrendingUp, Award, ArrowRight, ChevronDown, Globe, Star,
  Activity, Zap, Moon, Sun, ShieldCheck, Target, Clock, ArrowUp, MapPin,
} from "lucide-react";
import logoImg from "@/assets/usha_logo.jpg";
import portraitImg from "@/assets/usha_portrait.jpg";

const logo = { url: logoImg };
const portrait = { url: portraitImg };

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Usha Patta — Mindful Empowerment Coach & Art Mentor" },
      { name: "description", content: "Turn your passion into profit, online art classes for ages 5+, Neuro Gym meditation and empowerment programs with Usha Patta." },
      { property: "og:title", content: "Usha Patta — Mindful Empowerment Coach & Art Mentor" },
      { property: "og:description", content: "Empowering Minds. Transforming Lives. Creating Independent Futures." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = "916300173482";
const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const NAV = [
  ["Home", "#home"], ["Services", "#services"], ["Passion into Profit", "#profit"],
  ["Online Art Classes", "#art"], ["Neuro Gym", "#neuro"], ["About Usha", "#about"],
] as const;

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
      <Sparkles className="h-3.5 w-3.5" />{children}
    </span>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

const goldBtn = "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition hover:scale-[1.03] hover:brightness-110";
const ghostBtn = "inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-7 py-3.5 text-sm font-semibold text-foreground transition hover:bg-primary/10";
const card = "rounded-2xl border border-border bg-card/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold";

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [inquiry, setInquiry] = useState<string | null>(null);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "border-b border-border bg-background/85 backdrop-blur-xl" : ""}`}>
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <img src={logo.url} alt="Usha Patta logo" className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-primary/40" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-lg font-bold text-gold">Usha Patta</span>
              <span className="block truncate text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Mindful Empowerment</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setInquiry("General Enrollment")} className={`${goldBtn} hidden px-5 py-2.5 sm:inline-flex`}>Enroll Now</button>
            <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-full border border-border p-2.5 lg:hidden"><Menu className="h-5 w-5" /></button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl lg:hidden">
          <div className="flex justify-end p-5"><button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-full border border-border p-2.5"><X className="h-5 w-5" /></button></div>
          <nav className="flex flex-col items-center gap-6 pt-6">
            {NAV.map(([l, h], i) => <a key={h} href={h} onClick={() => setOpen(false)} style={{ animationDelay: `${i * 60}ms` }} className="animate-fadeup text-2xl font-semibold">{l}</a>)}
            <button onClick={() => { setOpen(false); setInquiry("General Enrollment"); }} className={goldBtn}>Enroll Now</button>
          </nav>
        </div>
      )}

      {/* HERO */}
      <section id="home" className="relative flex min-h-screen items-center pt-28 pb-16">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px] animate-glow" />
          <img src={logo.url} alt="" className="absolute -right-40 top-20 h-[640px] w-[640px] rounded-full object-cover opacity-[0.07] animate-spin-slow" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="animate-fadedown"><Eyebrow>Impact-Certified Trainer</Eyebrow></div>
            <h1 className="animate-fadeup mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: "120ms" }}>
              <span className="text-gold">USHA PATTA</span><br />
              <span className="text-3xl sm:text-4xl lg:text-5xl">Mindful Empowerment Coach &amp; Art Mentor</span>
            </h1>
            <div className="animate-fadeup mt-6 flex flex-wrap gap-2" style={{ animationDelay: "260ms" }}>
              {["Motivational Speaker", "NLP Practitioner", "Art Therapist", "Meditation Trainer", "Impact-Certified Trainer"].map((t) => (
                <span key={t} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">{t}</span>
              ))}
            </div>
            <p className="animate-fadeup mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl" style={{ animationDelay: "380ms" }}>
              Empowering Minds. Transforming Lives. <span className="text-foreground">Creating Independent Futures.</span>
            </p>
            <div className="animate-fadeup mt-9 flex flex-wrap gap-3" style={{ animationDelay: "500ms" }}>
              <button onClick={() => setInquiry("General Enrollment")} className={goldBtn}>Enroll Now <ArrowRight className="h-4 w-4" /></button>
              <a href="#services" className={ghostBtn}>Explore Programs</a>
            </div>
          </div>
          <div className="animate-zoomin relative mx-auto w-full max-w-md" style={{ animationDelay: "200ms" }}>
            <div className="absolute -inset-3 rounded-[2rem] bg-gold opacity-60 blur-2xl animate-glow" />
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-primary/70 p-1.5 bg-gold">
              <div className="overflow-hidden rounded-[1.7rem]">
                <img src={portrait.url} alt="Usha Patta" fetchPriority="high" className="aspect-[4/5] w-full object-cover animate-kenburns" />
              </div>
            </div>
            <div className="absolute -left-6 bottom-10 flex items-center gap-3 rounded-2xl border border-primary/40 bg-card/90 px-4 py-3 shadow-gold backdrop-blur animate-fadeup" style={{ animationDelay: "800ms" }}>
              <Award className="h-7 w-7 text-primary" /><div><p className="text-sm font-bold">IMPACT International</p><p className="text-xs text-muted-foreground">Certified Trainer</p></div>
            </div>
            <div className="absolute -right-4 top-8 flex items-center gap-2 rounded-2xl border border-primary/40 bg-card/90 px-4 py-3 shadow-gold backdrop-blur animate-fadedown" style={{ animationDelay: "950ms" }}>
              <Check className="h-5 w-5 text-primary" /><p className="text-sm font-bold">NLP Practitioner</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {[["15+", "Years Experience"], ["5+", "Countries Taught"], ["Age 5+", "Children & Elders"], ["1:1", "Personal Sessions"]].map(([n, l], i) => (
            <Reveal key={l} delay={i * 100} className="text-center">
              <p className="text-3xl font-extrabold text-gold sm:text-4xl">{n}</p><p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Services onEnroll={setInquiry} />
      <Profit onEnroll={setInquiry} />
      <ArtClasses onEnroll={setInquiry} />
      <NeuroGym onEnroll={setInquiry} />
      <About />
      <Testimonials />
      <Faq />
      <Contact />

      <Footer onEnroll={setInquiry} />

      <a href={waLink("Hello Usha, I would like to know more about your programs.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_25px_rgba(37,211,102,0.5)] transition duration-300 hover:scale-110 hover:brightness-110">
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {inquiry && <InquiryModal course={inquiry} onClose={() => setInquiry(null)} />}
    </div>
  );
}

type EnrollProps = { onEnroll: (c: string) => void };

function Profit({ onEnroll }: EnrollProps) {
  const tiers = [
    { name: "Basic Level", tag: "Perfect for Beginners", items: ["Foundations of Drawing", "Shapes, Lines & Shading", "Coloring Techniques", "Creative Projects"] },
    { name: "Intermediate Level", tag: "Take Your Skills Further", items: ["Advanced Drawing", "Composition & Perspective", "Color Theory", "Mixed Media"], featured: true },
    { name: "Advance Level", tag: "Master & Teach Like a Pro", items: ["Professional Techniques", "Acrylics, Watercolors, Oil Pastels & More", "Art Teaching Skills", "Build Your Art Brand"] },
  ];
  const why = [[Home, "Learn & Teach from Home"], [Users, "Start Online & Offline Classes"], [Wallet, "Earn From Your Passion"], [TrendingUp, "Financial Independence"], [Star, "Personal Growth & Confidence"]] as const;
  return (
    <section id="profit" className="mx-auto max-w-7xl px-5 py-24">
      <SectionHead eyebrow="Art Teacher & Career Training"
        title={<>Turn Your Passion Into <span className="text-gold">Profit</span></>}
        sub="Art Can Be Your Career, Purpose & Financial Freedom! Learn | Teach | Earn | Become Financially Strong from Home — for all women & men aged 20+." />
      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 120}>
            <div className={`${card} relative flex h-full flex-col ${t.featured ? "border-primary/60 bg-secondary" : ""}`}>
              {t.featured && <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary-foreground">Most Popular</span>}
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Level {i + 1}</p>
              <h3 className="mt-2 text-2xl font-bold">{t.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.tag}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {t.items.map((x) => <li key={x} className="flex gap-3 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{x}</li>)}
              </ul>
              <button onClick={() => onEnroll(`Passion Into Profit — ${t.name}`)} className={`mt-8 ${t.featured ? goldBtn : ghostBtn}`}>Enroll in {t.name}</button>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16">
        <h3 className="mb-8 text-center text-2xl font-bold">Why Choose This Program?</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {why.map(([I, l]) => (
            <div key={l} className="rounded-2xl border border-border bg-card/60 p-5 text-center transition hover:border-primary/50">
              <I className="mx-auto h-7 w-7 text-primary" /><p className="mt-3 text-sm font-medium">{l}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function ArtClasses({ onEnroll }: EnrollProps) {
  const plans = ["1 Class / Week", "2 Classes / Week", "3 Classes / Week", "4 Classes / Week"];
  const mediums = ["Acrylic", "Oil Pastels", "Colored Pencils", "Watercolors", "Gouache", "Pencil Shading", "Charcoal Pencil", "& more"];
  return (
    <section id="art" className="border-y border-border bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Usha Artworks" title={<>Online Art Classes for <span className="text-gold">Ages 5+</span></>}
          sub="Nurturing Creativity. Inspiring Futures. For children & elders — teaching students across India, USA, Canada, Singapore & other countries." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["Fun", "Creative", "Interactive", "Personalized"].map((p, i) => (
            <Reveal key={p} delay={i * 90}><div className={`${card} text-center`}><Palette className="mx-auto h-8 w-8 text-primary" /><p className="mt-3 text-lg font-bold">{p}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="text-2xl font-bold">Class Plans</h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {plans.map((p) => (
                <button key={p} onClick={() => onEnroll(`Online Art Classes — ${p}`)} className="group rounded-2xl border border-border bg-background p-5 text-left transition hover:border-primary hover:shadow-gold">
                  <p className="text-lg font-bold">{p}</p><p className="mt-1 inline-flex items-center gap-1 text-xs text-primary">Enquire <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" /></p>
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <h3 className="text-2xl font-bold">Mediums Covered</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {mediums.map((m) => <span key={m} className="rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm">{m}</span>)}
            </div>
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-primary/40 bg-background p-5">
              <Globe className="h-10 w-10 shrink-0 text-primary" />
              <div className="min-w-0"><p className="text-xl font-bold text-gold">15+ Years Experience</p><p className="text-sm text-muted-foreground">India · USA · Canada · Singapore & more</p></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function NeuroGym({ onEnroll }: EnrollProps) {
  const map = [
    ["Stress & Panic", "Deep Inner Calm"],
    ["Anxiety & Restlessness", "Laser Focus & Presence"],
    ["Overthinking & Rumination", "Crystal Clarity"],
    ["Brain Fog & Distraction", "Sharp Cognitive Recall"],
    ["Emotional Fatigue", "Balanced Inner Resilience"],
    ["Self-Doubt & Low Self-Worth", "Unshakable Confidence"],
    ["Irregular Sleep & Insomnia", "Deep Restorative Delta Sleep"],
    ["Negative Thought Loops", "Empowered Positive Mindset"],
  ];

  const pillars = [
    {
      icon: Sun,
      time: "Morning Priming · 15 Mins",
      title: "Alpha Brainwave Activation",
      desc: "Awaken your neurological faculties with focused breathwork and conscious grounding to start each morning in total flow.",
    },
    {
      icon: Zap,
      time: "Midday Reset · 10 Mins",
      title: "Thought Detox & Clarity Drill",
      desc: "Instantly halt mental clutter, quiet the inner critic, and regain sharp focus in high-pressure work or life moments.",
    },
    {
      icon: ShieldCheck,
      time: "Evening Practice · 15 Mins",
      title: "Emotional Equilibrium",
      desc: "Targeted NLP reframing techniques that release trapped frustration, anxiety, and overwhelm within minutes.",
    },
    {
      icon: Moon,
      time: "Night Induction · 20 Mins",
      title: "Delta Sleep Reset Protocol",
      desc: "Deep somatic nervous system down-regulation to quiet racing thoughts and induce restorative, deep uninterrupted sleep.",
    },
  ];

  const steps = [
    {
      icon: Brain,
      title: "Cognitive Pattern Diagnosis",
      desc: "Identify individual subconscious triggers, stress anchors, and sleep-disrupting patterns with Usha's expert assessment.",
    },
    {
      icon: Sparkles,
      title: "Customized Mental Conditioning",
      desc: "Engage in daily 15-20 minute guided mental drills, binaural-enhanced breathing, and neuro-meditations.",
    },
    {
      icon: Zap,
      title: "Neuroplastic Rewiring",
      desc: "Replace reactive anxiety loops with automatic calm responses, creating permanent pathways of emotional strength.",
    },
    {
      icon: Award,
      title: "Peak Mind Mastery & Living",
      desc: "Experience uninterrupted sleep, laser-sharp focus, creative breakthroughs, and joyous everyday living.",
    },
  ];

  const programs = [
    {
      title: "21-Day Mind & Sleep Challenge",
      tag: "Most Popular",
      desc: "Comprehensive daily conditioning framework with audio modules, group sessions, and habit tracking for instant relief from stress and insomnia.",
      features: [
        "Daily 15-min guided Neuro audio routines",
        "Weekly live group meditation with Usha",
        "Sleep cycle reset protocols & tracker",
        "WhatsApp community accountability group",
      ],
      popular: true,
    },
    {
      title: "1:1 Intensive Neuro Coaching",
      tag: "Personalized",
      desc: "Direct private mentorship with Usha Patta tailored to deep emotional release, overcoming trauma/grief, and career confidence.",
      features: [
        "Four 60-min personalized 1:1 sessions",
        "Customized NLP & Meditation blueprint",
        "Direct WhatsApp voice note guidance",
        "Personalized sleep & anxiety toolkit",
      ],
      popular: false,
    },
    {
      title: "Student & Youth Mind Mastery",
      tag: "Focus & Memory",
      desc: "Specialized cognitive conditioning designed for teens and students facing exam stress, attention deficit, and study fatigue.",
      features: [
        "Memory enhancement & retention drills",
        "Exam anxiety & fear eradication",
        "Study stamina & digital detox tactics",
        "Self-belief & public speaking confidence",
      ],
      popular: false,
    },
  ];

  return (
    <section id="neuro" className="relative mx-auto max-w-7xl px-5 py-24">
      {/* Background glow effect */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <SectionHead
        eyebrow="The Science of Mind Conditioning"
        title={<>Neuro Gym: Train Your Mind, <span className="text-gold">Transform Your Life</span></>}
        sub="Just like physical exercise conditions your muscles, Neuro Gym systematically conditions your brain — combining ancient mindfulness, NLP reframing, and neuroplasticity drills for permanent mental peace, sharp memory, and deep sleep."
      />

      {/* 4 Daily Conditioning Pillars */}
      <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <div className={`${card} h-full flex flex-col justify-between border-primary/30 bg-card/80 p-6`}>
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-primary">
                  <p.icon className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {p.time}
                </span>
                <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* TRANSFORMATION MATRIX */}
      <Reveal className="mb-20">
        <div className="rounded-3xl border border-border bg-card/70 p-6 sm:p-10 shadow-lg">
          <div className="mb-8 text-center">
            <Eyebrow>Measurable Mental Shifts</Eyebrow>
            <h3 className="mt-4 text-2xl font-bold sm:text-3xl">The Neuro Gym <span className="text-gold">Rewiring Matrix</span></h3>
            <p className="mt-2 text-sm text-muted-foreground">Every negative mental state has an engineered biological opposite. See how our drills transform your day-to-day headspace:</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {map.map(([from, to]) => (
              <div key={from} className="flex flex-col rounded-xl border border-border/80 bg-background/60 p-4 transition hover:border-primary/50">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                  <span>State Before</span>
                  <span className="text-primary font-bold">Shifted To</span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium line-through decoration-muted-foreground/50 text-muted-foreground">{from}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm font-bold text-primary">{to}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* HOW NEURO GYM WORKS (4-STEP FRAMEWORK) */}
      <Reveal className="mb-20">
        <div className="text-center mb-12">
          <Eyebrow>Proven 4-Step Process</Eyebrow>
          <h3 className="mt-4 text-2xl font-bold sm:text-3xl">How Neuro Gym <span className="text-gold">Conditions Your Brain</span></h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl mx-auto">A structured, accessible pathway to break free from subconscious anxiety loops and cultivate lasting emotional stability.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch">
          {steps.map((s, idx) => (
            <React.Fragment key={s.title}>
              <div className="relative rounded-2xl border border-border bg-card/60 p-6 transition duration-300 hover:border-primary/50 hover:bg-card hover:-translate-y-1 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold leading-snug">{s.title}</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div className="flex items-center justify-center py-2 lg:py-0 self-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-card text-gold shadow-gold">
                    <ArrowRight className="h-5 w-5 transform rotate-90 lg:rotate-0" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Reveal>

      {/* NEURO GYM ENROLLMENT PROGRAMS */}
      <Reveal className="mb-14">
        <div className="text-center mb-12">
          <Eyebrow>Guided Formats</Eyebrow>
          <h3 className="mt-4 text-2xl font-bold sm:text-3xl">Choose Your <span className="text-gold">Neuro Gym Track</span></h3>
          <p className="mt-2 text-sm text-muted-foreground">Flexible programs whether you prefer structured daily challenges, private 1-on-1 breakthroughs, or student focus training.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {programs.map((prog) => (
            <div
              key={prog.title}
              className={`${card} relative flex flex-col justify-between ${
                prog.popular ? "border-primary/70 bg-secondary/80 ring-1 ring-primary/40" : ""
              }`}
            >
              {prog.popular && (
                <span className="absolute -top-3 left-7 rounded-full bg-gold px-3.5 py-1 text-xs font-bold text-primary-foreground shadow-gold">
                  {prog.tag}
                </span>
              )}
              <div>
                {!prog.popular && (
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary">
                    {prog.tag}
                  </span>
                )}
                <h4 className="mt-2 text-2xl font-bold">{prog.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{prog.desc}</p>
                <div className="mt-6 border-t border-border/80 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">What&apos;s Included:</p>
                  <ul className="mt-4 space-y-2.5">
                    {prog.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                onClick={() => onEnroll(`Neuro Gym — ${prog.title}`)}
                className={`mt-8 w-full ${prog.popular ? goldBtn : ghostBtn}`}
              >
                Join {prog.title} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </Reveal>

      {/* CALL TO ACTION BADGE */}
      <Reveal>
        <div className="rounded-3xl border border-primary/40 bg-gradient-to-r from-card/90 via-secondary/70 to-card/90 p-8 sm:p-12 text-center shadow-gold">
          <Brain className="mx-auto h-12 w-12 text-primary animate-pulse" />
          <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold">Ready to Experience Deep Mental Peace &amp; Clarity?</h3>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Book a complimentary 15-minute Neuro Discovery Call directly on WhatsApp with Usha Patta to discuss your goals and find the right path for your mind.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={() => onEnroll("Neuro Gym Discovery Call")} className={goldBtn}>
              Book Free Discovery Call <ArrowRight className="h-4 w-4" />
            </button>
            <a href="https://wa.me/916300173482?text=Hello%20Usha%2C%20I%20am%20interested%20in%20Neuro%20Gym%20and%20mind%20conditioning." target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-background/80 px-7 py-3.5 text-sm font-semibold text-foreground transition hover:bg-primary/10">
              <WhatsAppIcon className="h-4 w-4" /> Message on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const SERVICES = [
  { cat: "Wellbeing", icon: Brain, title: "Mind Empowerment, Meditation & Personal Wellbeing", sub: "Train Your Mind. Transform Your Life.", points: ["Stress, anxiety & overthinking", "Focus, concentration & clarity", "Self-doubt & low confidence", "Memory & sleep routines"] },
  { cat: "Women", icon: Heart, title: "Women Empowerment & Emotional Wellbeing", sub: "Rediscover your identity, confidence and inner strength.", points: ["Homemakers & career-break women", "Self-worth & positive thinking", "Emotional resilience", "Courage to pursue goals"] },
  { cat: "Youth", icon: Users, title: "Child & Teen Development", sub: "Focused, confident and emotionally strong young minds.", points: ["Focus, concentration & memory", "Study skills & time management", "Goal setting & self-confidence", "Leadership & life skills"] },
  { cat: "Youth", icon: Mic, title: "Motivational Speaking & School Workshops", sub: "Inspiring young minds to dream, believe and achieve.", points: ["Seminars in schools & colleges", "Emotional intelligence", "Child safety & cyber safety", "Interactive, activity-oriented"] },
  { cat: "Women", icon: Briefcase, title: "Women Entrepreneurship & Financial Independence", sub: "Turning talents into opportunities and skills into income.", points: ["Home-based business guidance", "Personal branding & digital platforms", "Marketing products & services", "Business Expo participation"] },
];

function Services({ onEnroll }: EnrollProps) {
  const [tab, setTab] = useState("All");
  const list = SERVICES.filter((s) => tab === "All" || s.cat === tab);
  return (
    <section id="services" className="border-y border-border bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Programs & Services" title={<>Programs That <span className="text-gold">Empower</span></>} sub="Personalized one-to-one sessions, meditation programs, motivational training, school workshops and entrepreneurship development." />
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {["All", "Wellbeing", "Women", "Youth"].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t ? "bg-gold text-primary-foreground" : "border border-border text-muted-foreground hover:text-foreground"}`}>{t}</button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <div key={s.title} className={`${card} animate-fadeup flex flex-col`}>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-primary-foreground"><s.icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-xl font-bold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm text-primary">{s.sub}</p>
              <ul className="mt-5 flex-1 space-y-2">{s.points.map((p) => <li key={p} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p}</li>)}</ul>
              <button onClick={() => onEnroll(s.title)} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">Enquire now <ArrowRight className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
      <Reveal>
        <div className="relative mx-auto max-w-sm">
          <div className="absolute -inset-4 rounded-full border border-primary/30 animate-spin-slow" />
          <img src={portrait.url} alt="Usha Patta portrait" loading="lazy" className="aspect-square w-full rounded-full border-4 border-primary/60 object-cover shadow-gold" />
        </div>
      </Reveal>
      <Reveal delay={150}>
        <Eyebrow>About Usha</Eyebrow>
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">A Calm Mind Creates <span className="text-gold">Clarity</span></h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">I am Usha Patta, a Mindful Empowerment Art Coach, Motivational Speaker and Trainer – IMPACT International, NLP Practitioner, Art Therapist and Meditation Trainer, passionate about transforming lives through mindset development, meditation, emotional wellbeing, creative learning and skill empowerment.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/60 p-5"><p className="font-bold text-primary">My Vision</p><p className="mt-2 text-sm text-muted-foreground">Healthier minds, confident and financially independent women, and focused, creative, emotionally strong children.</p></div>
          <div className="rounded-2xl border border-border bg-card/60 p-5"><p className="font-bold text-primary">My Belief</p><p className="mt-2 text-sm text-muted-foreground">A skilled woman creates independence. An empowered child creates a brighter future.</p></div>
        </div>
      </Reveal>
    </section>
  );
}

function Testimonials() {
  const t = [
    ["Parent, Hyderabad", "My daughter looks forward to every art class. Her confidence and creativity have grown so much."],
    ["Homemaker turned Art Teacher", "The advance level gave me the skills and courage to start my own classes from home."],
    ["Neuro Gym Member", "The meditation sessions helped me sleep better and handle stress with a calmer mind."],
  ];
  return (
    <section className="border-y border-border bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Kind Words" title={<>Lives <span className="text-gold">Transformed</span></>} />
        <div className="grid gap-6 md:grid-cols-3">
          {t.map(([who, q], i) => (
            <Reveal key={who} delay={i * 120}><div className={card}>
              <div className="flex gap-1 text-primary">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-4 leading-relaxed">“{q}”</p><p className="mt-5 text-sm font-semibold text-primary">— {who}</p>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    ["Are the art classes online?", "Yes. Classes are live online, and students join from India, USA, Canada, Singapore and other countries."],
    ["Who can join the Passion Into Profit program?", "All women and men aged 20+ who want to learn, teach and earn from art — no prior experience needed for the Basic Level."],
    ["What age groups do online art classes cover?", "Ages 5 and above — both children and elders."],
    ["Are one-to-one sessions available?", "Yes. Meditation, mind empowerment and development sessions are offered one-to-one as well as in groups."],
    ["How do I enroll?", "Tap any Enroll button or the WhatsApp icon — your message is sent directly to Usha."],
  ];
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <SectionHead eyebrow="FAQ" title={<>Questions, <span className="text-gold">Answered</span></>} />
      <div className="space-y-3">
        {items.map(([q, a], i) => (
          <div key={q} className="rounded-2xl border border-border bg-card/60">
            <button onClick={() => setO(o === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
              {q}<ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${o === i ? "rotate-180" : ""}`} />
            </button>
            <div className={`grid transition-all duration-300 ${o === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="px-5 pb-5 text-muted-foreground">{a}</p></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const c = [
    [WhatsAppIcon, "WhatsApp / Phone", "+91 6300173482", waLink("Hello Usha!")],
    [Mail, "Email", "usha.artworks@gmail.com", "mailto:usha.artworks@gmail.com"],
    [Instagram, "Instagram", "@ushaartworks..", "https://www.instagram.com/ushaartworks../"],
  ] as const;
  return (
    <section id="contact" className="border-t border-border bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Get in Touch" title={<>Begin Your <span className="text-gold">Transformation</span></>} sub="Reach out directly on WhatsApp, email or Instagram." />
        <div className="grid gap-6 md:grid-cols-3">
          {c.map(([I, l, v, h], i) => (
            <Reveal key={l} delay={i * 100}><a href={h} target="_blank" rel="noreferrer" className={`${card} block text-center`}>
              <I className="mx-auto h-8 w-8 text-primary" /><p className="mt-3 text-sm text-muted-foreground">{l}</p><p className="mt-1 font-bold break-all">{v}</p>
            </a></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function InquiryModal({ course, onClose }: { course: string; onClose: () => void }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const text = `Hello Usha, I'm ${name || "interested"} and would like to enroll in: ${course}.${msg ? ` ${msg}` : ""}`;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-background/80 p-4 backdrop-blur" onClick={onClose}>
      <div role="dialog" aria-label="Course inquiry" className="animate-zoomin w-full max-w-md rounded-3xl border border-primary/40 bg-card p-7 shadow-gold" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Course Inquiry</p><h3 className="mt-2 text-xl font-bold">{course}</h3></div>
          <button aria-label="Close" onClick={onClose} className="shrink-0 rounded-full border border-border p-2"><X className="h-4 w-4" /></button>
        </div>
        <label className="mt-6 block text-sm font-medium">Your name<input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" /></label>
        <label className="mt-4 block text-sm font-medium">Message (optional)<textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" /></label>
        <a href={waLink(text)} target="_blank" rel="noreferrer" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition hover:brightness-110">
          <WhatsAppIcon className="h-5 w-5" />Send on WhatsApp
        </a>
      </div>
    </div>
  );
}

function Footer({ onEnroll }: EnrollProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/80 bg-background pt-16 pb-12 overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* PRE-FOOTER INVITATION CARD */}
        {/* PRE-FOOTER INVITATION BANNER */}
        <div className="relative mb-20 overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-[#1a1510] via-card to-[#14100c] p-8 sm:p-12 lg:p-14 shadow-[0_15px_50px_-10px_rgba(212,175,55,0.2)]">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Start Your Journey Today
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">
                Ready to Transform Your <span className="text-gold">Mind, Art &amp; Future</span>?
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                Whether you want to learn art, launch an art teaching career from home, or condition your mind for deep calm and focus, Usha Patta is here to guide you step-by-step.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 lg:justify-end items-stretch sm:items-center">
              <button
                onClick={() => onEnroll("General Enrollment — Footer")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-bold text-primary-foreground shadow-gold transition duration-200 hover:scale-[1.03] hover:brightness-110 text-center"
              >
                Enroll Now <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/916300173482?text=Hello%20Usha%2C%20I%20would%20like%20to%20know%20more%20about%20your%20programs."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] transition duration-200 hover:bg-[#20ba5a] hover:scale-[1.03] text-center"
              >
                <WhatsAppIcon className="h-5 w-5 fill-white shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4-COLUMN FOOTER GRID */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-border/70">
          {/* Brand Info (5 cols on lg) */}
          <div className="lg:col-span-5">
            <a href="#home" className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={logo.url}
                  alt="Usha Patta logo"
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-primary/60 shadow-gold"
                />
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] text-primary-foreground font-bold">
                  ✓
                </span>
              </div>
              <div>
                <span className="block font-display text-2xl font-bold text-gold">Usha Patta</span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Mindful Empowerment Coach &amp; Art Mentor
                </span>
              </div>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground max-w-md">
              Empowering Minds. Transforming Lives. Creating Independent Futures. Delivering certified mind conditioning, online art education for ages 5+, and women entrepreneurship programs across India, USA, Canada, and Singapore.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-border bg-secondary/70 px-3 py-1 font-medium text-muted-foreground">
                IMPACT Certified Trainer
              </span>
              <span className="rounded-full border border-border bg-secondary/70 px-3 py-1 font-medium text-muted-foreground">
                NLP Practitioner
              </span>
              <span className="rounded-full border border-border bg-secondary/70 px-3 py-1 font-medium text-muted-foreground">
                Art Therapist
              </span>
            </div>
            {/* Direct Connect Pills */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://wa.me/916300173482?text=Hello%20Usha!"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition hover:bg-gold hover:text-primary-foreground hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/ushaartworks../"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition hover:bg-gold hover:text-primary-foreground hover:scale-105"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:usha.artworks@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition hover:bg-gold hover:text-primary-foreground hover:scale-105"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="tel:+916300173482"
                aria-label="Call"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition hover:bg-gold hover:text-primary-foreground hover:scale-105"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Programs Column (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Flagship Programs
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href="#profit" className="text-muted-foreground transition hover:text-primary">
                  Passion Into Profit (Art Career)
                </a>
              </li>
              <li>
                <a href="#art" className="text-muted-foreground transition hover:text-primary">
                  Online Art Classes (Ages 5+)
                </a>
              </li>
              <li>
                <a href="#neuro" className="text-muted-foreground transition hover:text-primary">
                  Neuro Gym (Mind &amp; Sleep)
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground transition hover:text-primary">
                  1:1 Personal Wellbeing &amp; Meditation
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground transition hover:text-primary">
                  Women Entrepreneurship Guidance
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground transition hover:text-primary">
                  Youth Focus &amp; Life Skills
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href="#home" className="text-muted-foreground transition hover:text-primary">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground transition hover:text-primary">
                  Services
                </a>
              </li>
              <li>
                <a href="#profit" className="text-muted-foreground transition hover:text-primary">
                  Passion into Profit
                </a>
              </li>
              <li>
                <a href="#art" className="text-muted-foreground transition hover:text-primary">
                  Art Classes
                </a>
              </li>
              <li>
                <a href="#neuro" className="text-muted-foreground transition hover:text-primary">
                  Neuro Gym
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground transition hover:text-primary">
                  About Usha
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground transition hover:text-primary">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Hyderabad, India (Global Online Classes)</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href="tel:+916300173482" className="hover:text-primary transition">
                  +91 6300173482
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:usha.artworks@gmail.com" className="hover:text-primary transition break-all">
                  usha.artworks@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>India · USA · Canada · Singapore</span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & BACK TO TOP BAR */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} <span className="text-gold font-semibold">Usha Patta</span> · Usha Artworks &amp; Neuro Gym. All rights reserved.
          </p>
          <p className="hidden lg:block text-center text-[11px] text-muted-foreground/80">
            Empowering Minds · Transforming Lives · Creating Independent Futures
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Index;
export { Index };
