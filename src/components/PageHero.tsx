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
    <section className="relative mt-20 flex min-h-[500px] lg:min-h-0 w-full items-center overflow-hidden border-b border-border/60 bg-background">
      {/* Full 16:9 image rendered uncropped and at native sharpness on desktop */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none block h-[500px] w-full object-cover object-right lg:h-auto lg:w-full"
      />

      {/* Left-side contrast scrim only where text sits; keeps right artwork & golden waves crisp */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-background/85 via-background/45 to-transparent lg:w-1/2 lg:from-background/55 lg:via-background/15 lg:to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:py-12">
          {breadcrumb && <div className="mb-4 sm:mb-6">{breadcrumb}</div>}

          <div className="max-w-xl text-left">
            <div className="animate-fadedown">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.26em] text-primary backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {label}
              </span>
            </div>

            <h1
              className="animate-fadeup mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl xl:text-6xl"
              style={{ animationDelay: "120ms" }}
            >
              {title}{" "}
              {highlight && <span className="text-gold italic">{highlight}</span>}
            </h1>

            <p
              className="animate-fadeup mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              {subtitle}
            </p>

            {actions && (
              <div
                className="animate-fadeup mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: "360ms" }}
              >
                {actions}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
