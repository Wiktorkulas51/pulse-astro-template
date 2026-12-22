import { z } from 'zod';
import { defaultLocale, locales, type Locale } from '../i18n/config';
import { localizeHref } from '../i18n/routes';
import {
  breadcrumbsSchema,
  companySchema,
  cookieConsentSchema,
  ctaSectionSchema,
  floatingBarSchema,
  firstSessionSchema,
  footerSchema,
  formMessagesSchema,
  headerSchema,
  heroSchema,
  legalSchema,
  legalPageSchema,
  lightboxSchema,
  packagesSchema,
  pageSchema,
  paginationSchema,
  processSchema,
  proofSchema,
  scheduleSchema,
  seoSchema,
  servicesSchema,
  siteSchema,
  storiesSchema,
  teamSchema,
  testimonialsSchema,
} from './schemas';

// Treść każdego języka leży w src/data/<kod>/ w tej samej strukturze plików.
const files = import.meta.glob<unknown>('./*/{global,navigation,pages,sections}/*.json', {
  eager: true,
  import: 'default',
});

const contentFiles = {
  site: ['global/site', siteSchema],
  company: ['global/company', companySchema],
  seo: ['global/seo', seoSchema],
  cookieConsent: ['global/cookie-consent', cookieConsentSchema],
  floatingBar: ['global/floating-bar', floatingBarSchema],
  formMessages: ['global/form-messages', formMessagesSchema],
  legal: ['global/legal', legalSchema],
  lightbox: ['global/lightbox', lightboxSchema],
  breadcrumbs: ['navigation/breadcrumbs', breadcrumbsSchema],
  pagination: ['navigation/pagination', paginationSchema],
  header: ['navigation/header', headerSchema],
  footer: ['navigation/footer', footerSchema],
  hero: ['sections/hero', heroSchema],
  schedule: ['sections/schedule', scheduleSchema],
  services: ['sections/services', servicesSchema],
  packages: ['sections/packages', packagesSchema],
  stories: ['sections/stories', storiesSchema],
  team: ['sections/team', teamSchema],
  firstSession: ['sections/first-session', firstSessionSchema],
  testimonials: ['sections/testimonials', testimonialsSchema],
  proof: ['sections/proof', proofSchema],
  processSteps: ['sections/process', processSchema],
  cta: ['sections/cta', ctaSectionSchema],
  aboutPage: ['pages/about', pageSchema],
  contactPage: ['pages/contact', pageSchema],
  cookiesPage: ['pages/cookies', legalPageSchema],
  privacyPage: ['pages/privacy-policy', legalPageSchema],
  servicesPage: ['pages/services', pageSchema],
  servicesServiceOnePage: ['pages/services-service-one', pageSchema],
  servicesServiceTwoPage: ['pages/services-service-two', pageSchema],
  servicesServiceThreePage: ['pages/services-service-three', pageSchema],
  termsPage: ['pages/terms', legalPageSchema],
  workPage: ['pages/work', pageSchema],
} as const satisfies Record<string, readonly [string, z.ZodType]>;

export type Content = { [K in keyof typeof contentFiles]: z.infer<(typeof contentFiles)[K][1]> };

// Polish typography: a one-letter word must not hang at the end of a line.
function bindShortWords(text: string): string {
  return text.replace(/(?<=^|[\s(„])([aiouwz]) (?=\S)/gi, '$1\u00a0');
}

// Linki w JSON-ach są kanoniczne (ścieżki z języka angielskiego), więc tłumaczymy je przy ładowaniu.
function localizeLinks(value: unknown, locale: Locale): unknown {
  if (Array.isArray(value)) return value.map((item) => localizeLinks(item, locale));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        typeof item === 'string' && (key === 'href' || key.endsWith('Href'))
          ? localizeHref(item, locale)
          : localizeLinks(item, locale),
      ]),
    );
  }
  return typeof value === 'string' && locale === 'pl' ? bindShortWords(value) : value;
}

const cache = new Map<Locale, Content>();

/** Treść w danym języku. Plik, którego brakuje w tym języku, pochodzi z języka domyślnego. */
export function getContent(locale: Locale): Content {
  const cached = cache.get(locale);
  if (cached) return cached;
  const entries = Object.entries(contentFiles).map(([key, [file, schema]]) => {
    const raw = files[`./${locale}/${file}.json`] ?? files[`./${defaultLocale}/${file}.json`];
    if (raw === undefined) throw new Error(`Brak pliku treści ${defaultLocale}/${file}.json`);
    try {
      return [key, localizeLinks(schema.parse(raw), locale)];
    } catch (error) {
      throw new Error(`Błędna treść ${locale}/${file}.json: ${(error as Error).message}`);
    }
  });
  const content = Object.fromEntries(entries) as Content;
  cache.set(locale, content);
  return content;
}

// Walidacja przy buildzie: zły plik w dowolnym języku zatrzymuje build z czytelnym błędem.
for (const locale of locales) getContent(locale);
