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
    <section className="relative flex min-h-[58vh] sm:min-h-[68vh] lg:min-h-[76vh] items-center overflow-hidden border-b border-border/60 pt-28 pb-14">
      {/* Full-bleed background image rendered at native crispness (no blur or heavy zoom) */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center sm:object-right"
      />
      {/* Subtle left-side scrim for text contrast without dulling or blurring the artwork */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-3/5 bg-gradient-to-r from-background/80 via-background/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-10 sm:py-16">
        {breadcrumb && <div className="mb-6">{breadcrumb}</div>}

        <div className="max-w-2xl text-left">
          <div className="animate-fadedown">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.26em] text-primary backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {label}
            </span>
          </div>

          <h1
            className="animate-fadeup mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            {title}{" "}
            {highlight && <span className="text-gold italic">{highlight}</span>}
          </h1>

          <p
            className="animate-fadeup mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {subtitle}
          </p>

          {actions && (
            <div
              className="animate-fadeup mt-8 flex flex-wrap items-center gap-4"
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
