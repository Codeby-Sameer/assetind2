import React, { useState } from 'react';
import { Camera, Quote, MapPin } from 'lucide-react';
import {
  leadershipContent,
  type LeaderProfile,
  type LeadershipRoleGroup,
} from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { useInView } from '../hooks/useInView';

const toneClasses: Record<
  LeaderProfile['accentTone'],
  { bg: string; ring: string; badge: string }
> = {
  forest: {
    bg: 'from-brand-primary via-[#1E4A38] to-brand-primary-dark',
    ring: 'ring-white/20',
    badge: 'text-brand-accent-soft',
  },
  terracotta: {
    bg: 'from-[#8E4B28] via-[#B45E2F] to-[#5B2E17]',
    ring: 'ring-white/20',
    badge: 'text-[#FCE6D8]',
  },
  charcoal: {
    bg: 'from-[#282D2A] via-[#343B37] to-[#171A18]',
    ring: 'ring-white/20',
    badge: 'text-brand-accent-soft',
  },
  sage: {
    bg: 'from-[#365647] via-[#466D5A] to-[#23392F]',
    ring: 'ring-white/20',
    badge: 'text-[#E3EDE6]',
  },
};

const PortraitFrame: React.FC<{ leader: LeaderProfile; tall?: boolean }> = ({
  leader,
  tall = false,
}) => {
  const tone = toneClasses[leader.accentTone];

  if (leader.imageUrl) {
    return (
      <div className={`relative overflow-hidden ${tall ? 'aspect-[4/5]' : 'aspect-[4/4.6]'}`}>
        <img
          src={leader.imageUrl}
          alt={leader.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${tone.bg} flex flex-col items-center justify-center p-6 text-center ${
        tall ? 'aspect-[4/5]' : 'aspect-[4/4.4]'
      }`}
    >
      {/* Subtle architectural concentric linework */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full border border-white/10"
      />

      <div
        className={`relative z-10 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm ring-1 ${tone.ring}`}
      >
        <span className="font-serif text-3xl sm:text-4xl font-medium tracking-wide text-white">
          {leader.initials}
        </span>
      </div>

      <span
        className={`relative z-10 mt-5 inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${tone.badge} backdrop-blur-sm`}
      >
        <Camera className="h-3 w-3" />
        Portrait Placeholder
      </span>
      <p className="relative z-10 mt-2 text-[11px] text-white/55 max-w-[190px]">
        Replace with verified studio portrait
      </p>
    </div>
  );
};

const filterGroups: LeadershipRoleGroup[] = [
  'All',
  'Board of Directors',
  'Management Team',
  'Advisory Council',
];

export const LeadershipSection: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<LeadershipRoleGroup>('All');
  const { ref, isInView } = useInView<HTMLElement>();

  const featuredLeader = leadershipContent.leaders.find((l) => l.featured);
  const directoryLeaders = leadershipContent.leaders
    .filter((l) => !l.featured)
    .filter((l) => activeGroup === 'All' || l.group === activeGroup);

  return (
    <section
      id="leadership"
      ref={ref}
      className="bg-brand-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 reveal ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <SectionHeading
            eyebrow={leadershipContent.eyebrow}
            badge={leadershipContent.badge}
            title={leadershipContent.title}
            description={leadershipContent.description}
          />

          {/* Role group filter */}
          <div className="flex flex-wrap gap-2 self-start lg:self-end">
            {filterGroups.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeGroup === group
                    ? 'bg-brand-primary text-white shadow-sm'
                    : 'bg-brand-surface-alt text-brand-muted hover:text-brand-primary border border-brand-border'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Chairman / President Spotlight */}
        {featuredLeader && (activeGroup === 'All' || activeGroup === featuredLeader.group) && (
          <article
            className={`group mb-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2rem] border border-brand-border bg-white shadow-editorial reveal ${
              isInView ? 'is-visible' : ''
            }`}
          >
            <div className="lg:col-span-4">
              <PortraitFrame leader={featuredLeader} tall />
            </div>
            <div className="lg:col-span-8 flex flex-col justify-between p-7 sm:p-10 lg:p-14">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-brand-accent-soft px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                    Featured Leadership
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted">
                    <MapPin className="h-3.5 w-3.5" />
                    {featuredLeader.location}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-brand-primary">
                  {featuredLeader.name}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-brand-accent">
                  {featuredLeader.designation}
                </p>

                {featuredLeader.quote && (
                  <blockquote className="mt-7 border-l-2 border-brand-accent pl-5 font-serif text-xl sm:text-2xl font-normal italic leading-relaxed text-brand-charcoal/90">
                    <Quote className="inline h-5 w-5 mr-2 text-brand-accent/60 -mt-1" />
                    {featuredLeader.quote}
                  </blockquote>
                )}

                <p className="mt-6 text-[15px] leading-[1.75] text-brand-muted max-w-2xl">
                  {featuredLeader.bio}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-brand-border/80 flex flex-wrap items-center justify-between gap-3 text-xs text-brand-muted">
                <span>Profile slot ready for verified executive biography &amp; headshot</span>
                <span className="font-semibold uppercase tracking-[0.14em] text-brand-primary">
                  {featuredLeader.group}
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Board Members, Management & Advisory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {directoryLeaders.map((leader, idx) => (
            <article
              key={leader.id}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial reveal ${
                isInView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${(idx % 4) * 70}ms` }}
            >
              <PortraitFrame leader={leader} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  {leader.group}
                </span>
                <h4 className="mt-1.5 font-serif text-xl font-medium text-brand-primary leading-snug">
                  {leader.name}
                </h4>
                <p className="mt-1 text-xs font-semibold text-brand-charcoal/80">
                  {leader.designation}
                </p>
                <p className="mt-3 flex-1 text-xs sm:text-[13px] leading-relaxed text-brand-muted">
                  {leader.bio}
                </p>
                <p className="mt-4 pt-3 border-t border-brand-border/70 inline-flex items-center gap-1 text-[11px] font-medium text-brand-muted">
                  <MapPin className="h-3 w-3 text-brand-accent" />
                  {leader.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
