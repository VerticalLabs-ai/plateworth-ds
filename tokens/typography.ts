// Raw mirrored typography tokens extracted from current repository usage.
// Sources: src/styles/theme.css, src/styles/fonts.css, public/legal.css, index.html

export const typographyRootVariables = {
  theme: {
    '--font-size': '16px',
    '--font-weight-medium': '500',
    '--font-weight-normal': '400',
  },
} as const;

export const fontFamilyTokens = {
  loadedFromIndexHtml: [
    '"Epilogue", "Plus Jakarta Sans", system-ui, sans-serif',
    '"Plus Jakarta Sans", system-ui, sans-serif',
    '"Caveat", cursive',
    '"Instrument Serif", serif',
    '"Material Symbols Outlined"',
  ],
  localFaceDeclarations: [
    '"UK Number Plate"',
    '"UKNumberPlate"',
    '"UK Number Plate", sans-serif',
  ],
  runtimeFamilies: [
    '"Epilogue", "Plus Jakarta Sans", system-ui, sans-serif',
    '"Plus Jakarta Sans", system-ui, sans-serif',
    '"UK Number Plate", sans-serif',
    '"Instrument Serif", serif',
    '"Caveat", cursive',
    '"Material Symbols Outlined"',
  ],
} as const;

export const fontSizeTokens = [
  '9px',
  '10px',
  '11px',
  '12px',
  '14px',
  '16px',
  '17px',
  '19px',
  '20px',
  '23px',
  '24px',
  '0.68rem',
  '0.75rem',
  '0.78rem',
  '0.82rem',
  '0.85rem',
  '0.875rem',
  '0.92rem',
  '0.95rem',
  '0.98rem',
  '1rem',
  '1.1rem',
  '1.15rem',
  '1.2rem',
  '1.55rem',
  '1.8rem',
  '2rem',
  'clamp(0.94rem, 0.9rem + 0.2vw, 1.05rem)',
  'clamp(0.95rem, 1.5vw + 0.25rem, 1.25rem)',
  'clamp(1.45rem, 2vw + 0.6rem, 1.95rem)',
  'clamp(1.5rem, 7vw, 2.05rem)',
  'clamp(1.55rem, 1.35rem + 0.95vw, 2.35rem)',
  'clamp(2rem, 4vw, 2.5rem)',
  'clamp(2rem, 5vw, 3.5rem)',
  'clamp(2rem, 6vw, 2.75rem)',
  'clamp(2.1rem, 4.3vw, 3.2rem)',
  'clamp(2.1rem, 9vw, 2.9rem)',
  'clamp(2.2rem, 5.5vw + 0.5rem, 4.5rem)',
  'clamp(2.25rem, 10vw, 3.2rem) !important',
  'clamp(2.4rem, 5vw, 3.8rem)',
  'clamp(4rem, 16vw, 9rem)',
  'var(--font-size)',
  'var(--text-base)',
  'var(--text-lg)',
  'var(--text-xl)',
  'var(--text-2xl)',
] as const;

export const fontWeightTokens = [
  'normal',
  '400',
  '500',
  '600',
  '700',
  '800',
  'var(--font-weight-normal)',
  'var(--font-weight-medium)',
] as const;

export const lineHeightTokens = [
  '0.9',
  '1',
  '1.02',
  '1.02 !important',
  '1.04',
  '1.05',
  '1.08',
  '1.1',
  '1.2',
  '1.22',
  '1.3',
  '1.35',
  '1.45',
  '1.5',
  '1.52',
  '1.55',
  '1.6',
  '1.7',
] as const;

export const letterSpacingTokens = [
  '-0.02em',
  '-0.04em',
  '-0.045em',
  '-0.05em',
  '0.01em',
  '0.02em',
  '0.04em',
  '0.06em',
  '0.08em',
  '0.1em',
  '0.12em',
  '0.13em',
  '0.14em',
  '0.16em',
  '0.18em',
  '0.2em',
  '2px',
  'normal',
] as const;

export const typographyUsageGroups = {
  display: {
    family: '"Epilogue", "Plus Jakarta Sans", system-ui, sans-serif',
    letterSpacing: '-0.045em',
  },
  kicker: {
    letterSpacing: '0.18em',
    fontWeight: '600',
  },
  ukPlate: {
    family: '"UK Number Plate", sans-serif',
    sizes: ['clamp(1.45rem, 2vw + 0.6rem, 1.95rem)', '23px', '20px'],
    letterSpacing: ['0.13em', '0.08em', '2px'],
  },
  legalPage: {
    family: '"Plus Jakarta Sans", system-ui, sans-serif',
    headingSize: 'clamp(2rem, 5vw, 3.5rem)',
    eyebrowSize: '0.75rem',
    wordmarkSize: '2rem',
  },
} as const;
