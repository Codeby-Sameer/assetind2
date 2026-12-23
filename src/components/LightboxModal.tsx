import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/siteContent';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-brand-primary-dark/95 p-4 sm:p-8 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery lightbox"
    >
      <div className="flex w-full max-w-6xl items-center justify-between mb-4 text-white/80">
        <span className="text-xs font-semibold uppercase tracking-[0.2em]">
          {activeIndex + 1} / {items.length} · {current.category}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-accent"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex w-full max-w-6xl items-center justify-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          aria-label="Previous image"
          className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <figure className="animate-modal-in flex-1 max-w-4xl">
          <div className="overflow-hidden rounded-2xl bg-black/30 shadow-2xl ring-1 ring-white/15">
            <img
              src={current.image}
              alt={current.imageAlt}
              className="max-h-[68vh] w-full object-contain mx-auto"
            />
          </div>
          <figcaption className="mt-4 text-center">
            <p className="font-serif text-xl text-white">{current.title}</p>
            <p className="mt-1 text-xs text-white/60">{current.caption}</p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          aria-label="Next image"
          className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
