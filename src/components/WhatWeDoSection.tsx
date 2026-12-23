import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { whatWeDoContent, type FocusCategory } from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { EditorialImage } from './EditorialImage';
import { useInView } from '../hooks/useInView';

interface WhatWeDoSectionProps {
  onSelectCategory: (category: FocusCategory) => void;
}

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ onSelectCategory }) => {
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section
      id="what-we-do"
      ref={ref}
      className="bg-brand-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 reveal ${isInView ? 'is-visible' : ''}`}>
          <SectionHeading
            eyebrow={whatWeDoContent.eyebrow}
            badge={whatWeDoContent.badge}
            title={whatWeDoContent.title}
            description={whatWeDoContent.description}
          />
          <div className="shrink-0 rounded-2xl border border-brand-accent/25 bg-brand-accent-soft/65 px-5 py-3.5 max-w-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
              Client Review Note
            </p>
            <p className="mt-1 text-xs leading-relaxed text-brand-charcoal/80">
              Click any card to preview editable scope details. Replace with confirmed ASSETIND objectives.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {whatWeDoContent.categories.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`group text-left flex flex-col overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-editorial hover:border-brand-primary/25 reveal ${
                isInView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <EditorialImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/65 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-surface/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-primary backdrop-blur-sm">
                    {cat.tag}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-primary shadow-sm transition-all duration-300 group-hover:bg-brand-accent group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <span className="absolute bottom-3.5 left-5 font-serif text-3xl font-medium text-white/90 tabular-figures">
                  {cat.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-[1.45rem] font-medium leading-snug text-brand-primary group-hover:text-brand-accent transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm sm:text-[14.5px] leading-[1.7] text-brand-muted">
                  {cat.shortDescription}
                </p>
                <div className="mt-5 pt-4 border-t border-brand-border/80 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary">
                  <span>View Example Scope</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
