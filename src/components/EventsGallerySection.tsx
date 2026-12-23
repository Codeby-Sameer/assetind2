import React, { useState } from 'react';
import { Calendar, MapPin, Expand, ArrowRight, Clock } from 'lucide-react';
import {
  eventsContent,
  newsContent,
  type EventItem,
  type GalleryItem,
  type NewsItem,
} from '../data/siteContent';
import { SectionHeading } from './SectionHeading';
import { EditorialImage } from './EditorialImage';
import { useInView } from '../hooks/useInView';

interface EventsGallerySectionProps {
  onRegisterEvent: (event: EventItem) => void;
  onOpenLightbox: (index: number) => void;
  onSelectArticle: (article: NewsItem) => void;
}

export const EventsGallerySection: React.FC<EventsGallerySectionProps> = ({
  onRegisterEvent,
  onOpenLightbox,
  onSelectArticle,
}) => {
  const [eventTab, setEventTab] = useState<'upcoming' | 'past'>('upcoming');
  const { ref, isInView } = useInView<HTMLElement>();
  const { ref: galRef, isInView: galInView } = useInView<HTMLDivElement>();
  const { ref: newsRef, isInView: newsInView } = useInView<HTMLDivElement>();

  const displayedEvents =
    eventTab === 'upcoming' ? eventsContent.upcoming : eventsContent.past;

  return (
    <div className="bg-brand-surface-alt border-y border-brand-border">
      {/* Events & Activities Section */}
      <section
        id="events"
        ref={ref}
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-20 sm:pt-28 pb-16 sm:pb-20"
      >
        <div
          id="activities"
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 scroll-mt-24 reveal ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <SectionHeading
            eyebrow={eventsContent.eyebrow}
            badge={eventsContent.badge}
            title={eventsContent.title}
            description={eventsContent.description}
          />

          {/* Tabs: Upcoming vs Past Activities */}
          <div
            role="tablist"
            aria-label="Event timeline filter"
            className="inline-flex shrink-0 rounded-full bg-white p-1.5 border border-brand-border shadow-sm self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={eventTab === 'upcoming'}
              onClick={() => setEventTab('upcoming')}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition ${
                eventTab === 'upcoming'
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-brand-muted hover:text-brand-primary'
              }`}
            >
              Upcoming Events ({eventsContent.upcoming.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={eventTab === 'past'}
              onClick={() => setEventTab('past')}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition ${
                eventTab === 'past'
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-brand-muted hover:text-brand-primary'
              }`}
            >
              Past Activities ({eventsContent.past.length})
            </button>
          </div>
        </div>

        <div className="space-y-5">
          {displayedEvents.map((evt, idx) => (
            <article
              key={evt.id}
              className={`group grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card transition-all duration-300 hover:border-brand-primary/30 hover:shadow-editorial reveal ${
                isInView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              {/* Image thumbnail */}
              <div className="md:col-span-3 relative min-h-[180px] md:min-h-0 overflow-hidden">
                <EditorialImage
                  src={evt.image}
                  alt={evt.title}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 rounded-2xl bg-brand-surface/95 px-3.5 py-2 text-center shadow-sm backdrop-blur-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-accent leading-none">
                    {evt.month}
                  </span>
                  <span className="block font-serif text-2xl font-medium text-brand-primary leading-tight tabular-figures">
                    {evt.day}
                  </span>
                  <span className="block text-[9px] font-medium text-brand-muted leading-none">
                    {evt.year}
                  </span>
                </div>
              </div>

              {/* Event content */}
              <div className="md:col-span-6 flex flex-col justify-center p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="rounded-full bg-brand-primary-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
                    {evt.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted">
                    <Calendar className="h-3.5 w-3.5 text-brand-accent" />
                    {evt.format}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-brand-primary leading-snug">
                  {evt.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[14.5px] leading-[1.7] text-brand-muted">
                  {evt.description}
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand-charcoal/80">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent shrink-0" />
                  {evt.location}
                </p>
              </div>

              {/* Registration / Archive Action */}
              <div className="md:col-span-3 flex flex-col justify-center items-start md:items-end gap-2.5 px-6 pb-6 md:p-8 md:border-l border-brand-border/70">
                {evt.status === 'upcoming' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(evt)}
                      className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-accent-hover shadow-sm"
                    >
                      Register Interest
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="text-[11px] text-brand-muted">
                      Sample event · Open for preview
                    </span>
                  </>
                ) : (
                  <>
                    <span className="rounded-full bg-brand-surface-alt px-4 py-2 text-xs font-semibold text-brand-muted ring-1 ring-brand-border">
                      Program Completed
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(idx)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-accent transition"
                    >
                      View Related Photos
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Photo Gallery Section */}
      <div
        id="gallery"
        ref={galRef}
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 border-t border-brand-border/80 scroll-mt-20"
      >
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal ${
            galInView ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent mb-2">
              <span className="h-[1.5px] w-7 rounded-full bg-brand-accent" />
              Photo Gallery · Temporary Visuals
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-medium text-brand-primary">
              Moments of dialogue, learning, and fellowship
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-brand-muted max-w-xs">
            Click any photograph to inspect it full-screen inside the interactive lightbox.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {eventsContent.gallery.map((photo: GalleryItem, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenLightbox(idx)}
              className={`group relative overflow-hidden rounded-3xl bg-brand-primary-dark text-left shadow-card focus-visible:ring-2 focus-visible:ring-brand-accent reveal ${
                photo.span === 'wide' ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
              } ${galInView ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${(idx % 4) * 60}ms` }}
            >
              <EditorialImage
                src={photo.image}
                alt={photo.imageAlt}
                className="h-full w-full"
                imgClassName="group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/80 via-brand-primary-dark/15 to-transparent opacity-85 transition group-hover:opacity-95" />
              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25 transition group-hover:bg-brand-accent group-hover:ring-brand-accent">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-accent-soft">
                  {photo.category}
                </span>
                <p className="mt-1 font-serif text-lg font-medium text-white leading-snug">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* News & Updates Section */}
      <div
        id="news"
        ref={newsRef}
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 pb-20 sm:pb-28 border-t border-brand-border/80 scroll-mt-20"
      >
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal ${
            newsInView ? 'is-visible' : ''
          }`}
        >
          <SectionHeading
            eyebrow={newsContent.eyebrow}
            badge={newsContent.badge}
            title={newsContent.title}
            description={newsContent.description}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {newsContent.articles.map((article, idx) => (
            <article
              key={article.id}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial reveal ${
                newsInView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <EditorialImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-brand-surface/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-primary backdrop-blur-sm">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center gap-3 text-[11px] font-medium text-brand-muted mb-3">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium leading-snug text-brand-primary group-hover:text-brand-accent transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-brand-muted">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary transition hover:text-brand-accent"
                >
                  Read Dispatch
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
