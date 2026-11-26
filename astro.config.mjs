// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// astro:env can't be read inside this file, so SITE_URL is loaded directly for `site`.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

/** Every company fact is optional: when a value is empty, the site simply doesn't render it. */
const optional = () => envField.string({ context: 'server', access: 'public', optional: true });

// https://astro.build/config
export default defineConfig({
  site: SITE_URL || 'https://creativeassemblyai.com',
  // Astro 7 defaults to JSX-style whitespace stripping; keep normal HTML whitespace rules.
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  image: {
    responsiveStyles: true,
  },
  env: {
    schema: {
      // Identity
      COMPANY_NAME: envField.string({ context: 'server', access: 'public', default: 'Creative Assembly AI' }),
      COMPANY_LEGAL_NAME: optional(),
      COMPANY_TAGLINE: optional(),
      FOUNDED_YEAR: optional(),
      REGISTRATION_INFO: optional(),
      CERTIFICATIONS: optional(),

      // Contact
      CONTACT_EMAIL: envField.string({ context: 'server', access: 'public', default: 'admin@creativeassemblyai.com' }),
      PHONE: optional(),
      ADDRESS: optional(),
      OFFICES: optional(),
      BOOKING_URL: optional(),
      RESPONSE_TIME: optional(),
      CAREERS_URL: optional(),

      // Social
      LINKEDIN_URL: envField.string({ context: 'server', access: 'public', default: 'https://linkedin.com/company/creativeassembly-ai' }),
      X_URL: optional(),
      GITHUB_URL: optional(),
      YOUTUBE_URL: optional(),
      FACEBOOK_URL: optional(),
      INSTAGRAM_URL: optional(),

      // Contact form (Formspree, Web3Forms, Getform, Basin...). Without it the form opens the visitor's mail app.
      FORM_ENDPOINT: optional(),
      FORM_ACCESS_KEY: optional(),

      // Analytics & verification
      GA_MEASUREMENT_ID: optional(),
      PLAUSIBLE_DOMAIN: optional(),
      GOOGLE_SITE_VERIFICATION: optional(),
    },
  },
});
