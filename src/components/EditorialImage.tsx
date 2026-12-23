import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Optimized image wrapper with graceful editorial fallback and smooth focal positioning.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
  objectPosition = 'center center',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-brand-primary-soft ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-primary via-brand-primary-mid to-brand-charcoal p-6 text-center text-white/85">
          <div className="max-w-[240px]">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-accent-soft mb-2">
              ASSETIND Preview
            </span>
            <p className="font-serif text-lg leading-snug">{fallbackLabel ?? alt}</p>
          </div>
        </div>
      )}
    </div>
  );
};
