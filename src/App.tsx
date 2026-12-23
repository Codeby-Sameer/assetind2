import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OurStorySection } from './components/OurStorySection';
import { OurMissionSection } from './components/OurMissionSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { OurImpactSection } from './components/OurImpactSection';
import { InitiativesSection } from './components/InitiativesSection';
import { EventsGallerySection } from './components/EventsGallerySection';
import { LeadershipSection } from './components/LeadershipSection';
import { JoinCommunitySection } from './components/JoinCommunitySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { ActionModal, type ActionModalMode } from './components/ActionModal';
import { DetailModal, type DetailModalPayload } from './components/DetailModal';
import { LightboxModal } from './components/LightboxModal';
import {
  eventsContent,
  type EventItem,
  type FocusCategory,
  type InitiativeItem,
  type NewsItem,
} from './data/siteContent';

export function App() {
  const [actionModal, setActionModal] = useState<{
    open: boolean;
    mode: ActionModalMode;
    event: EventItem | null;
  }>({ open: false, mode: 'member', event: null });

  const [detailPayload, setDetailPayload] = useState<DetailModalPayload | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openActionModal = (mode: ActionModalMode, event: EventItem | null = null) => {
    setDetailPayload(null);
    setActionModal({ open: true, mode, event });
  };

  const handleSelectCategory = (cat: FocusCategory) => {
    setDetailPayload({
      eyebrow: `Focus Area ${cat.number}`,
      badge: 'Editable Example Category',
      title: cat.title,
      image: cat.image,
      imageAlt: cat.imageAlt,
      body: [cat.fullDescription],
      bullets: cat.sampleFocusPoints,
      ctaLabel: 'Inquire About This Area',
      onCtaClick: () => openActionModal('contact'),
    });
  };

  const handleSelectInitiative = (item: InitiativeItem) => {
    setDetailPayload({
      eyebrow: item.category,
      badge: item.status,
      title: item.title,
      image: item.image,
      imageAlt: item.imageAlt,
      body: [item.summary, item.fullStory],
      bullets: item.highlights,
      ctaLabel: 'Get Involved',
      onCtaClick: () => openActionModal('member'),
    });
  };

  const handleSelectArticle = (article: NewsItem) => {
    setDetailPayload({
      eyebrow: `${article.category} · ${article.date}`,
      badge: article.readTime,
      title: article.title,
      image: article.image,
      imageAlt: article.imageAlt,
      body: article.content,
    });
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-charcoal flex flex-col">
      <Navbar onOpenMemberModal={() => openActionModal('member')} />

      <main className="flex-1">
        <HeroSection onGetInvolved={() => openActionModal('member')} />
        <OurStorySection />
        <OurMissionSection />
        <WhatWeDoSection onSelectCategory={handleSelectCategory} />
        <OurImpactSection />
        <InitiativesSection onSelectInitiative={handleSelectInitiative} />
        <EventsGallerySection
          onRegisterEvent={(evt) => openActionModal('event', evt)}
          onOpenLightbox={(idx) => setLightboxIndex(idx)}
          onSelectArticle={handleSelectArticle}
        />
        <LeadershipSection />
        <JoinCommunitySection onOpenModal={(mode) => openActionModal(mode)} />
        <TestimonialsSection />
      </main>

      <Footer onOpenMemberModal={() => openActionModal('member')} />

      <ActionModal
        isOpen={actionModal.open}
        mode={actionModal.mode}
        event={actionModal.event}
        onClose={() => setActionModal((prev) => ({ ...prev, open: false }))}
      />

      <DetailModal
        payload={detailPayload}
        onClose={() => setDetailPayload(null)}
      />

      <LightboxModal
        items={eventsContent.gallery}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}

export default App;
