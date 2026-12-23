/**
 * Replaceable Branding Configuration
 * ------------------------------------------------------------------
 * Official logo and brand colors are pending client confirmation.
 * Update the values in this file (and matching CSS variables in
 * `src/index.css`) to apply finalized ASSETIND brand identity.
 */

export interface BrandConfig {
  name: string;
  tagline: string;
  domain: string;
  /** Set to an imported image or public path (e.g. '/images/official-logo.svg') to replace the temporary text mark. */
  logoUrl: string | null;
  logoDarkUrl: string | null;
  isProvisional: boolean;
  provisionalNote: string;
  colors: {
    primary: string;
    primaryMid: string;
    primaryDark: string;
    surface: string;
    surfaceAlt: string;
    charcoal: string;
    accent: string;
  };
}

export const brandConfig: BrandConfig = {
  name: 'ASSETIND',
  tagline: 'National Community Development & Social Impact Network',
  domain: 'assetind.org',
  logoUrl: null,
  logoDarkUrl: null,
  isProvisional: true,
  provisionalNote:
    'Client Review Draft · Provisional branding, temporary imagery, and editable placeholder content pending official ASSETIND objectives.',
  colors: {
    primary: '#163A2C',
    primaryMid: '#23523F',
    primaryDark: '#0E261D',
    surface: '#FBF9F5',
    surfaceAlt: '#F2EDE3',
    charcoal: '#1B1E1C',
    accent: '#C96A32',
  },
};
