import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { brandConfig } from '../config/brand';
import { contactContent, navItems } from '../data/siteContent';

interface FooterProps {
  onOpenMemberModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenMemberModal }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="bg-brand-charcoal text-white pt-20 pb-10 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/10">
          {/* Brand & About */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" showSubline />
            <p className="text-sm leading-[1.75] text-white/65 max-w-sm">
              {contactContent.about}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {contactContent.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  aria-label={`${soc.name} (placeholder link)`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-white/75 ring-1 ring-white/10 transition hover:bg-brand-accent hover:text-white hover:ring-brand-accent"
                >
                  <Globe className="h-3 w-3 opacity-75" />
                  {soc.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent-soft mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition hover:text-white hover:pl-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent-soft mb-5">
              Contact Secretariat
            </h3>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-brand-accent mt-0.5" />
                <span>{contactContent.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-accent mt-0.5" />
                <span>{contactContent.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-accent mt-0.5" />
                <span>{contactContent.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 text-brand-accent mt-0.5" />
                <span>{contactContent.hours}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={onOpenMemberModal}
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent-soft transition hover:text-white"
            >
              Membership Inquiry
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent-soft mb-5">
              Newsletter
            </h3>
            <p className="text-sm leading-relaxed text-white/65 mb-4">
              Receive updates on community programs, upcoming convenings, and annual dispatches.
            </p>
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="yourname@organization.org"
                  className="w-full rounded-xl bg-white/[0.08] px-4 py-3 text-sm text-white placeholder:text-white/40 ring-1 ring-white/15 transition focus:bg-white/[0.12] focus:outline-none focus:ring-brand-accent"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-accent-hover"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
              {status === 'error' && (
                <p className="text-xs text-[#F5B08B]" role="alert">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'success' && (
                <p
                  className="flex items-center gap-1.5 text-xs text-[#A3D6B3]"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Subscribed (preview confirmation — no backend connected).
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {brandConfig.name} ({brandConfig.domain}). All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Provisional branding &amp; editable placeholder draft · Ready for client review
          </p>
        </div>
      </div>
    </footer>
  );
};
