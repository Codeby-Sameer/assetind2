import React from 'react';
import {
  Users,
  Sparkles,
  Compass,
  Handshake,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { missionContent, type CoreValue } from '../data/siteContent';
import { EditorialImage } from './EditorialImage';
import { useInView } from '../hooks/useInView';

const iconMap: Record<CoreValue['icon'], React.FC<{ className?: string }>> = {
  users: Users,
  sparkles: Sparkles,
  compass: Compass,
  handshake: Handshake,
  shield: ShieldCheck,
  trending: TrendingUp,
};

export const OurMissionSection: React.FC = () => {
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section
      id="mission"
      ref={ref}
      className="relative overflow-hidden bg-brand-primary text-white py-20 sm:py-28 lg:py-32 grain-subtle"
    >
      {/* Decorative architectural arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full border border-brand-accent/20"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Bold Editorial Statement */}
          <div className={`lg:col-span-7 reveal ${isInView ? 'is-visible' : ''}`}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-soft">
                <span className="h-[1.5px] w-7 rounded-full bg-brand-accent" />
                {missionContent.eyebrow}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80 ring-1 ring-white/15">
                Draft Statement
              </span>
            </div>

            <blockquote className="font-serif text-[clamp(1.9rem,3.6vw,3.15rem)] font-medium leading-[1.18] tracking-[-0.02em] text-white text-balance">
              {missionContent.statement}
            </blockquote>

            <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand-accent-soft/85">
              {missionContent.statementNote}
            </p>

            <p className="mt-6 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-white/75">
              {missionContent.supportingText}
            </p>
          </div>

          {/* Supporting Editorial Photograph */}
          <div className={`lg:col-span-5 reveal reveal-delay-1 ${isInView ? 'is-visible' : ''}`}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl border border-brand-accent/45"
              />
              <EditorialImage
                src={missionContent.image}
                alt={missionContent.imageAlt}
                className="relative aspect-[4/5] w-full rounded-3xl shadow-elevated ring-1 ring-white/15"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-brand-primary-dark/75 p-4 backdrop-blur-md ring-1 ring-white/15">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-accent-soft">
                  Shared Stewardship
                </p>
                <p className="mt-1 text-xs text-white/85">
                  Purpose-driven collaboration grounded in listening, transparency, and mutual respect.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Organizational Core Values Grid */}
        <div
          className={`mt-20 pt-14 border-t border-white/15 reveal reveal-delay-2 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent-soft">
                Guiding Values (Editable)
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-white">
                Principles that shape how we work together
              </h3>
            </div>
            <p className="text-sm text-white/65 max-w-sm">
              Six foundational values representing unity, empowerment, collaboration, and social responsibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {missionContent.values.map((val, idx) => {
              const Icon = iconMap[val.icon];
              return (
                <div
                  key={val.id}
                  className="group rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/12 transition-all duration-300 hover:bg-white/[0.11] hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 35}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent/20 text-brand-accent-soft ring-1 ring-brand-accent/30 transition group-hover:bg-brand-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-white/35">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-medium text-white">{val.title}</h4>
                  <p className="mt-2 text-sm leading-[1.65] text-white/72">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
