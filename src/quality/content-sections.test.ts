import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';
import { routePath, type RouteId } from '../i18n/routes';

const distRoot = path.resolve('dist');
const hasBuild = fs.existsSync(distRoot);

// Blok to jeden fragment widoku Pulse. Selektor zwraca elementy w kolejności dokumentu,
// dlatego `expected` musi mieć teksty z JSON w tej samej kolejności.
type Block = { selector: string; expected: string[] };
type Section = { heading: string; body: string };
type AboutData = {
  people: { name: string; role: string }[];
  principles: { title: string; items: { title: string }[] };
  studio: { title: string };
};
type ContactData = {
  contactCard: { title: string };
  scheduleSummary: { title: string; text: string };
  directions: { title: string; items: { label: string; text: string }[] };
};
type ServiceData = {
  options: { title: string; items: { name: string }[] };
  flow: { title: string; items: { title: string }[] };
  sections: Section[];
};
type ServicesData = {
  table: { caption: string; columns: Record<'name' | 'scope' | 'contact' | 'forWhom' | 'price', string>; rows: { name: string }[] };
};
type WorkData = {
  stories: { person: string; title: string; story: string; start: string; agreed: string; week: string; plan: { day: string; text: string }[] }[];
};

const aboutBlocks = (data: unknown): Block[] => {
  const page = data as AboutData;
  return [
    { selector: '.p-member__name, .p-member__role', expected: page.people.flatMap((person) => [person.name, person.role]) },
    { selector: '#principles-title, .p-principle__title', expected: [page.principles.title, ...page.principles.items.map((item) => item.title)] },
    { selector: '#studio-title', expected: [page.studio.title] },
  ];
};

const contactBlocks = (data: unknown): Block[] => {
  const page = data as ContactData;
  return [
    {
      selector: '.p-contact__title, .p-contact__text',
      expected: [page.contactCard.title, page.scheduleSummary.title, page.scheduleSummary.text, page.directions.title],
    },
    { selector: '.p-qa dt, .p-qa dd', expected: page.directions.items.flatMap((item) => [item.label, item.text]) },
  ];
};

const servicesBlocks = (data: unknown): Block[] => {
  const { table } = data as ServicesData;
  return [
    { selector: '#compare-title', expected: [table.caption] },
    {
      selector: '.p-table thead th',
      expected: [table.columns.name, table.columns.scope, table.columns.contact, table.columns.forWhom, table.columns.price],
    },
    { selector: '.p-table tbody th[scope="row"] a', expected: table.rows.map((row) => row.name) },
  ];
};

const serviceBlocks = (data: unknown): Block[] => {
  const page = data as ServiceData;
  return [
    { selector: '#options-title, .p-option__name', expected: [page.options.title, ...page.options.items.map((item) => item.name)] },
    { selector: '#flow-title, .p-flow__title', expected: [page.flow.title, ...page.flow.items.map((item) => item.title)] },
    { selector: '.p-detail__title, .p-detail__body', expected: page.sections.flatMap((section) => [section.heading, section.body]) },
  ];
};

const workBlocks = (data: unknown): Block[] => {
  const page = data as WorkData;
  return [
    {
      selector: '.p-case__person, .p-case__title, .p-case__story, .p-case__parts dd, .p-week__name, .p-week__text',
      expected: page.stories.flatMap((story) => [
        story.person,
        story.title,
        story.story,
        story.start,
        story.agreed,
        story.week,
        ...story.plan.flatMap((day) => [day.day, day.text]),
      ]),
    },
  ];
};

// Strony sekcji mają własny układ w Pulse. Pola `sections` są renderowane tylko na podstronach usług.
const baseCases: { route: RouteId; dataFile: string; blocks: (data: unknown) => Block[] }[] = [
  { route: 'about', dataFile: 'about.json', blocks: aboutBlocks },
  { route: 'contact', dataFile: 'contact.json', blocks: contactBlocks },
  { route: 'services', dataFile: 'services.json', blocks: servicesBlocks },
  { route: 'service-two', dataFile: 'services-service-two.json', blocks: serviceBlocks },
  { route: 'service-three', dataFile: 'services-service-three.json', blocks: serviceBlocks },
  { route: 'service-one', dataFile: 'services-service-one.json', blocks: serviceBlocks },
  { route: 'work', dataFile: 'work.json', blocks: workBlocks },
];
const pageCases = locales.flatMap((locale) => baseCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

// The data loader binds short Polish words with non-breaking spaces; that is typography, not a content change.
function clean(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function getRenderedRoute(routePathname: string): string {
  return path.join(distRoot, ...routePathname.split('/').filter(Boolean), 'index.html');
}

describe.skipIf(!hasBuild)('shared content sections rendered output', () => {
  it.each(pageCases)('$path preserves section order, content and layout classes', ({ path: routePathname, locale, dataFile, blocks }) => {
    const outputPath = getRenderedRoute(routePathname);
    // Tłumaczenie może jeszcze nie istnieć, wtedy strona renderuje się z języka domyślnego.
    const localePath = path.resolve('src/data', locale, 'pages', dataFile);
    const dataPath = fs.existsSync(localePath) ? localePath : path.resolve('src/data', defaultLocale, 'pages', dataFile);
    const pageData: unknown = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const $ = load(fs.readFileSync(outputPath, 'utf8'));
    // Pozycja elementu w dokumencie pozwala sprawdzić, że bloki idą w kolejności z widoku, a nie tylko że istnieją.
    const documentOrder = $('*').toArray();
    let previousLast = -1;

    expect(fs.existsSync(outputPath)).toBe(true);
    blocks(pageData).forEach((block) => {
      const rendered = $(block.selector).toArray();
      expect(block.expected.length).toBeGreaterThan(0);
      expect(rendered.map((element) => clean($(element).text()))).toEqual(block.expected.map(clean));

      const positions = rendered.map((element) => documentOrder.indexOf(element));
      expect(Math.min(...positions)).toBeGreaterThan(previousLast);
      previousLast = Math.max(...positions);
    });
  });
});

const legalCases = locales.flatMap((locale) =>
  (['cookies', 'privacy-policy', 'terms'] as const).map((route) => ({ locale, route, path: routePath(route, locale) })),
);

describe.skipIf(!hasBuild)('legal documents rendered output', () => {
  it.each(legalCases)('$path renders every section with company data filled in', ({ path: routePathname, locale, route }) => {
    const pageData = JSON.parse(fs.readFileSync(path.resolve('src/data', locale, 'pages', `${route}.json`), 'utf8')) as { body: string };
    const html = fs.readFileSync(getRenderedRoute(routePathname), 'utf8');
    const $ = load(html);
    const headings = pageData.body.split('\n').filter((line) => line.startsWith('## '));

    expect($('.legal-doc__body h2')).toHaveLength(headings.length);
    expect(html).not.toMatch(/\{\{[A-Z_]+\}\}/);
    expect($('.legal-doc__nav [aria-current="page"]')).toHaveLength(1);
  });
});
