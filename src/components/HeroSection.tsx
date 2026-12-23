import React from 'react';
import { ArrowDownRight, ArrowRight, Compass } from 'lucide-react';
import { heroContent } from '../data/siteContent';

interface HeroSectionProps {
  onGetInvolved: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetInvolved }) => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] max-h-[1020px] flex flex-col justify-end overflow-hidden bg-brand-primary-dark text-white"
    >
      {/* Full-bleed authentic editorial photograph */}
      <img
        src={heroContent.image}
        alt={heroContent.imageAlt}
        fetchPriority="high"
        className="animate-hero-image absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Refined dual-layer editorial scrim for optimal legibility */}
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="hero-scrim-side absolute inset-0" aria-hidden="true" />

      {/* Main hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-36 pb-10 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9 xl:col-span-8 animate-hero-in">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent-soft backdrop-blur-md ring-1 ring-white/20 mb-6">
              <Compass className="h-3.5 w-3.5 text-brand-accent" />
              <span>{heroContent.eyebrow}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.35rem,5.4vw,4.65rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white text-balance">
              {heroContent.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-[1.7] text-white/82 font-normal">
              {heroContent.subtext}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#initiatives"
                className="group inline-flex items-center gap-2.5 rounded-full bg-brand-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all duration-200 hover:bg-brand-accent-hover hover:-translate-y-0.5"
              >
                {heroContent.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onGetInvolved}
                className="inline-flex items-center gap-2 rounded-full bg-white/12 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md ring-1 ring-white/30 transition-all duration-200 hover:bg-white hover:text-brand-primary"
              >
                {heroContent.secondaryCta}
              </button>
            </div>
          </div>

          {/* Editorial photography caption card */}
          <div className="hidden lg:flex lg:col-span-3 xl:col-span-4 justify-end">
            <div className="max-w-[290px] rounded-2xl bg-brand-primary-dark/55 p-4 backdrop-blur-md ring-1 ring-white/15">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-accent-soft mb-1">
                Editorial Frame
              </p>
              <p className="font-serif text-sm text-white leading-snug">
                {heroContent.captionTitle}
              </p>
              <p className="mt-1 text-[11px] text-white/60 leading-snug">
                {heroContent.captionSub}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom quick-anchor editorial strip */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {heroContent.quickLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group flex items-center justify-between gap-2 text-white/80 transition hover:text-white"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-brand-accent">
                  {item.meta}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <ArrowDownRight className="h-4 w-4 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
