import * as env from 'astro:env/server';

/** Empty strings and whitespace count as "not provided". */
const clean = (value?: string) => {
  const v = value?.trim();
  return v ? v : undefined;
};

/** "a; b; c" -> ["a", "b", "c"] (empty -> []) */
const list = (value?: string) =>
  (clean(value) ?? '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

const url = (value?: string) => {
  const v = clean(value);
  if (!v) return undefined;
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
};

const name = clean(env.COMPANY_NAME) ?? 'Creative Assembly AI';

export const site = {
  name,
  /** "Creative Assembly AI" -> { base: "Creative Assembly", suffix: "AI" } for the wordmark */
  wordmark: (() => {
    const m = name.match(/^(.*\S)\s+(AI)$/i);
    return m ? { base: m[1], suffix: m[2] } : { base: name, suffix: undefined };
  })(),
  legalName: clean(env.COMPANY_LEGAL_NAME),
  tagline:
    clean(env.COMPANY_TAGLINE) ??
    'Generative AI, agentic automation and data platforms, assembled on top of the systems your business already runs.',
  foundedYear: clean(env.FOUNDED_YEAR),
  registration: clean(env.REGISTRATION_INFO),
  certifications: list(env.CERTIFICATIONS),

  email: clean(env.CONTACT_EMAIL) ?? 'admin@creativeassemblyai.com',
  phone: clean(env.PHONE),
  address: list(env.ADDRESS),
  offices: list(env.OFFICES),
  bookingUrl: url(env.BOOKING_URL),
  responseTime: clean(env.RESPONSE_TIME),
  careersUrl: url(env.CAREERS_URL),

  social: [
    { id: 'linkedin', label: 'LinkedIn', href: url(env.LINKEDIN_URL) },
    { id: 'x', label: 'X', href: url(env.X_URL) },
    { id: 'github', label: 'GitHub', href: url(env.GITHUB_URL) },
    { id: 'youtube', label: 'YouTube', href: url(env.YOUTUBE_URL) },
    { id: 'facebook', label: 'Facebook', href: url(env.FACEBOOK_URL) },
    { id: 'instagram', label: 'Instagram', href: url(env.INSTAGRAM_URL) },
  ].filter((s): s is { id: string; label: string; href: string } => Boolean(s.href)),

  form: {
    endpoint: url(env.FORM_ENDPOINT),
    accessKey: clean(env.FORM_ACCESS_KEY),
  },

  analytics: {
    ga: clean(env.GA_MEASUREMENT_ID),
    plausible: clean(env.PLAUSIBLE_DOMAIN),
  },
  googleVerification: clean(env.GOOGLE_SITE_VERIFICATION),
} as const;

export const linkedin = site.social.find((s) => s.id === 'linkedin');

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/tech', label: 'Tech' },
  { href: '/how-we-work', label: 'How we work' },
] as const;
