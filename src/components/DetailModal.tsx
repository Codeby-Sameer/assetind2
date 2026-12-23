import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

export interface DetailModalPayload {
  eyebrow: string;
  badge?: string;
  title: string;
  image: string;
  imageAlt: string;
  body: string[];
  bullets?: string[];
  ctaLabel?: string;
  onCtaClick?: () => void;
}

interface DetailModalProps {
  payload: DetailModalPayload | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ payload, onClose }) => {
  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="absolute inset-0 bg-brand-primary-dark/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-brand-surface border border-brand-border shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-brand-surface/90 text-brand-primary backdrop-blur-md shadow-sm transition hover:bg-brand-accent hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden rounded-t-3xl">
          <EditorialImage
            src={payload.image}
            alt={payload.imageAlt}
            className="h-full w-full"
          />
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              {payload.eyebrow}
            </span>
            {payload.badge ? (
              <span className="rounded-full bg-brand-surface-alt px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-muted ring-1 ring-brand-border">
                {payload.badge}
              </span>
            ) : null}
          </div>

          <h2
            id="detail-modal-title"
            className="font-serif text-2xl sm:text-3xl font-medium text-brand-primary leading-tight"
          >
            {payload.title}
          </h2>

          <div className="mt-5 space-y-3.5 text-[15px] leading-[1.75] text-brand-charcoal/85">
            {payload.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {payload.bullets && payload.bullets.length > 0 ? (
            <div className="mt-6 rounded-2xl bg-brand-surface-alt border border-brand-border p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-accent mb-3">
                Example Focus Highlights
              </p>
              <ul className="space-y-2">
                {payload.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-brand-charcoal/85"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {payload.ctaLabel && payload.onCtaClick ? (
              <button
                type="button"
                onClick={payload.onCtaClick}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-mid"
              >
                {payload.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface-alt"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
