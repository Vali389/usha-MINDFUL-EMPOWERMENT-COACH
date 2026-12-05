import React from "react";
import { Sparkles, ArrowRight, ArrowUp, Instagram, Mail, Phone, MapPin, Globe } from "lucide-react";
import { useRouter } from "../context/RouterContext";
import logoImg from "../assets/usha_logo.jpg";
import { WhatsAppIcon } from "./EnrollmentForm";

interface FooterProps {
  onOpenModal: (course?: string) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const { navigate } = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/80 bg-background pt-16 pb-12 overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* PRE-FOOTER INVITATION BANNER */}
        <div className="relative mb-20 overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-[#1a1510] via-card to-[#14100c] p-8 sm:p-12 lg:p-14 shadow-[0_15px_50px_-10px_rgba(212,175,55,0.2)]">
          {/* Subtle Ambient Radial Highlight */}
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
                Whether you want to master fine art, launch a home-based teaching career, or condition your mind for profound calm and clarity, Usha Patta is here to guide you every step of the way.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 lg:justify-end items-stretch sm:items-center">
              <button
                onClick={() => onOpenModal("General Enrollment — Footer")}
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
            <button onClick={() => navigate("/")} className="flex items-center gap-3 text-left">
              <div className="relative">
                <img
                  src={logoImg}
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
            </button>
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
                <button
                  onClick={() => navigate("/services/art-education-skill-development")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Passion Into Profit (Art Career)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/services/art-education-skill-development")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Online Art Classes (Ages 5+)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/services/mind-empowerment-meditation")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Neuro Gym (Mind &amp; Sleep)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/services/women-empowerment-wellbeing")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Women Empowerment &amp; Wellbeing
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/services/women-entrepreneurship-independence")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Women Entrepreneurship Guidance
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/services/child-teen-development")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Child &amp; Teen Development
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links Column (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Pages &amp; Navigation
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <button
                  onClick={() => navigate("/")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/about")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  About Usha
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/services")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  All Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/contact")}
                  className="text-left text-muted-foreground transition hover:text-primary"
                >
                  Contact &amp; Enroll
                </button>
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
