import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { initiativesContent, type InitiativeItem } from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { EditorialImage } from './EditorialImage';
import { useInView } from '../hooks/useInView';

interface InitiativesSectionProps {
  onSelectInitiative: (initiative: InitiativeItem) => void;
}

export const InitiativesSection: React.FC<InitiativesSectionProps> = ({
  onSelectInitiative,
}) => {
  const { ref, isInView } = useInView<HTMLElement>();
  const [featured, ...secondary] = initiativesContent.items;

  return (
    <section
      id="initiatives"
      ref={ref}
      className="bg-brand-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className={`mb-14 reveal ${isInView ? 'is-visible' : ''}`}>
          <SectionHeading
            eyebrow={initiativesContent.eyebrow}
            badge={initiativesContent.badge}
            title={initiativesContent.title}
            description={initiativesContent.description}
          />
        </div>

        {/* Featured flagship editorial card */}
        {featured && (
          <article
            className={`group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2rem] border border-brand-border bg-white shadow-editorial mb-8 lg:mb-10 reveal ${
              isInView ? 'is-visible' : ''
            }`}
          >
            <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] overflow-hidden">
              <EditorialImage
                src={featured.image}
                alt={featured.imageAlt}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
              <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  <Sparkles className="h-3 w-3 text-brand-accent-soft" />
                  Featured · {featured.category}
                </span>
                <span className="rounded-full bg-brand-surface/92 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-charcoal backdrop-blur-sm">
                  {featured.status}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent mb-3">
                  Initiative 01
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-medium leading-[1.15] text-brand-primary">
                  {featured.title}
                </h3>
                <p className="mt-4 text-[15.5px] leading-[1.75] text-brand-muted">
                  {featured.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-brand-border/80 pt-5">
                  {featured.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-brand-charcoal/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectInitiative(featured)}
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-mid group/btn"
              >
                Explore Program
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </article>
        )}

        {/* Secondary staggered editorial cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {secondary.map((item, idx) => (
            <article
              key={item.id}
              className={`group flex flex-col overflow-hidden rounded-[2rem] border border-brand-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial reveal ${
                isInView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${(idx + 1) * 110}ms` }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-brand-surface/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-primary backdrop-blur-sm">
                    {item.category}
                  </span>
                  <span className="rounded-full bg-brand-primary-dark/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
                    Initiative 0{idx + 2}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium leading-[1.2] text-brand-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.72] text-brand-muted">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-brand-border/80 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectInitiative(item)}
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition hover:text-brand-accent"
                  >
                    Explore More
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </button>
                  <span className="text-[11px] font-medium text-brand-muted">
                    Editable Program Brief
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
