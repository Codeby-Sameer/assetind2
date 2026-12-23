import React, { useState } from 'react';
import { Calendar, Eye, Target, Compass } from 'lucide-react';
import { storyContent } from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { EditorialImage } from './EditorialImage';
import { useInView } from '../hooks/useInView';

export const OurStorySection: React.FC = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const { ref, isInView } = useInView<HTMLElement>();
  const activeMilestone = storyContent.timeline[activePhaseIndex];

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-brand-surface py-20 sm:py-28 lg:py-32 editorial-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Asymmetric Editorial Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className={`lg:col-span-6 reveal ${isInView ? 'is-visible' : ''}`}>
            <SectionHeading
              eyebrow={storyContent.eyebrow}
              badge="Editable Content"
              title={storyContent.title}
            />
            <p className="mt-6 text-lg sm:text-[19px] leading-[1.65] text-brand-charcoal font-normal">
              {storyContent.lead}
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-brand-muted">
              {storyContent.body}
            </p>

            {/* Purpose callout */}
            <div className="mt-8 rounded-2xl bg-brand-primary-soft/75 border border-brand-primary/10 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-brand-primary">
                    {storyContent.purposeTitle}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-brand-charcoal/80">
                    {storyContent.purposeText}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-6 space-y-6 reveal reveal-delay-1 ${isInView ? 'is-visible' : ''}`}>
            <div className="relative">
              <EditorialImage
                src={storyContent.image}
                alt={storyContent.imageAlt}
                className="aspect-[16/10] w-full rounded-3xl shadow-editorial"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs rounded-2xl bg-brand-surface/95 px-4 py-3 backdrop-blur-md border border-brand-border shadow-sm">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
                  Organization Profile
                </p>
                <p className="mt-0.5 text-xs font-medium text-brand-charcoal">
                  Replace this draft visual and story with official ASSETIND milestones.
                </p>
              </div>
            </div>

            {/* Mission & Vision Side-by-Side Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <article className="group rounded-2xl border border-brand-border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-medium text-brand-primary">
                  {storyContent.visionTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-brand-muted">
                  {storyContent.visionText}
                </p>
              </article>

              <article className="group rounded-2xl border border-brand-border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-medium text-brand-primary">
                  {storyContent.missionDraftTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-brand-muted">
                  {storyContent.missionDraftText}
                </p>
              </article>
            </div>
          </div>
        </div>

        {/* Visual Interactive Timeline Placeholder */}
        <div
          className={`mt-20 lg:mt-24 rounded-3xl bg-brand-surface-alt border border-brand-border p-6 sm:p-10 lg:p-12 reveal reveal-delay-2 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-brand-border">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
                <Calendar className="h-3.5 w-3.5" />
                <span>Organizational Journey · Timeline Placeholder</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-brand-primary">
                From Shared Beginning to National Collaboration
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-brand-muted max-w-sm">
              Select a phase below to preview editable milestone details. Replace with verified historical dates.
            </p>
          </div>

          {/* Horizontal interactive node track */}
          <div className="relative mt-9">
            <div
              className="hidden md:block absolute top-[22px] left-6 right-6 h-[1.5px] bg-brand-border"
              aria-hidden="true"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {storyContent.timeline.map((item, idx) => {
                const isActive = idx === activePhaseIndex;
                return (
                  <button
                    key={item.phase}
                    type="button"
                    onClick={() => setActivePhaseIndex(idx)}
                    aria-pressed={isActive}
                    className={`group relative flex flex-col items-start text-left rounded-2xl p-3.5 transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-primary text-white shadow-editorial'
                        : 'bg-brand-surface/80 text-brand-charcoal hover:bg-white border border-brand-border/80'
                    }`}
                  >
                    <span
                      className={`mb-3 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
                        isActive
                          ? 'border-brand-accent bg-brand-accent'
                          : 'border-brand-primary/30 bg-white group-hover:border-brand-accent'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isActive ? 'text-brand-accent-soft' : 'text-brand-accent'
                      }`}
                    >
                      {item.phase}
                    </span>
                    <span className="mt-1 font-serif text-[15px] font-medium leading-snug">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Milestone Detail Panel */}
          <div className="mt-7 rounded-2xl bg-white border border-brand-border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-accent-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent mb-3">
                {activeMilestone.phase} · {activeMilestone.yearLabel}
              </div>
              <h4 className="font-serif text-2xl font-medium text-brand-primary">
                {activeMilestone.title}
              </h4>
              <p className="mt-2 text-base text-brand-charcoal/85 leading-relaxed">
                {activeMilestone.summary}
              </p>
              <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                {activeMilestone.detail}
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              {storyContent.timeline.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhaseIndex(idx)}
                  aria-label={`View timeline phase ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activePhaseIndex
                      ? 'w-8 bg-brand-accent'
                      : 'w-2 bg-brand-border hover:bg-brand-primary/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
