import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsContent } from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { useInView } from '../hooks/useInView';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isInView } = useInView<HTMLElement>();
  const items = testimonialsContent.items;

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="bg-brand-surface-alt py-20 sm:py-28 border-t border-brand-border"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <SectionHeading
            eyebrow={testimonialsContent.eyebrow}
            badge={testimonialsContent.badge}
            title={testimonialsContent.title}
            description={testimonialsContent.description}
          />

          <div className="flex items-center gap-2.5 self-start md:self-end">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-primary transition hover:bg-brand-primary hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-primary transition hover:bg-brand-primary hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <figure
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 border reveal ${
                  isHighlighted
                    ? 'bg-white border-brand-accent/45 shadow-editorial -translate-y-1'
                    : 'bg-brand-surface/80 border-brand-border hover:bg-white'
                } ${isInView ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent-soft text-brand-accent">
                      <Quote className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-brand-surface-alt px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
                      Sample Quote
                    </span>
                  </div>

                  <blockquote className="font-serif text-[1.18rem] leading-[1.6] text-brand-charcoal">
                    {item.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-8 pt-5 border-t border-brand-border/80 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xs font-bold tracking-wider text-white">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-primary">{item.name}</p>
                    <p className="text-xs text-brand-muted">
                      {item.role} · {item.chapter}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
