import React from 'react';
import { ArrowRight, Users, HeartHandshake, Mail } from 'lucide-react';
import { joinContent } from '../data/siteContent';
import { useInView } from '../hooks/useInView';

interface JoinCommunitySectionProps {
  onOpenModal: (mode: 'member' | 'volunteer' | 'contact') => void;
}

export const JoinCommunitySection: React.FC<JoinCommunitySectionProps> = ({
  onOpenModal,
}) => {
  const { ref, isInView } = useInView<HTMLElement>();

  return (
    <section
      id="join"
      ref={ref}
      className="bg-brand-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div
          className={`relative overflow-hidden rounded-[2.25rem] bg-brand-primary px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24 text-center text-white shadow-elevated grain-subtle reveal ${
            isInView ? 'is-visible' : ''
          }`}
        >
          {/* Decorative accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-brand-accent/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent-soft ring-1 ring-white/20 mb-6">
              {joinContent.eyebrow}
            </span>

            <h2 className="font-serif text-[clamp(2.35rem,5vw,4.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
              {joinContent.title}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-[1.7] text-white/80">
              {joinContent.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenModal('member')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/15 transition hover:bg-brand-accent-hover hover:-translate-y-0.5"
              >
                <Users className="h-4 w-4" />
                Become a Member
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('volunteer')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-primary transition hover:bg-brand-surface-alt hover:-translate-y-0.5"
              >
                <HeartHandshake className="h-4 w-4 text-brand-accent" />
                Volunteer With Us
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition hover:bg-white/20"
              >
                <Mail className="h-4 w-4" />
                Contact Secretariat
              </button>
            </div>

            <p className="mt-8 text-[11px] text-white/55">
              {joinContent.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
