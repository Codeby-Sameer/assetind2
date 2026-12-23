import React from 'react';
import { brandConfig } from '../config/brand';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  showSubline?: boolean;
}

/**
 * Replaceable Temporary Brand Logo for ASSETIND
 * ------------------------------------------------------------------
 * Renders an official logo image when `brandConfig.logoUrl` (or
 * `logoDarkUrl` for dark backgrounds) is configured. Until then,
 * displays a refined typographic monogram + wordmark.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
  showSubline = false,
}) => {
  const isLight = variant === 'light';
  const configuredSrc = isLight ? brandConfig.logoDarkUrl ?? brandConfig.logoUrl : brandConfig.logoUrl;

  if (configuredSrc) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={configuredSrc}
          alt={brandConfig.name}
          className="h-9 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Temporary geometric emblem representing unity & collective growth */}
      <span
        aria-hidden="true"
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-300 ${
          isLight
            ? 'bg-white/15 ring-1 ring-white/25 text-white'
            : 'bg-brand-primary text-brand-surface shadow-sm'
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
          <path
            d="M16 4L27 25H21.2L16 14.5L10.8 25H5L16 4Z"
            fill="currentColor"
          />
          <circle cx="16" cy="23.5" r="2.6" fill="var(--brand-accent)" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[17px] font-bold tracking-[0.16em] ${
            isLight ? 'text-white' : 'text-brand-primary'
          }`}
        >
          {brandConfig.name}
        </span>
        {showSubline ? (
          <span
            className={`mt-1 text-[9.5px] font-medium uppercase tracking-[0.18em] ${
              isLight ? 'text-white/65' : 'text-brand-muted'
            }`}
          >
            {brandConfig.domain}
          </span>
        ) : null}
      </span>
    </span>
  );
};
