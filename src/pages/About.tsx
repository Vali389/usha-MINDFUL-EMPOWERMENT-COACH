import React from "react";
import {
  Sparkles, Award, Check, ArrowRight, Brain, Heart, Globe,
  ShieldCheck, Star, Users, Briefcase, Palette, Mic, BookOpen
} from "lucide-react";
import portraitImg from "../assets/usha_portrait.jpg";
import counselingImg from "../assets/usha_counseling.jpg";
import speakingImg from "../assets/usha_speaking.jpg";
import bgAbout from "../assets/bg-about.svg";
import { useRouter } from "../context/RouterContext";
import { WhatsAppIcon } from "../components/EnrollmentForm";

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

export function AboutPage({ onOpenModal }: PageProps) {
  const { navigate } = useRouter();

  const credentials = [
    {
      title: "IMPACT International Certified Trainer",
      desc: "Accredited corporate & motivational speaker delivering impactful seminars in schools, colleges, and corporate forums.",
    },
    {
      title: "Certified NLP Practitioner",
      desc: "Specialized in Neuro-Linguistic Programming techniques that rewire subconscious anxiety, fear of failure, and negative mental patterns.",
    },
    {
      title: "Professional Art Therapist",
      desc: "Blending creative visual expression with emotional catharsis to resolve stress, overcome grief, and nurture joy.",
    },
    {
      title: "Mindfulness & Meditation Coach",
      desc: "Guiding structured Alpha and Delta meditation protocols to restore sleep, emotional equilibrium, and cognitive sharpness.",
    },
  ];

  return (
    <div className="pt-28 pb-20">
      {/* ABOUT HERO WITH BESPOKE GOLD THEME BACKGROUND */}
      <section className="relative mx-auto max-w-7xl px-5 py-16 overflow-hidden">
        {/* Themed SVG Background Graphic */}
        <div
          className="pointer-events-none absolute inset-0 -top-10 opacity-60 bg-center bg-cover bg-no-repeat mix-blend-screen"
          style={{ backgroundImage: `url(${bgAbout})` }}
        />
        <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gold/10 blur-[130px]" />

        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <Eyebrow>The Mind Behind The Movement</Eyebrow>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Meet <span className="text-gold">Usha Patta</span>
            </h1>
            <p className="mt-3 text-lg font-medium text-primary">
              Mindful Empowerment Coach &amp; Art Mentor
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              {[
                "Motivational Speaker",
                "NLP Practitioner",
                "Art Therapist",
                "Meditation Trainer",
                "Impact-Certified Trainer",
                "Women Empowerment & Skill Development Trainer",
              ].map((title) => (
                <span
                  key={title}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-primary"
                >
                  {title}
                </span>
              ))}
            </div>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <strong className="text-foreground">Empowering Minds. Transforming Lives. Creating Independent Futures.</strong>
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              I am Usha Patta, a Mindful Empowerment Art Coach, Motivational Speaker and Trainer – IMPACT INTERNATIONAL, NLP Practitioner, Art Therapist and Meditation Trainer, passionate about transforming lives through mindset development, meditation, emotional wellbeing, motivation, creative learning and skill empowerment.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              My mission is to help women, children and teenagers overcome personal challenges, discover their inner strengths, build confidence and lead happier, healthier and more purposeful lives. Through personalized one-to-one sessions, meditation programs, motivational training, school workshops, art-based learning and entrepreneurship development programs, I aim to create opportunities for personal growth, emotional wellbeing and financial independence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenModal("Personal Coaching with Usha")}
                className={goldBtn}
              >
                Book 1:1 Session <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/916300173482?text=Hello%20Usha%2C%20I%20would%20like%20to%20connect%20and%20know%20more%20about%20your%20journey."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition hover:bg-primary/10"
              >
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gold opacity-50 blur-2xl animate-glow" />
            <div className="relative overflow-hidden rounded-3xl border-2 border-primary/70 bg-card p-2 shadow-gold">
              <img
                src={portraitImg}
                alt="Usha Patta"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl border border-primary/40 bg-card/90 p-4 shadow-gold backdrop-blur">
              <p className="text-2xl font-black text-gold">15+ Years</p>
              <p className="text-xs text-muted-foreground">Of Transforming Lives Globally</p>
            </div>
          </div>
        </div>
      </section>

      {/* REAL IMPACT IN ACTION: 1:1 COUNSELING & STUDENT MOTIVATION (USER AUTHENTIC PHOTOS) */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <Eyebrow>Real Impact · Real Transformation</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            In Session &amp; <span className="text-gold">On Stage</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            From deeply empathetic 1:1 emotional healing to high-energy keynotes for hundreds of students, witness Usha Patta in action.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Authentic Photo 1: 1:1 Counseling & Emotional Support */}
          <div className="group overflow-hidden rounded-3xl border border-primary/40 bg-card/80 p-6 sm:p-8 shadow-gold transition duration-300 hover:border-primary">
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 shadow-md">
              <img
                src={counselingImg}
                alt="1:1 Counseling & Emotional Support with Usha Patta"
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 rounded-full bg-background/90 px-3.5 py-1 text-xs font-bold text-primary border border-primary/40 backdrop-blur">
                1:1 Private Mentorship
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-2xl font-bold text-foreground">
                1:1 Counseling &amp; Emotional Support
              </h3>
              <p className="mt-2 text-sm text-primary font-medium">
                Personalized Healing · Stress Management · Mental Wellness
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                A safe, compassionate space designed to identify subconscious stress triggers, release emotional baggage, and restore deep inner harmony. Usha blends NLP reframing and mindful techniques to build resilient mental clarity.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {["Counseling Skills", "Mental Wellness", "Stress Management", "Emotional Wellbeing"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-semibold text-primary"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onOpenModal("1:1 Counseling & Emotional Support")}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold transition"
              >
                Schedule Private Session <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Authentic Photo 2: Motivational Speaking & Student Workshops */}
          <div className="group overflow-hidden rounded-3xl border border-primary/40 bg-card/80 p-6 sm:p-8 shadow-gold transition duration-300 hover:border-primary">
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 shadow-md">
              <img
                src={speakingImg}
                alt="Motivation Session for Students by Usha Patta"
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 rounded-full bg-background/90 px-3.5 py-1 text-xs font-bold text-primary border border-primary/40 backdrop-blur">
                Keynote &amp; Student Seminars
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-2xl font-bold text-foreground">
                Motivation &amp; Leadership for Youth
              </h3>
              <p className="mt-2 text-sm text-primary font-medium">
                Goal Setting · Self-Confidence · Positive Mindset
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Impact-certified keynote presentations and interactive workshops in schools, colleges, and youth summits. Usha inspires young minds to overcome academic pressure, eliminate fear of failure, and cultivate future-ready leadership.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {["Goal Setting", "Self-Confidence", "Time Management", "Future Ready Skills"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-semibold text-primary"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onOpenModal("Motivational Speaking & School Workshop")}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold transition"
              >
                Book Institutional Seminar <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PHILOSOPHY & VISION */}
      <section className="border-y border-border bg-card/30 py-20 my-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <Eyebrow>Core Philosophy</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Principles That Guide Every <span className="text-gold">Transformation</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className={card}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-primary">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">My Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                To create a society where individuals have healthier minds, women have confidence and financial independence, and children grow into focused, creative, confident and emotionally strong individuals.
              </p>
            </div>

            <div className={card}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-foreground">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">My Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                To empower people through the right combination of mindset development, meditation, motivation, creative learning, emotional wellbeing and skill development. To help every individual discover their potential, overcome challenges and move towards a more balanced, confident and purposeful life.
              </p>
            </div>

            <div className={card}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-primary">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">My Belief</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A calm mind creates clarity. A confident mind creates possibilities. A skilled woman creates independence. An empowered child creates a brighter future.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="font-display text-2xl font-bold text-gold tracking-wide">
              &ldquo;EMPOWERING EVERY WOMAN TO PAINT HER PURPOSE AND FUTURE&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* CREDENTIALS & CERTIFICATIONS */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mx-auto max-w-3xl text-center mb-14">
          <Eyebrow>Certified Expertise</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Accreditations &amp; <span className="text-gold">Certifications</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-sm">
            Trained and certified across globally recognized human potential and neuro-cognitive organizations.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {credentials.map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card/60 p-6 flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-primary">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL REACH STATS */}
      <section className="border-t border-border bg-card/20 py-20 mt-16">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <Eyebrow>International Presence</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Teaching Across <span className="text-gold">5+ Countries</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-sm max-w-xl mx-auto">
            Live interactive batches tailored to multiple time zones with active students from India, USA, Canada, Singapore, and UAE.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5 max-w-4xl mx-auto">
            {["India 🇮🇳", "USA 🇺🇸", "Canada 🇨🇦", "Singapore 🇸🇬", "UAE 🇦🇪"].map((country) => (
              <div key={country} className="rounded-2xl border border-border bg-card p-5 font-bold text-sm">
                {country}
              </div>
            ))}
          </div>
          <div className="mt-12">
            <button onClick={() => navigate("/services")} className={goldBtn}>
              Explore All Programs <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
