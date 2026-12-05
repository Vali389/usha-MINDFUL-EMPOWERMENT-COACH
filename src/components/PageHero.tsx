import React from "react";
import { Sparkles } from "lucide-react";

interface PageHeroProps {
  image: string;
  label: string;
  title: string;
  highlight?: string;
  subtitle: string;
  actions?: React.ReactNode;
  breadcrumb?: React.ReactNode;
}

export function PageHero({
  image,
  label,
  title,
  highlight,
  subtitle,
  actions,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative mt-20 flex h-[460px] sm:h-[520px] lg:h-[580px] xl:h-[620px] w-full items-center overflow-hidden border-b border-border/60 bg-background">
      {/* Entire hero background filled edge-to-edge at native crispness */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right sm:object-[center_45%]"
      />

      {/* Left-side contrast scrim only where text sits; keeps right artwork & golden waves crisp */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-background/85 via-background/40 to-transparent lg:w-1/2 lg:from-background/55 lg:via-background/15 lg:to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-8">
        {breadcrumb && <div className="mb-4">{breadcrumb}</div>}

        <div className="max-w-xl text-left">
          <div className="animate-fadedown">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.26em] text-primary backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {label}
            </span>
          </div>

          <h1
            className="animate-fadeup mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            style={{ animationDelay: "120ms" }}
          >
            {title}{" "}
            {highlight && <span className="text-gold italic">{highlight}</span>}
          </h1>

          <p
            className="animate-fadeup mt-3 sm:mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base"
            style={{ animationDelay: "240ms" }}
          >
            {subtitle}
          </p>

          {actions && (
            <div
              className="animate-fadeup mt-6 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "360ms" }}
            >
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
