import React, { useState } from "react";
import {
  Sparkles, Check, ArrowRight, Palette, Brain, Heart, Globe,
  ShieldCheck, Star, Users, Briefcase, Mic, Sun, Zap, Moon, Home, Wallet, TrendingUp, Award
} from "lucide-react";
import { useRouter } from "../context/RouterContext";
import { WhatsAppIcon } from "../components/EnrollmentForm";
import counselingImg from "../assets/usha_counseling.jpg";
import speakingImg from "../assets/usha_speaking.jpg";
import bgServices from "../assets/bg-services.svg";

interface PageProps {
  onOpenModal: (course?: string) => void;
}

const goldBtn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition hover:scale-[1.03] hover:brightness-110";
const ghostBtn =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-7 py-3.5 text-sm font-semibold text-foreground transition hover:bg-primary/10";
const card =
  "rounded-2xl border border-border bg-card/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function ServicesPage({ onOpenModal }: PageProps) {
  const { navigate } = useRouter();
  const [activeTab, setActiveTab] = useState("All");

  const profitTiers = [
    {
      name: "Basic Level",
      tag: "Perfect for Beginners",
      desc: "Lay a solid foundation in drawing, shading, and creative visual expression.",
      items: [
        "Foundations of Drawing & Perspective",
        "Shapes, Lines & Value Shading",
        "Coloring Techniques & Color Wheels",
        "Engaging Step-by-Step Creative Projects",
        "Certificate of Basic Completion",
      ],
      featured: false,
    },
    {
      name: "Intermediate Level",
      tag: "Take Your Skills Further",
      desc: "Advance into realistic compositions, color theory, and varied mediums.",
      items: [
        "Advanced Life & Still-Life Drawing",
        "Composition Dynamics & Light Studies",
        "In-depth Color Harmony & Theory",
        "Introduction to Acrylics & Mixed Media",
        "Student Guidance & Critique Techniques",
      ],
      featured: true,
    },
    {
      name: "Advance Level",
      tag: "Master & Teach Like a Pro",
      desc: "Complete career training to start your own art classes and earn from home.",
      items: [
        "Professional Fine Art Masterclasses",
        "Acrylics, Watercolors, Oil Pastels & Gouache",
        "Art Pedagogy & Teaching Methodology",
        "How to Setup Home/Online Art Classes",
        "Personal Branding, Pricing & Marketing",
        "Direct Mentorship with Usha Patta",
      ],
      featured: false,
    },
  ];

  const artPlans = [
    { title: "1 Class / Week", desc: "Ideal for beginners & busy schedules", timing: "4 classes / month" },
    { title: "2 Classes / Week", desc: "Most popular for steady progress", timing: "8 classes / month", popular: true },
    { title: "3 Classes / Week", desc: "For passionate learners & young talents", timing: "12 classes / month" },
    { title: "4 Classes / Week", desc: "Intensive artistic development", timing: "16 classes / month" },
  ];

  const artMediums = [
    "Acrylic Painting", "Oil Pastels", "Colored Pencils", "Watercolors",
    "Gouache Painting", "Pencil Shading", "Charcoal Sketching", "Canvas Art",
    "Creative Mixed Media", "Mandala & Folk Art",
  ];

  const neuroPillars = [
    {
      icon: Sun,
      time: "Morning Priming · 15 Mins",
      title: "Alpha Brainwave Activation",
      desc: "Awaken your neurological faculties with focused breathwork and conscious grounding.",
    },
    {
      icon: Zap,
      time: "Midday Reset · 10 Mins",
      title: "Thought Detox & Clarity Drill",
      desc: "Instantly halt mental clutter, quiet the inner critic, and regain sharp focus.",
    },
    {
      icon: ShieldCheck,
      time: "Evening Practice · 15 Mins",
      title: "Emotional Equilibrium",
      desc: "Targeted NLP reframing techniques that release trapped frustration and anxiety.",
    },
    {
      icon: Moon,
      time: "Night Induction · 20 Mins",
      title: "Delta Sleep Reset Protocol",
      desc: "Deep somatic nervous system down-regulation for deep, uninterrupted sleep.",
    },
  ];

  const otherServices = [
    {
      icon: Brain,
      title: "1-on-1 Personal Wellbeing & Meditation",
      sub: "Private, customized sessions tailored to your individual emotional and mental needs.",
      points: [
        "Overcoming stress, anxiety & panic loops",
        "Memory enhancement & focus concentration",
        "Subconscious trauma & grief release",
        "Personalized sleep routine reset",
      ],
    },
    {
      icon: Briefcase,
      title: "Women Entrepreneurship & Financial Independence",
      sub: "Turning talents into opportunities and skills into home-based income.",
      points: [
        "Home-based art business launch blueprint",
        "Personal branding on Instagram & WhatsApp",
        "Pricing, packaging & marketing art services",
        "Exhibition and student exhibition guidance",
      ],
    },
    {
      icon: Mic,
      title: "Motivational Speaking & School Workshops",
      sub: "Inspiring youth and institutions to dream, believe, and achieve.",
      points: [
        "Interactive seminars in schools & colleges",
        "Emotional intelligence & mental resilience",
        "Child safety & cyber safety awareness",
        "Activity-oriented leadership workshops",
      ],
    },
  ];

  const neuroSteps = [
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

  return (
    <div className="pt-28 pb-20">
      {/* PAGE HEADER WITH THEMED BACKGROUND BANNER */}
      <section className="relative mx-auto max-w-7xl px-5 py-16 text-center overflow-hidden">
        {/* Themed SVG Background Graphic */}
        <div
          className="pointer-events-none absolute inset-0 -top-10 opacity-60 bg-center bg-cover bg-no-repeat mix-blend-screen"
          style={{ backgroundImage: `url(${bgServices})` }}
        />
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gold/10 blur-[140px]" />

        <div className="relative">
          <Eyebrow>Comprehensive Programs</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Programs That <span className="text-gold">Empower</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
            From launching a home-based art career to conditioning your brain for deep calm and focus — explore the full spectrum of programs offered by Usha Patta.
          </p>
        </div>
      </section>

      {/* SECTION 1: PASSION INTO PROFIT */}
      <section id="profit" className="mx-auto max-w-7xl px-5 py-16 border-t border-border/80">
        <SectionHead
          eyebrow="Art Teacher & Career Training"
          title={
            <>
              Turn Your Passion Into <span className="text-gold">Profit</span>
            </>
          }
          sub="Art Can Be Your Career, Purpose & Financial Freedom! Learn | Teach | Earn | Become Financially Independent from Home — open to women & men aged 20+."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {profitTiers.map((t, i) => (
            <div
              key={t.name}
              className={`${card} relative flex flex-col justify-between ${
                t.featured ? "border-primary/70 bg-secondary/80 ring-1 ring-primary/40" : ""
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-gold px-3.5 py-1 text-xs font-bold text-primary-foreground shadow-gold">
                  Most Popular Track
                </span>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Level {i + 1}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{t.name}</h3>
                <p className="mt-1 text-xs font-semibold text-primary">{t.tag}</p>
                <p className="mt-3 text-sm text-muted-foreground">{t.desc}</p>
                <div className="mt-6 border-t border-border/70 pt-6">
                  <ul className="space-y-3 text-sm">
                    {t.items.map((x) => (
                      <li key={x} className="flex gap-2.5 items-start">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                onClick={() => onOpenModal(`Passion Into Profit — ${t.name}`)}
                className={`mt-8 w-full ${t.featured ? goldBtn : ghostBtn}`}
              >
                Enroll in {t.name} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Why this program */}
        <div className="mt-16 rounded-3xl border border-border bg-card/50 p-8 sm:p-12">
          <h3 className="text-center text-2xl font-bold mb-8">
            Why Choose This Art Career Program?
          </h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5 text-center">
            {[
              [Home, "Learn & Teach from Home"],
              [Users, "Start Online & Offline Classes"],
              [Wallet, "Earn From Your Passion"],
              [TrendingUp, "Financial Independence"],
              [Star, "Personal Growth & Confidence"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Home;
              return (
                <div key={label as string} className="rounded-2xl border border-border bg-card/70 p-5">
                  <I className="mx-auto h-7 w-7 text-primary" />
                  <p className="mt-3 text-xs sm:text-sm font-semibold">{label as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ONLINE ART CLASSES */}
      <section id="art" className="border-t border-border bg-card/30 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            eyebrow="Usha Artworks"
            title={
              <>
                Online Art Classes for <span className="text-gold">Ages 5+ to Elders</span>
              </>
            }
            sub="Nurturing Creativity. Inspiring Futures. Teaching students across India, USA, Canada, Singapore, and beyond."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {artPlans.map((plan) => (
              <div
                key={plan.title}
                className={`${card} relative flex flex-col justify-between ${
                  plan.popular ? "border-primary/70 bg-secondary/80 ring-1 ring-primary/40" : ""
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary-foreground shadow-gold">
                    Recommended
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold">{plan.title}</h3>
                  <p className="mt-1 text-xs text-primary font-semibold">{plan.timing}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{plan.desc}</p>
                </div>
                <button
                  onClick={() => onOpenModal(`Online Art Classes — ${plan.title}`)}
                  className={`mt-6 w-full ${plan.popular ? goldBtn : ghostBtn}`}
                >
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-card/70 p-8 sm:p-10">
            <h3 className="text-xl font-bold text-center mb-6">Mediums Covered in Classes</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {artMediums.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-foreground"
                >
                  ✓ {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NEURO GYM */}
      <section id="neuro" className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead
          eyebrow="The Science of Mind Conditioning"
          title={
            <>
              Neuro Gym: Train Your Mind, <span className="text-gold">Transform Your Life</span>
            </>
          }
          sub="Just like physical exercise conditions your muscles, Neuro Gym systematically conditions your brain — combining ancient mindfulness, NLP reframing, and neuroplasticity drills for permanent mental peace, sharp memory, and deep sleep."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {neuroPillars.map((p) => (
            <div key={p.title} className={`${card} flex flex-col justify-between`}>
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
          ))}
        </div>

        {/* 4-STEP CONDITIONING PROCESS (ARROWS BETWEEN CARDS, NO NUMBERS) */}
        <div className="mb-16 rounded-3xl border border-primary/30 bg-card/40 p-6 sm:p-10">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Proven 4-Step Progression
            </span>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              How Neuro Gym <span className="text-gold">Conditions Your Brain</span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl mx-auto">
              A structured, accessible pathway to break free from subconscious anxiety loops and cultivate lasting emotional stability.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch">
            {neuroSteps.map((s, idx) => (
              <React.Fragment key={s.title}>
                <div className="relative rounded-2xl border border-border bg-card/70 p-6 transition duration-300 hover:border-primary/50 hover:bg-card hover:-translate-y-1 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-primary">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-lg font-bold leading-snug">{s.title}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
                {idx < neuroSteps.length - 1 && (
                  <div className="flex items-center justify-center py-2 lg:py-0 self-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-card text-gold shadow-gold">
                      <ArrowRight className="h-5 w-5 transform rotate-90 lg:rotate-0" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => onOpenModal("Neuro Gym — 21-Day Mind & Sleep Challenge")}
            className={goldBtn}
          >
            Join Neuro Gym Program <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SECTION 4: ALL 7 CORE EMPOWERMENT SERVICES */}
      <section id="services" className="border-t border-border bg-card/30 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            eyebrow="My Services & Programs"
            title={
              <>
                7 Core Pathways to <span className="text-gold">Empowerment</span>
              </>
            }
            sub="Comprehensive personalized sessions, workshops, art education, and entrepreneurship development designed to empower minds, transform lives, and build independent futures."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* 1. MIND EMPOWERMENT, MEDITATION & PERSONAL WELLBEING */}
            <div className={`${card} flex flex-col justify-between overflow-hidden`}>
              <div>
                <div className="relative overflow-hidden rounded-xl border border-primary/30 mb-5">
                  <img
                    src={counselingImg}
                    alt="Mind Empowerment & Meditation Session"
                    className="aspect-[16/10] w-full object-cover transition duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 rounded-full bg-background/90 px-3 py-0.5 text-[11px] font-bold text-primary border border-primary/40 backdrop-blur">
                    Program 01 · 1:1 Session
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-primary-foreground">
                  <Brain className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold">1. Mind Empowerment, Meditation &amp; Personal Wellbeing</h3>
                <p className="mt-1.5 text-xs font-semibold text-primary">Train Your Mind. Transform Your Life.</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Personalized one-to-one sessions and guided meditation programs for individuals seeking emotional balance, stress relief, and inner peace.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Stress, anxiety and excessive overthinking",
                    "Lack of focus, concentration and mental clarity",
                    "Self-doubt, negative thought patterns and low confidence",
                    "Forgetfulness and memory difficulties",
                    "Sleep difficulties and unhealthy sleep routines",
                    "Emotional imbalance and mental fatigue",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenModal("Mind Empowerment, Meditation & Personal Wellbeing")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
              >
                Enquire via WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 2. WOMEN EMPOWERMENT & EMOTIONAL WELLBEING */}
            <div className={`${card} flex flex-col justify-between overflow-hidden border-primary/40 bg-card/90`}>
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-primary mb-5">
                  <Heart className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Program 02</span>
                <h3 className="mt-2 text-xl font-bold">2. Women Empowerment &amp; Emotional Wellbeing</h3>
                <p className="mt-1.5 text-xs font-semibold text-primary">Helping Women Rediscover Identity, Confidence &amp; Strength</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Empowering homemakers, women on career breaks, and aspiring leaders to work through self-doubt, emotional challenges, and difficult life transitions.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Rediscover self-worth, identity and confidence",
                    "Overcome emotional fatigue and career-break anxiety",
                    "Cultivate resilience and positive thinking",
                    "Courage to pursue personal & professional goals",
                    "Encouragement to seek professional mental health care",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenModal("Women Empowerment & Emotional Wellbeing")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
              >
                Enquire via WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 3. CHILD & TEEN DEVELOPMENT */}
            <div className={`${card} flex flex-col justify-between overflow-hidden`}>
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-foreground mb-5">
                  <Users className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Program 03</span>
                <h3 className="mt-2 text-xl font-bold">3. Child &amp; Teen Development</h3>
                <p className="mt-1.5 text-xs font-semibold text-primary">Building Focused, Confident &amp; Emotionally Strong Young Minds</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  One-to-one developmental sessions and group programs using storytelling, games, creative exercises, and practical mindfulness.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Focus, concentration and memory development",
                    "Study skills and time management",
                    "Goal setting and academic motivation",
                    "Emotional intelligence and stress management",
                    "Creative thinking, communication & life skills",
                    "Mindfulness and age-appropriate meditation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenModal("Child & Teen Development")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
              >
                Enquire via WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 4. MOTIVATIONAL SPEAKING & SCHOOL TRAINING */}
            <div className={`${card} flex flex-col justify-between overflow-hidden`}>
              <div>
                <div className="relative overflow-hidden rounded-xl border border-primary/30 mb-5">
                  <img
                    src={speakingImg}
                    alt="Motivational Speaking & Student Workshop Session"
                    className="aspect-[16/10] w-full object-cover transition duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 rounded-full bg-background/90 px-3 py-0.5 text-[11px] font-bold text-primary border border-primary/40 backdrop-blur">
                    Program 04 · Keynotes &amp; Schools
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-primary-foreground">
                  <Mic className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold">4. Motivational Speaking &amp; School Training</h3>
                <p className="mt-1.5 text-xs font-semibold text-primary">Inspiring Young Minds to Dream, Believe and Achieve</p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Interactive seminars in schools, colleges & institutions",
                    "Goal setting, self-confidence and leadership",
                    "Creative thinking and stress management",
                    "Child safety and cyber safety awareness",
                    "Activity-oriented demonstrations with real-life stories",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenModal("Motivational Speaking & School Training")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
              >
                Enquire via WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 5. ART EDUCATION & WOMEN SKILL DEVELOPMENT */}
            <div className={`${card} flex flex-col justify-between overflow-hidden border-primary/40 bg-secondary/70`}>
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-primary mb-5">
                  <Palette className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Program 05</span>
                <h3 className="mt-2 text-xl font-bold">5. Art Education &amp; Women Skill Development</h3>
                <p className="mt-1.5 text-xs font-semibold text-primary">Turning Creativity into Skills and Skills into Income</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Structured fine arts and creative courses for women and children. Beyond personal expression, these programs train women to become certified trainers and explore income sources.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Drawing, pencil shading & realistic sketching",
                    "Watercolour, acrylic painting & poster colours",
                    "Indian traditional art forms & mandala art",
                    "Creative arts, crafts & handwriting improvement",
                    "Training women to conduct workshops & teach from home",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenModal("Art Education & Women Skill Development")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
              >
                Enquire via WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 6. WOMEN ENTREPRENEURSHIP & FINANCIAL INDEPENDENCE */}
            <div className={`${card} flex flex-col justify-between overflow-hidden border-primary/60 bg-secondary/90 shadow-gold`}>
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-foreground mb-5">
                  <Briefcase className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Program 06</span>
                <h3 className="mt-2 text-xl font-bold">6. Women Entrepreneurship &amp; Financial Independence</h3>
                <p className="mt-1.5 text-xs font-semibold text-primary">Transforming Talents into Opportunities · BUSINESS EXPO</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Motivating and training women to identify hidden talents, launch home-based businesses, and gain real-world market exposure through Business Expos.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Identifying business opportunities from personal skills",
                    "Starting and managing home-based businesses",
                    "Personal branding and social media digital platforms",
                    "Marketing products, pricing and packaging services",
                    "Participation in Business Expos & trade exhibitions",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenModal("Women Entrepreneurship & Financial Independence")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
              >
                Enquire via WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 7. WORKSHOPS, SEMINARS & COMMUNITY PROGRAMS */}
            <div className={`${card} flex flex-col justify-between overflow-hidden md:col-span-2 lg:col-span-3 border-primary/40 bg-card/80`}>
              <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] items-center">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-primary mb-5">
                    <Globe className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Program 07</span>
                  <h3 className="mt-2 text-2xl font-bold">7. Workshops, Seminars &amp; Community Programs</h3>
                  <p className="mt-1.5 text-sm font-semibold text-primary">Customized Programs for Institutions, Communities &amp; Associations</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    Tailored collaborative training sessions for schools, colleges, women associations, self-help groups, entrepreneur communities, and corporate bodies. Bringing together mindset development, meditation, mindfulness, art therapy, skill development, and entrepreneurship training.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs">
                    {[
                      "Schools & Colleges",
                      "Women Associations",
                      "Self-Help Groups (SHGs)",
                      "Women Entrepreneur Communities",
                      "Corporate Wellness Workshops",
                    ].map((tag) => (
                      <span key={tag} className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-semibold text-primary">
                        ✓ {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <button
                    onClick={() => onOpenModal("Workshops, Seminars & Community Programs")}
                    className={goldBtn}
                  >
                    Request Community Program <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-5xl px-5 py-20 text-center">
        <div className="rounded-3xl border border-primary/40 bg-gradient-to-r from-card via-secondary to-card p-10 sm:p-14 shadow-gold">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Not Sure Which Program Is Right for You?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Book a free 15-minute consultation directly on WhatsApp with Usha Patta to discuss your artistic or wellbeing goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={() => onOpenModal("Free Discovery Consultation")} className={goldBtn}>
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => navigate("/contact")} className={ghostBtn}>
              Go to Contact Form
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
