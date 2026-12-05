import React, { useState } from "react";
import {
  Sparkles, Mail, Phone, MapPin, Globe, ChevronDown, Clock, ShieldCheck, Heart, ArrowRight
} from "lucide-react";
import { EnrollmentForm, WhatsAppIcon, WA_NUMBER } from "../components/EnrollmentForm";
import { PageHero } from "../components/PageHero";
import heroContactImg from "../assets/hero_contact.jpg";
import { useRouter } from "../context/RouterContext";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

export function ContactPage() {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const contactCards = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp / Direct Phone",
      val: "+91 6300173482",
      link: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Usha, I want to inquire about your programs.")}`,
      actionText: "Chat on WhatsApp",
      highlight: true,
    },
    {
      icon: Mail,
      label: "Official Email",
      val: "usha.artworks@gmail.com",
      link: "mailto:usha.artworks@gmail.com",
      actionText: "Send an Email",
    },
    {
      icon: Globe,
      label: "Instagram Community",
      val: "@ushaartworks..",
      link: "https://www.instagram.com/ushaartworks../",
      actionText: "Follow on Instagram",
    },
    {
      icon: MapPin,
      label: "Location Base",
      val: "Hyderabad, India",
      desc: "Live Interactive Classes Worldwide across USA, Canada, Singapore & UAE",
    },
  ];

  const faqs = [
    {
      q: "How does the WhatsApp enrollment process work?",
      a: "When you fill out the enrollment form on this page and click 'Continue on WhatsApp', your chosen program, name, phone, timing preference, and goals are automatically formatted into a clear message. WhatsApp opens instantly on your mobile or desktop, and you simply hit send to start chatting directly with Usha Patta.",
    },
    {
      q: "Can international students from the USA, Canada, or Singapore join?",
      a: "Yes! A large percentage of our students and mentees are located in the United States, Canada, Singapore, the UK, and the Middle East. Class timings and 1:1 sessions are organized to suit your local timezone comfortably.",
    },
    {
      q: "What materials do I need before starting the online art classes?",
      a: "For the initial sessions, basic drawing sheets, pencils, and pastels or watercolors are sufficient. Upon enrollment, Usha provides a detailed, curated materials guide tailored to your specific course level.",
    },
    {
      q: "Is there any age limit for Neuro Gym or Art Classes?",
      a: "Art classes welcome students from ages 5 up to seniors and elders. Neuro Gym and Passion Into Profit are open to all adults aged 20+, homemakers, career-break women, professionals, and students.",
    },
  ];

  return (
    <div className="pb-20">
      {/* EDITORIAL PAGE HERO WITH FULL-BLEED GENERATED BACKGROUND */}
      <PageHero
        image={heroContactImg}
        label="Direct Contact & Enrollment"
        title="Get in Touch &"
        highlight="Enroll"
        subtitle="Have questions or ready to begin? Complete the enrollment form below to connect directly with Usha Patta on WhatsApp, or reach out through our official channels."
        actions={
          <>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Usha, I would like to enquire about your programs.")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition hover:scale-[1.03] hover:brightness-110"
            >
              Chat on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => navigate("/services")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/50 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
            >
              Explore 7 Programs
            </button>
          </>
        }
      />

      {/* FORM + CONTACT INFO GRID */}
      <section className="mx-auto max-w-7xl px-5 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] items-start">
          {/* ENROLLMENT FORM */}
          <div className="rounded-3xl border border-primary/40 bg-card p-6 sm:p-10 shadow-gold">
            <div className="mb-8 border-b border-border/80 pb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Sparkles className="h-4 w-4" /> Priority Response
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold">
                Direct WhatsApp <span className="text-gold">Enrollment Form</span>
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Enter your details below. Once you click submit, your customized request will open directly in WhatsApp with Usha Patta.
              </p>
            </div>
            <EnrollmentForm />
          </div>

          {/* CONTACT DETAILS CARDS */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Official Contact Channels</h3>

            <div className="grid gap-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className={`rounded-2xl border p-5 transition ${
                      card.highlight
                        ? "border-primary/70 bg-secondary/80 ring-1 ring-primary/40 shadow-gold"
                        : "border-border bg-card/70"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {card.label}
                        </p>
                        <p className="mt-1 text-base font-bold text-foreground break-all">
                          {card.val}
                        </p>
                        {card.desc && (
                          <p className="mt-1 text-xs text-muted-foreground">{card.desc}</p>
                        )}
                        {card.link && (
                          <a
                            href={card.link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-gold transition"
                          >
                            <span>{card.actionText}</span> →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Operating Hours Box */}
            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <div className="flex items-center gap-2.5 text-primary">
                <Clock className="h-5 w-5" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Availability &amp; Hours</h4>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                <li className="flex justify-between">
                  <span>Monday – Saturday:</span>
                  <span className="font-semibold text-foreground">9:00 AM – 8:00 PM IST</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold text-foreground">By Appointment</span>
                </li>
                <li className="flex justify-between">
                  <span>Timezones Supported:</span>
                  <span className="font-semibold text-foreground">IST, EST, PST, SGT, GST</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-5 py-16 border-t border-border mt-16">
        <div className="text-center mb-12">
          <Eyebrow>Frequently Asked Questions</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold">Everything You Need to Know</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="rounded-2xl border border-border bg-card/60">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-sm sm:text-base"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                    openFaq === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
