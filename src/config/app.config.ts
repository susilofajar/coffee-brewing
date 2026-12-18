export const APP_CONFIG = {
  name: 'Coffee Brewing Lab',
  shortName: 'Kopi.Lab',
  tagline: 'Interactive Coffee Brewing & Recipe Calculator',
  url: 'https://kopi.susilofajar.my.id',
  portfolioUrl: 'https://susilofajar.my.id',
  qrGeneratorUrl: 'https://qr.susilofajar.my.id',
  feedbackEmail: 'susilofajar220@gmail.com',
  githubIssuesUrl: 'https://github.com/susilofajar/coffee-brewing/issues/new',
  adsensePublisherId: 'ca-pub-6400572414633886',
  adSlots: {
    // Isi dengan ID slot unit iklan resmi dari dashboard AdSense setelah disetujui
    recipeSummary: '',
    articleBottom: '',
  },
  defaultTheme: 'dark' as const,
  themes: [
    { id: 'dark', label: 'Neon Violet' },
    { id: 'light', label: 'Rose Gold' },
    { id: 'ocean', label: 'Aurora Borealis' },
    { id: 'sunset', label: 'Amber Blaze' },
    { id: 'forest', label: 'Emerald Dusk' },
  ],
  doseLimits: {
    min: 1,
    max: 1000,
    step: 0.5,
  },
  ratioLimits: {
    min: 1,
    max: 30,
  },
  maxWaterMl: 10000,
} as const;

export type ThemeId = (typeof APP_CONFIG.themes)[number]['id'];
