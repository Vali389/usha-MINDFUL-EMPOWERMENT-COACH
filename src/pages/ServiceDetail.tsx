import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Globe,
  Users,
  Clock,
  Award,
  Layers,
} from "lucide-react";
import { CORE_SERVICES, type CoreService } from "../data/services";
import { useRouter } from "../context/RouterContext";
import { WhatsAppIcon, WA_NUMBER } from "../components/EnrollmentForm";
import counselingImg from "../assets/usha_counseling.jpg";
import speakingImg from "../assets/usha_speaking.jpg";

interface ServiceDetailProps {
  slug: string;
  onOpenModal: (course?: string) => void;
}

const goldBtn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition hover:scale-[1.03] hover:brightness-110";
const ghostBtn =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-7 py-3.5 text-sm font-semibold text-foreground transition hover:bg-primary/10";
const card =
  "rounded-2xl border border-border bg-card/70 p-7 transition duration-300 hover:border-primary/50 hover:shadow-gold";

export function ServiceDetailPage({ slug, onOpenModal }: ServiceDetailProps) {
  const { navigate } = useRouter();
  const currentIndex = CORE_SERVICES.findIndex((s) => s.slug === slug);
  const service: CoreService =
    currentIndex >= 0 ? CORE_SERVICES[currentIndex] : CORE_SERVICES[0];

  const prevService =
    CORE_SERVICES[(currentIndex - 1 + CORE_SERVICES.length) % CORE_SERVICES.length];
  const nextService = CORE_SERVICES[(currentIndex + 1) % CORE_SERVICES.length];

  const Icon = service.icon;
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Hello Usha, I would like detailed information and enrollment options for: ${service.title}.`
  )}`;

  return (
    <div className="pt-24 pb-24">
      {/* FULL-WIDTH HERO BANNER WITH CUSTOM GENERATED SERVICE IMAGE */}
      <section className="relative overflow-hidden border-b border-border/80 bg-background">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover opacity-25 blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
          <div className="absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gold/15 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:py-20">
          {/* Breadcrumb & Back */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => navigate("/services")}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-semibold text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-primary" />
              Back to All Services
            </button>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <button onClick={() => navigate("/")} className="hover:text-primary transition">
                Home
              </button>
              <span>/</span>
              <button onClick={() => navigate("/services")} className="hover:text-primary transition">
                Services
              </button>
              <span>/</span>
              <span className="text-primary font-semibold">Program {service.num}</span>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Program {service.num} · {service.cat}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-semibold text-gold">{service.tagline}</p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.shortDesc}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  onClick={() => onOpenModal(service.title)}
                  className={goldBtn}
                >
                  Enroll in This Program <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] transition hover:bg-[#20ba5a] hover:scale-[1.03]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Featured Generated Image Frame */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-3 rounded-3xl bg-gold opacity-40 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border-2 border-primary/60 bg-card p-2 shadow-gold">
                <img
                  src={service.image}
                  alt={service.title}
                  className="aspect-[16/11] w-full rounded-2xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                    <Icon className="h-4 w-4 text-primary" />
                    Usha Patta · Mindful Empowerment
                  </span>
                  <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-bold text-primary">
                    Program {service.num}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT BODY */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] items-start">
          {/* LEFT COLUMN: FULL OVERVIEW, CHALLENGES/TOPICS, METHODOLOGY, OUTCOMES */}
          <div className="space-y-10">
            {/* Overview */}
            <div className={card}>
              <h2 className="text-2xl font-bold">
                About <span className="text-gold">This Program</span>
              </h2>
              <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {service.overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* Key Areas / Challenges Addressed */}
            <div className={`${card} border-primary/40 bg-secondary/50`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-primary-foreground">
                  <Layers className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold">{service.focusTitle}</h2>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-background/60 p-3.5 text-sm"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Approach & Outcomes */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className={card}>
                <h3 className="text-lg font-bold text-primary">Who Is This For?</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {service.whoIsItFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={card}>
                <h3 className="text-lg font-bold text-primary">Key Outcomes</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Methodology */}
            <div className={card}>
              <h3 className="text-xl font-bold">Coaching Methodology</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {service.approachSummary}
              </p>
            </div>

            {/* Authentic Session Showcase when relevant */}
            {(service.slug === "mind-empowerment-meditation" ||
              service.slug === "motivational-speaking-school-training") && (
              <div className="overflow-hidden rounded-3xl border border-primary/40 bg-card p-6 shadow-gold">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Real Session Snapshot
                </span>
                <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_1.2fr] items-center">
                  <img
                    src={
                      service.slug === "mind-empowerment-meditation"
                        ? counselingImg
                        : speakingImg
                    }
                    alt={service.title}
                    className="aspect-[4/3] w-full rounded-2xl border border-primary/30 object-cover"
                  />
                  <div>
                    <h4 className="text-lg font-bold">
                      {service.slug === "mind-empowerment-meditation"
                        ? "Empathetic 1:1 Personal Guidance"
                        : "Live Institutional Workshops & Seminars"}
                    </h4>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {service.slug === "mind-empowerment-meditation"
                        ? "Experience calm, confidential, deeply personalized coaching directly with Usha Patta to overcome stress, reset sleep cycles, and restore clarity."
                        : "Activity-oriented interactive assemblies designed to inspire students across schools and colleges with practical confidence and safety skills."}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR: FORMAT INFO + ENROLLMENT CARD */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl border border-primary/50 bg-gradient-to-b from-card via-secondary/60 to-card p-7 shadow-gold">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Award className="h-4 w-4" /> Program Details
              </span>
              <h3 className="mt-2 text-xl font-bold">{service.title}</h3>

              <div className="mt-6 space-y-4 border-t border-border/80 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Delivery Mode</p>
                    <p className="font-semibold">{service.formatDetails.mode}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Session Structure</p>
                    <p className="font-semibold">{service.formatDetails.format}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Ideal Audience</p>
                    <p className="font-semibold">{service.formatDetails.audience}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Availability</p>
                    <p className="font-semibold">{service.formatDetails.reach}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  onClick={() => onOpenModal(service.title)}
                  className={`${goldBtn} w-full`}
                >
                  Enroll / Book Consultation <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/10 px-6 py-3 text-sm font-bold text-[#25D366] transition hover:bg-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Quick Message on WhatsApp
                </a>
              </div>
            </div>

            {/* ALL 7 PROGRAMS QUICK SWITCHER */}
            <div className="rounded-3xl border border-border bg-card/70 p-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                All 7 Core Programs
              </h4>
              <div className="mt-4 space-y-2">
                {CORE_SERVICES.map((item) => {
                  const active = item.slug === service.slug;
                  return (
                    <button
                      key={item.slug}
                      onClick={() => navigate(`/services/${item.slug}`)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? "bg-gold text-primary-foreground shadow-gold"
                          : "border border-transparent bg-background/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      }`}
                    >
                      <span className="shrink-0 font-bold">{item.num}.</span>
                      <span className="line-clamp-1">{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* PREVIOUS / NEXT SERVICE NAVIGATION */}
        <div className="mt-16 grid gap-4 border-t border-border/80 pt-10 sm:grid-cols-2">
          <button
            onClick={() => navigate(`/services/${prevService.slug}`)}
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 text-left transition hover:border-primary/50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition group-hover:border-primary">
              <ArrowLeft className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Previous Program ({prevService.num})
              </p>
              <p className="truncate font-bold text-foreground group-hover:text-gold transition">
                {prevService.title}
              </p>
            </div>
          </button>

          <button
            onClick={() => navigate(`/services/${nextService.slug}`)}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card/60 p-5 text-right transition hover:border-primary/50"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Next Program ({nextService.num})
              </p>
              <p className="truncate font-bold text-foreground group-hover:text-gold transition">
                {nextService.title}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition group-hover:border-primary">
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>
        </div>

        <div className="mt-10 text-center">
          <button onClick={() => navigate("/services")} className={ghostBtn}>
            View Complete Programs &amp; Neuro Gym Overview
          </button>
        </div>
      </section>
    </div>
  );
}
