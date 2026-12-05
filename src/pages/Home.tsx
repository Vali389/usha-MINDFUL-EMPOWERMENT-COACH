import React, { useState } from "react";
import {
  Sparkles, Award, Check, ArrowRight, Palette, Star, Brain, Heart,
  Globe, ChevronDown, MessageCircle, Home as HomeIcon, Wallet, TrendingUp, Users, Mic, Briefcase
} from "lucide-react";
import portraitImg from "../assets/usha_portrait.jpg";
import logoImg from "../assets/usha_logo.jpg";
import { useRouter } from "../context/RouterContext";
import { WhatsAppIcon, WA_NUMBER } from "../components/EnrollmentForm";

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

export function HomePage({ onOpenModal }: PageProps) {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [serviceTab, setServiceTab] = useState("All");

  const coreServices = [
    {
      num: "01",
      cat: "Wellbeing",
      icon: Brain,
      title: "Mind Empowerment, Meditation & Personal Wellbeing",
      sub: "Train Your Mind. Transform Your Life.",
      desc: "Personalized one-to-one sessions and guided meditation programs for mental wellbeing, emotional balance, and inner peace.",
      points: [
        "Stress, anxiety & excessive overthinking",
        "Focus, concentration & mental clarity",
        "Sleep routines, memory & emotional balance",
      ],
    },
    {
      num: "02",
      cat: "Women",
      icon: Heart,
      title: "Women Empowerment & Emotional Wellbeing",
      sub: "Rediscover Identity, Confidence & Inner Strength",
      desc: "Supportive 1:1 sessions and motivational programs for homemakers, career-break women, and aspiring entrepreneurs.",
      points: [
        "Overcome self-doubt & emotional challenges",
        "Build self-worth & positive thinking",
        "Courage to pursue personal & career goals",
      ],
    },
    {
      num: "03",
      cat: "Youth",
      icon: Users,
      title: "Child & Teen Development",
      sub: "Focused, Confident & Emotionally Strong Young Minds",
      desc: "Interactive 1:1 and group programs using storytelling, creative exercises, games, and age-appropriate mindfulness.",
      points: [
        "Focus, concentration & memory development",
        "Study skills, time management & goal setting",
        "Leadership, communication & life skills",
      ],
    },
    {
      num: "04",
      cat: "Youth",
      icon: Mic,
      title: "Motivational Speaking & School Training",
      sub: "Inspiring Young Minds to Dream, Believe & Achieve",
      desc: "Activity-oriented seminars and interactive workshops across schools, colleges, and educational institutions.",
      points: [
        "Motivation, goal setting & emotional intelligence",
        "Child safety & cyber safety awareness",
        "Real-life examples, stories & demonstrations",
      ],
    },
    {
      num: "05",
      cat: "Women",
      icon: Palette,
      title: "Art Education & Women Skill Development",
      sub: "Turning Creativity into Skills & Skills into Income",
      desc: "Structured fine arts courses in drawing, shading, watercolours, acrylics, mandala art, and handwriting improvement.",
      points: [
        "Professional fine arts & traditional art forms",
        "Train to conduct workshops & become an art trainer",
        "Explore home-based income opportunities",
      ],
    },
    {
      num: "06",
      cat: "Women",
      icon: Briefcase,
      title: "Women Entrepreneurship & Financial Independence",
      sub: "Turning Talents into Opportunities · BUSINESS EXPO",
      desc: "Training aspiring women entrepreneurs to launch home-based businesses, build personal brands, and market digitally.",
      points: [
        "Home-based business opportunities & branding",
        "Digital platforms & product/service marketing",
        "Business Expo participation & showcase",
      ],
    },
    {
      num: "07",
      cat: "Community",
      icon: Globe,
      title: "Workshops, Seminars & Community Programs",
      sub: "Customized Institutional & Group Training",
      desc: "Tailored programs for schools, colleges, women associations, self-help groups, and entrepreneur communities.",
      points: [
        "Mindset, meditation & emotional wellbeing",
        "Art education & practical skill development",
        "Entrepreneurship & community empowerment",
      ],
    },
  ];

  const filteredServices = coreServices.filter(
    (s) => serviceTab === "All" || s.cat === serviceTab
  );

  const testimonials = [
    [
      "Parent, Hyderabad",
      "My daughter looks forward to every art class with Usha Ma'am. Her confidence, focus, and creativity have grown exponentially.",
    ],
    [
      "Homemaker turned Art Teacher",
      "The advance level Passion Into Profit program gave me the exact skills, curriculum, and courage to start teaching from home. I am now earning independently!",
    ],
    [
      "Neuro Gym Member, USA",
      "The guided meditation and neuro-drills helped me sleep peacefully through the night and dissolve workday anxiety with a calm, composed mind.",
    ],
  ];

  const faqs = [
    [
      "Are the classes conducted online or offline?",
      "All classes and coaching programs are held live online. Students join smoothly from India, USA, Canada, Singapore, UAE, and other countries.",
    ],
    [
      "Who can join the 'Passion Into Profit' Art Teacher training?",
      "Any woman or man aged 20+ who wants to learn, teach, and earn from art. No prior art degree is needed for the Basic Level — we guide you from scratch.",
    ],
    [
      "What age groups do the online art classes cover?",
      "Ages 5 and above! We have specialized curriculum for young children, teenagers, adults, and seniors.",
    ],
    [
      "How do I enroll?",
      "Simply fill out the form below or tap any WhatsApp button. Your details are formatted and sent directly to Usha Patta on WhatsApp for immediate onboarding.",
    ],
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center pt-32 pb-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px] animate-glow" />
          <img
            src={logoImg}
            alt=""
            className="absolute -right-40 top-20 h-[640px] w-[640px] rounded-full object-cover opacity-[0.07] animate-spin-slow"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="animate-fadedown">
              <Eyebrow>Impact-Certified Trainer &amp; Art Mentor</Eyebrow>
            </div>
            <h1
              className="animate-fadeup mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "120ms" }}
            >
              <span className="text-gold">USHA PATTA</span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl">
                Mindful Empowerment Coach &amp; Art Mentor
              </span>
            </h1>
            <div
              className="animate-fadeup mt-6 flex flex-wrap gap-2"
              style={{ animationDelay: "260ms" }}
            >
              {[
                "Motivational Speaker",
                "NLP Practitioner",
                "Art Therapist",
                "Meditation Trainer",
                "Impact-Certified Trainer",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            <p
              className="animate-fadeup mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
              style={{ animationDelay: "380ms" }}
            >
              Empowering Minds. Transforming Lives.{" "}
              <span className="text-foreground font-semibold">Creating Independent Futures.</span>
            </p>
            <div
              className="animate-fadeup mt-9 flex flex-wrap gap-3"
              style={{ animationDelay: "500ms" }}
            >
              <button onClick={() => onOpenModal("General Enrollment")} className={goldBtn}>
                Enroll Now <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate("/services")} className={ghostBtn}>
                Explore Programs
              </button>
            </div>
          </div>

          <div
            className="animate-zoomin relative mx-auto w-full max-w-md"
            style={{ animationDelay: "200ms" }}
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gold opacity-60 blur-2xl animate-glow" />
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-primary/70 p-1.5 bg-gold">
              <div className="overflow-hidden rounded-[1.7rem]">
                <img
                  src={portraitImg}
                  alt="Usha Patta"
                  className="aspect-[4/5] w-full object-cover animate-kenburns"
                />
              </div>
            </div>
            <div
              className="absolute -left-6 bottom-10 flex items-center gap-3 rounded-2xl border border-primary/40 bg-card/90 px-4 py-3 shadow-gold backdrop-blur animate-fadeup"
              style={{ animationDelay: "800ms" }}
            >
              <Award className="h-7 w-7 text-primary" />
              <div>
                <p className="text-sm font-bold">IMPACT International</p>
                <p className="text-xs text-muted-foreground">Certified Trainer</p>
              </div>
            </div>
            <div
              className="absolute -right-4 top-8 flex items-center gap-2 rounded-2xl border border-primary/40 bg-card/90 px-4 py-3 shadow-gold backdrop-blur animate-fadedown"
              style={{ animationDelay: "950ms" }}
            >
              <Check className="h-5 w-5 text-primary" />
              <p className="text-sm font-bold">NLP Practitioner</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES & PROGRAMS SECTION (DIRECTLY BELOW HERO) */}
      <section id="services" className="border-t border-border bg-card/30 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            eyebrow="My Services & Programs"
            title={
              <>
                Programs That <span className="text-gold">Empower</span>
              </>
            }
            sub="Personalized one-to-one sessions, guided meditation, art education, motivational school workshops, and women entrepreneurship programs."
          />

          {/* Filter Tabs */}
          <div className="mb-12 flex flex-wrap justify-center gap-2.5">
            {["All", "Wellbeing", "Women", "Youth", "Community"].map((tab) => (
              <button
                key={tab}
                onClick={() => setServiceTab(tab)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  serviceTab === tab
                    ? "bg-gold text-primary-foreground shadow-gold"
                    : "border border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((s) => (
              <div
                key={s.title}
                className={`${card} flex flex-col justify-between animate-fadeup ${
                  s.num === "07" && serviceTab === "All" ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-foreground shadow-gold">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      Program {s.num}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-1.5 text-xs font-semibold text-primary">{s.sub}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-border/70 pt-5">
                  <button
                    onClick={() => onOpenModal(s.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-gold transition"
                  >
                    Enquire Now <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => navigate("/services")}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground transition"
                  >
                    Full Details →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button onClick={() => navigate("/services")} className={goldBtn}>
              Explore All Programs &amp; Neuro Gym <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* STATS COUNTER BAR */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {[
            ["15+", "Years Experience"],
            ["5+", "Countries Taught"],
            ["Age 5+", "Children & Elders"],
            ["1:1", "Personal Sessions"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <p className="text-3xl font-extrabold text-gold sm:text-4xl">{n}</p>
              <p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead
          eyebrow="Empowerment Pathways"
          title={
            <>
              Three Core Pillars of <span className="text-gold">Transformation</span>
            </>
          }
          sub="Explore how Usha Patta guides women, children, and professionals through purposeful art, mindful conditioning, and financial freedom."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {/* Pillar 1 */}
          <div className={`${card} flex flex-col justify-between`}>
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-primary">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Turn Passion Into Profit</h3>
              <p className="mt-2 text-sm text-primary font-medium">Art Teacher &amp; Career Training</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Turn your passion into an independent home-based career. 3 levels from basic drawing to advanced mixed media and art business mastery.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Learn &amp; teach from home
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Start offline &amp; online classes
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Financial independence
                </li>
              </ul>
            </div>
            <button
              onClick={() => navigate("/services")}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
            >
              View Levels &amp; Syllabus <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Pillar 2 */}
          <div className={`${card} flex flex-col justify-between border-primary/60 bg-secondary/70`}>
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-foreground">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Neuro Gym</h3>
              <p className="mt-2 text-sm text-primary font-medium">The Science of Mind Conditioning</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Daily mental conditioning drills, Alpha wave priming, and Delta sleep reset to dissolve anxiety, eliminate overthinking, and sharpen recall.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> 21-Day Mind &amp; Sleep Challenge
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Stress to calm rewiring
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> 1:1 Private Meditation Sessions
                </li>
              </ul>
            </div>
            <button
              onClick={() => navigate("/services")}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
            >
              Explore Neuro Gym <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Pillar 3 */}
          <div className={`${card} flex flex-col justify-between`}>
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-primary">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Online Art Classes (5+)</h3>
              <p className="mt-2 text-sm text-primary font-medium">Children, Teens &amp; Elders</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Interactive live online art training covering watercolors, acrylics, oil pastels, gouache, and sketch shading for students worldwide.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> 1 to 4 classes per week
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> Personalized 1:1 attention
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" /> India, USA, Canada, Singapore
                </li>
              </ul>
            </div>
            <button
              onClick={() => navigate("/services")}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold"
            >
              View Class Plans <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button onClick={() => navigate("/services")} className={goldBtn}>
            View All Services &amp; Programs <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* ABOUT USHA PREVIEW BANNER */}
      <section className="border-y border-border bg-card/30 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-4 rounded-full border border-primary/30 animate-spin-slow" />
            <img
              src={portraitImg}
              alt="Usha Patta"
              className="aspect-square w-full rounded-full border-4 border-primary/60 object-cover shadow-gold"
            />
          </div>
          <div>
            <Eyebrow>About the Mentor</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
              A Calm Mind Creates <span className="text-gold">Clarity</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
              I am Usha Patta, an IMPACT International Certified Trainer, NLP Practitioner, Art Therapist, and Meditation Coach with over 15 years of experience helping women, students, and professionals unlock creativity, inner calm, and financial independence.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card/60 p-5">
                <p className="font-bold text-primary">My Vision</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Healthier minds, confident and financially independent women, and focused, emotionally strong children.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card/60 p-5">
                <p className="font-bold text-primary">My Belief</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  A skilled woman creates independence. An empowered child creates a brighter future.
                </p>
              </div>
            </div>
            <div className="mt-8">
              <button onClick={() => navigate("/about")} className={goldBtn}>
                Read Full Story &amp; Credentials <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            eyebrow="Kind Words"
            title={
              <>
                Lives &amp; Careers <span className="text-gold">Transformed</span>
              </>
            }
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map(([who, q]) => (
              <div key={who} className={card}>
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">“{q}”</p>
                <p className="mt-5 text-xs font-bold text-primary tracking-wide">— {who}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAST-TRACK ONBOARDING CALLOUT (NO FORM ON HOMEPAGE) */}
      <section className="border-t border-border bg-gradient-to-b from-card/40 via-card/20 to-transparent py-24">
        <div className="mx-auto max-w-4xl px-5">
          <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-card via-secondary/70 to-card p-8 sm:p-12 shadow-gold text-center">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative">
              <Eyebrow>Fast-Track Onboarding</Eyebrow>
              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Ready to Start Your <span className="text-gold">Transformation</span>?
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-base text-muted-foreground leading-relaxed">
                Connect directly with Usha Patta today. Whether you are stepping into art teaching, booking a child's batch, or starting your Neuro Gym reset, your personalized plan is one message away.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => onOpenModal("General Inquiry — Home CTA")}
                  className={goldBtn}
                >
                  Enroll Now <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Usha, I am interested in joining your programs. Please share details.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] transition duration-200 hover:bg-[#20ba5a] hover:scale-[1.03]"
                >
                  <WhatsAppIcon className="h-5 w-5 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* 3 Quick Confidence Badges */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border/70 text-xs text-muted-foreground">
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>100% Direct Mentor Access</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Global Timezone Batches</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  <span>Personalized Curriculum</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHead
            eyebrow="FAQ"
            title={
              <>
                Questions, <span className="text-gold">Answered</span>
              </>
            }
          />
          <div className="space-y-3">
            {faqs.map(([q, a], i) => (
              <div key={q} className="rounded-2xl border border-border bg-card/60">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
                >
                  <span>{q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
