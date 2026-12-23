import React from 'react';
import { Info } from 'lucide-react';
import { impactContent, type ImpactMetric } from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';

const MetricCard: React.FC<{ metric: ImpactMetric; start: boolean; index: number }> = ({
  metric,
  start,
  index,
}) => {
  const count = useCountUp(metric.value, start, 1600 + index * 150);

  return (
    <div
      className={`group flex flex-col justify-between rounded-3xl bg-brand-surface border border-brand-border p-7 sm:p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 reveal ${
        start ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
          Sample Metric 0{index + 1}
        </span>
        <span className="rounded-full bg-brand-surface-alt px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
          Placeholder
        </span>
      </div>
      <div>
        <p className="font-serif text-[clamp(2.5rem,4.2vw,3.65rem)] font-medium leading-none tracking-[-0.03em] text-brand-primary tabular-figures">
          {count.toLocaleString('en-IN')}
          <span className="text-brand-accent">{metric.suffix}</span>
        </p>
        <h3 className="mt-3 text-base sm:text-lg font-semibold text-brand-charcoal">
          {metric.label}
        </h3>
        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-brand-muted">
          {metric.context}
        </p>
      </div>
    </div>
  );
};

export const OurImpactSection: React.FC = () => {
  const { ref, isInView } = useInView<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      id="impact"
      ref={ref}
      className="relative bg-brand-surface-alt py-20 sm:py-28 border-y border-brand-border"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 reveal ${isInView ? 'is-visible' : ''}`}>
          <SectionHeading
            eyebrow={impactContent.eyebrow}
            badge="Sample Figures Only"
            title={impactContent.title}
            description={impactContent.description}
          />

          {/* Clear disclaimer banner */}
          <div className="flex items-start gap-3 rounded-2xl bg-white border border-brand-accent/35 p-4 sm:p-5 max-w-md shadow-sm">
            <Info className="h-5 w-5 shrink-0 text-brand-accent mt-0.5" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-accent">
                Important Disclosure
              </p>
              <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-brand-charcoal/85">
                {impactContent.disclaimer}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {impactContent.metrics.map((metric, idx) => (
            <MetricCard key={metric.id} metric={metric} start={isInView} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
