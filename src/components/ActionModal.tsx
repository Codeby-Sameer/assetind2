import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import type { EventItem } from '../data/siteContent';

export type ActionModalMode = 'member' | 'volunteer' | 'contact' | 'event';

interface ActionModalProps {
  isOpen: boolean;
  mode: ActionModalMode;
  event?: EventItem | null;
  onClose: () => void;
}

const modalCopy: Record<
  ActionModalMode,
  { eyebrow: string; title: string; subtitle: string; cta: string }
> = {
  member: {
    eyebrow: 'Membership Interest',
    title: 'Become a Member of ASSETIND',
    subtitle:
      'Share your details below to express interest in individual, institutional, or chapter membership. (Editable preview form)',
    cta: 'Submit Membership Interest',
  },
  volunteer: {
    eyebrow: 'Volunteer Network',
    title: 'Volunteer With Our Communities',
    subtitle:
      'Tell us about your interests, skills, and preferred city or region to contribute to upcoming programs.',
    cta: 'Join as Volunteer',
  },
  contact: {
    eyebrow: 'Contact Secretariat',
    title: 'Send an Inquiry to ASSETIND',
    subtitle:
      'Reach out regarding partnerships, media inquiries, chapters, or general organizational questions.',
    cta: 'Send Message',
  },
  event: {
    eyebrow: 'Event Registration',
    title: 'Register Your Interest',
    subtitle:
      'Reserve a preview seat or receive updates when official scheduling and venue details are published.',
    cta: 'Confirm Registration Interest',
  },
};

export const ActionModal: React.FC<ActionModalProps> = ({
  isOpen,
  mode,
  event,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copy = modalCopy[mode];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide your full name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="action-modal-title"
    >
      <div
        className="absolute inset-0 bg-brand-primary-dark/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-brand-surface border border-brand-border shadow-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-surface-alt text-brand-charcoal transition hover:bg-brand-primary hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              <span className="h-[1.5px] w-6 rounded-full bg-brand-accent" />
              {copy.eyebrow}
            </span>
            <h2
              id="action-modal-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-brand-primary pr-8"
            >
              {mode === 'event' && event ? event.title : copy.title}
            </h2>
            {mode === 'event' && event ? (
              <p className="mt-2 text-xs font-semibold text-brand-accent">
                {event.day} {event.month} {event.year} · {event.location}
              </p>
            ) : null}
            <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
              {copy.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                    Full Name <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-charcoal focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                    Email Address <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.org"
                    className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-charcoal focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                    Organization / Affiliation
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-charcoal focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                    City / Region
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Pune, Delhi"
                    className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-charcoal focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                  Message or Area of Interest
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how you would like to participate or collaborate..."
                  className="w-full rounded-xl border border-brand-border bg-white px-4 py-2.5 text-sm text-brand-charcoal focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/15 resize-none"
                />
              </div>

              {error ? (
                <p className="text-xs font-medium text-brand-accent" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="flex items-start gap-2 rounded-xl bg-brand-surface-alt p-3 text-[11px] text-brand-muted">
                <Info className="h-3.5 w-3.5 shrink-0 text-brand-accent mt-0.5" />
                <span>
                  Client review mode: this form demonstrates interactive validation and confirmation without storing personal data.
                </span>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-accent-hover shadow-sm"
              >
                {copy.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary-soft text-brand-primary mb-5">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-serif text-3xl font-medium text-brand-primary">
              Thank you, {name}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-muted">
              Your {mode === 'event' ? 'event registration interest' : mode === 'volunteer' ? 'volunteer interest' : mode === 'member' ? 'membership interest' : 'inquiry'} has been recorded in preview mode. Connect this form to your official email or CRM endpoint before launch.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 inline-flex items-center justify-center rounded-full bg-brand-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-mid"
            >
              Return to Homepage
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
