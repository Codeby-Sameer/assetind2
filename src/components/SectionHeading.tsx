import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  badge?: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  badge,
  className = '',
}) => {
  const isLight = tone === 'light';
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass} ${className}`}>
      <div className={`flex flex-wrap items-center gap-3 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
        <span
          className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? 'text-brand-accent-soft' : 'text-brand-accent'
          }`}
        >
          <span
            className={`h-[1.5px] w-7 rounded-full ${
              isLight ? 'bg-brand-accent' : 'bg-brand-accent'
            }`}
          />
          {eyebrow}
        </span>
        {badge ? (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
              isLight
                ? 'bg-white/10 text-white/80 ring-1 ring-white/20'
                : 'bg-brand-surface-alt text-brand-muted ring-1 ring-brand-border'
            }`}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.9rem] font-medium leading-[1.12] tracking-[-0.02em] text-balance ${
          isLight ? 'text-white' : 'text-brand-primary'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-[1.7] max-w-2xl ${
            isLight ? 'text-white/75' : 'text-brand-muted'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
};
