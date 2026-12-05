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
    <section className="relative flex min-h-[42vh] sm:min-h-[48vh] items-center overflow-hidden border-b border-border/60 pt-22 pb-6">
      {/* Full-bleed background image with slow slide-zoom motion */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="animate-slide-zoom pointer-events-none absolute inset-0 h-full w-full object-cover object-center sm:object-right brightness-100"
      />
      {/* Directional dark gradient overlays matching editorial hero readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-background/30" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-8 sm:py-10">
        {breadcrumb && <div className="mb-5">{breadcrumb}</div>}

        <div className="max-w-2xl text-left">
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
            className="animate-fadeup mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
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
