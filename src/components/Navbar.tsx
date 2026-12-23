import React, { useEffect, useState } from 'react';
import { Menu, X, Info, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { brandConfig } from '../config/brand';
import { navItems } from '../data/siteContent';
import { useActiveSection } from '../hooks/useInView';

interface NavbarProps {
  onOpenMemberModal: () => void;
}

const sectionIds = navItems.map((n) => n.id);

export const Navbar: React.FC<NavbarProps> = ({ onOpenMemberModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(brandConfig.isProvisional);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
        {/* Subtle, dismissible client-review preview notice */}
        {showBanner && !scrolled && (
          <div className="bg-brand-primary-dark/95 text-white/90 border-b border-white/10 backdrop-blur-sm">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-10 text-[11px] sm:text-xs">
              <p className="flex items-center gap-2 truncate">
                <Info className="h-3.5 w-3.5 shrink-0 text-brand-accent" />
                <span className="truncate">{brandConfig.provisionalNote}</span>
              </p>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                aria-label="Dismiss preview notice"
                className="shrink-0 rounded p-0.5 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Main Navigation Bar */}
        <nav
          aria-label="Primary Navigation"
          className={`transition-all duration-300 ${
            solid
              ? 'bg-brand-surface/95 backdrop-blur-md border-b border-brand-border shadow-sm'
              : 'bg-gradient-to-b from-brand-primary-dark/70 via-brand-primary-dark/30 to-transparent border-b border-white/10'
          }`}
        >
          <div className="mx-auto flex h-[72px] lg:h-[78px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
            <a
              href="#home"
              className="shrink-0 focus-visible:rounded-lg"
              aria-label={`${brandConfig.name} Home`}
            >
              <BrandLogo variant={solid ? 'dark' : 'light'} showSubline={false} />
            </a>

            {/* Desktop links */}
            <div className="hidden xl:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                      solid
                        ? isActive
                          ? 'text-brand-primary bg-brand-primary-soft/80'
                          : 'text-brand-charcoal/80 hover:text-brand-primary hover:bg-brand-surface-alt/70'
                        : isActive
                        ? 'text-white bg-white/15'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Compact desktop links for lg screens (1024-1279px) */}
            <div className="hidden lg:flex xl:hidden items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`whitespace-nowrap rounded-full px-2 py-1 text-[12px] font-medium transition-colors duration-200 ${
                      solid
                        ? isActive
                          ? 'text-brand-primary bg-brand-primary-soft/80'
                          : 'text-brand-charcoal/80 hover:text-brand-primary'
                        : isActive
                        ? 'text-white bg-white/15'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenMemberModal}
                className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-accent px-4 lg:px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-accent-hover hover:shadow-md active:scale-[0.98]"
              >
                Become a Member
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full transition ${
                  solid
                    ? 'text-brand-primary bg-brand-surface-alt hover:bg-brand-border/60'
                    : 'text-white bg-white/15 hover:bg-white/25'
                }`}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-brand-primary-dark/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-brand-surface shadow-2xl transition-transform duration-300 ease-out pt-24 pb-8 px-6 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-muted mb-3">
            Navigate
          </p>
          <div className="flex flex-1 flex-col overflow-y-auto divide-y divide-brand-border/70">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between py-3.5 text-base font-medium transition ${
                  activeId === item.id
                    ? 'text-brand-accent'
                    : 'text-brand-primary hover:text-brand-accent'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-50" />
              </a>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-brand-border space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMemberModal();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-accent-hover"
            >
              Become a Member
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="text-center text-[11px] text-brand-muted">
              {brandConfig.domain} · Provisional preview draft
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
