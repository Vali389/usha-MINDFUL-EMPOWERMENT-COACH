import React from "react";
import {
  Sparkles, Check, ArrowRight,
  ShieldCheck, Star, Users, Sun, Zap, Moon, Home, Wallet, TrendingUp, Award, Brain
} from "lucide-react";
import { useRouter } from "../context/RouterContext";
import { CORE_SERVICES } from "../data/services";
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
            {CORE_SERVICES.map((s) => {
              const Icon = s.icon;
              const isFullWidth = s.num === "07";
              return (
                <div
                  key={s.slug}
                  className={`${card} flex flex-col justify-between overflow-hidden ${
                    isFullWidth ? "md:col-span-2 lg:col-span-3 border-primary/40 bg-card/80" : ""
                  }`}
                >
                  <div className={isFullWidth ? "grid gap-8 lg:grid-cols-[1fr_1.4fr] items-center" : ""}>
                    <div>
                      <button
                        type="button"
                        onClick={() => navigate(`/services/${s.slug}`)}
                        className={`group relative block w-full overflow-hidden rounded-xl border border-primary/30 text-left ${
                          isFullWidth ? "aspect-[16/10]" : "aspect-[16/10] mb-5"
                        }`}
                      >
                        <img
                          src={s.image}
                          alt={s.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                        <div className="absolute top-2.5 left-2.5 rounded-full bg-background/90 px-3 py-0.5 text-[11px] font-bold text-primary border border-primary/40 backdrop-blur">
                          Program {s.num} · {s.cat}
                        </div>
                      </button>
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-primary-foreground">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3
                          onClick={() => navigate(`/services/${s.slug}`)}
                          className="cursor-pointer text-xl font-bold hover:text-gold transition"
                        >
                          {Number(s.num)}. {s.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-primary">{s.tagline}</p>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {s.shortDesc}
                      </p>
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        {s.points.slice(0, 5).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {isFullWidth && (
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                          <button
                            onClick={() => navigate(`/services/${s.slug}`)}
                            className={goldBtn}
                          >
                            View Full Program Details <ArrowRight className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onOpenModal(s.title)}
                            className={ghostBtn}
                          >
                            Request Community Program
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isFullWidth && (
                    <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-5">
                      <button
                        onClick={() => navigate(`/services/${s.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-gold transition"
                      >
                        View Full Details <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onOpenModal(s.title)}
                        className="text-xs font-semibold text-muted-foreground hover:text-foreground transition"
                      >
                        Enquire via WhatsApp →
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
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
