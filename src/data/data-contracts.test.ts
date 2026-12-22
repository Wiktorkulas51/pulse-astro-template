import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getContent } from './index';
import { defaultLocale, locales } from '../i18n/config';
import { localizeHref, matchRoute, routePath, routes } from '../i18n/routes';

const pageKeys = [
  'aboutPage',
  'contactPage',
  'cookiesPage',
  'privacyPage',
  'servicesPage',
  'servicesServiceOnePage',
  'servicesServiceTwoPage',
  'servicesServiceThreePage',
  'termsPage',
  'workPage',
] as const;

function collectJsonFiles(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? collectJsonFiles(fullPath) : entry.name.endsWith('.json') ? [fullPath] : [];
  });
}

function keyPaths(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`, ...value.flatMap((item, index) => keyPaths(item, `${prefix}[${index}]`))];
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, item]) => [`${prefix}.${key}`, ...keyPaths(item, `${prefix}.${key}`)]);
}

describe.each(locales)('public data contracts (%s)', (locale) => {
  const content = getContent(locale);

  it('loads the core site data through the runtime schemas', () => {
    expect(content.site.name).toBeTruthy();
    expect(content.company.email).toContain('@');
    expect(content.seo.defaultTitle).toBeTruthy();
  });

  it('loads every page through the page schema with sections', () => {
    // Strony o własnym układzie Pulse nie mają bloków `sections`, więc ich treść sprawdzają testy renderowania.
    const pagesWithOwnLayout: string[] = ['aboutPage', 'contactPage', 'servicesPage', 'workPage'];
    for (const key of pageKeys) {
      const page = content[key];
      expect(page.label).toBeTruthy();
      expect(page.seo.title).toBeTruthy();
      expect(page.title).toBeTruthy();
      if (!pagesWithOwnLayout.includes(key)) {
        expect('sections' in page ? page.sections.length : page.body.length).toBeGreaterThan(0);
      }
    }
  });

  it('localizes internal links to this language', () => {
    for (const item of content.header.items) {
      // Kotwica na stronie głównej (np. /#schedule) nie jest trasą, więc sprawdzamy tylko prefiks języka.
      if (item.href.includes('#')) {
        expect(item.href.startsWith(localizeHref('/', locale))).toBe(true);
        continue;
      }
      expect(matchRoute(item.href)?.locale).toBe(locale);
    }
  });
});

describe.each(locales)('service pages (%s)', (locale) => {
  const content = getContent(locale);

  it('fills the service table and the detail blocks of each service', () => {
    const rows = content.servicesPage.table?.rows ?? [];
    expect(rows).toHaveLength(8);
    // Wiersze tabeli prowadzą do tras usług, więc każdy link musi należeć do tego języka.
    for (const row of rows) expect(matchRoute(row.href)?.locale).toBe(locale);

    for (const page of [content.servicesServiceOnePage, content.servicesServiceTwoPage, content.servicesServiceThreePage]) {
      expect(page.facts).toHaveLength(3);
      expect(page.options?.items).toHaveLength(2);
      expect(page.flow?.items.length).toBeGreaterThanOrEqual(4);
      expect(page.next?.primary.href).toBeTruthy();
    }
  });
});

describe('translations', () => {
  const root = path.resolve('src/data');
  const defaultFiles = collectJsonFiles(path.join(root, defaultLocale));

  it.each(locales.filter((locale) => locale !== defaultLocale))('%s keeps the key structure of the default language', (locale) => {
    for (const file of defaultFiles) {
      const translated = file.replace(path.join(root, defaultLocale), path.join(root, locale));
      // Brak pliku jest dozwolony: treść spada wtedy do języka domyślnego.
      if (!fs.existsSync(translated)) continue;
      const read = (target: string) => JSON.parse(fs.readFileSync(target, 'utf8'));
      expect(keyPaths(read(translated)), path.relative(root, translated)).toEqual(keyPaths(read(file)));
    }
  });
});

describe('routes', () => {
  it('maps every route to a unique path in every language', () => {
    for (const locale of locales) {
      const paths = routes.map((route) => routePath(route.id, locale));
      expect(new Set(paths).size).toBe(paths.length);
      for (const route of routes) expect(matchRoute(routePath(route.id, locale))).toEqual({ id: route.id, locale });
    }
  });

  it('keeps external links, anchors and files unchanged', () => {
    for (const locale of locales) {
      expect(localizeHref('https://example.com/', locale)).toBe('https://example.com/');
      expect(localizeHref('#main', locale)).toBe('#main');
      expect(localizeHref('/images/og-default.webp', locale)).toBe('/images/og-default.webp');
    }
    for (const locale of locales.filter((code) => code !== defaultLocale)) {
      const localized = routePath('about', locale);
      expect(localizeHref(localized, locale)).toBe(localized);
    }
  });
});
