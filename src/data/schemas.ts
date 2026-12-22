import { z } from 'zod';

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const menuLinkSchema = linkSchema.extend({
  children: z.array(linkSchema).optional(),
});

const ctaSchema = linkSchema.extend({
  hoverLabel: z.string().min(1).optional(),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  locale: z.string().min(2),
});

export const companySchema = z.object({
  fullName: z.string().min(1),
  name: z.string().min(1),
  branding: z.object({
    icon: z.string().min(1),
    font: z.string().min(1),
    tagline: z.string().min(1),
    logoImage: z.string().min(1),
    favicon: z.string().min(1),
    logoSuffix: z.string().min(1),
  }),
  tagline: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  address: z.string().min(1),
  zipCode: z.string().min(1),
  city: z.string().min(1),
  hours: z.string().min(1),
  socials: z.record(z.string(), z.url()),
});

export const seoSchema = z.object({
  defaultTitle: z.string().min(1),
  defaultDescription: z.string().min(1),
  defaultOgImage: z.string().min(1),
  index: z.boolean(),
  follow: z.boolean(),
  analytics: z.object({
    googleAnalyticsId: z.string(),
    googleTagManagerId: z.string(),
    clarityId: z.string(),
  }),
});

export const headerSchema = z.object({
  items: z.array(menuLinkSchema),
  cta: ctaSchema,
  aria: z.object({
    menuOpen: z.string().min(1),
    menuClose: z.string().min(1),
    menuExpand: z.string().min(1),
    navMain: z.string().min(1),
    drawer: z.string().min(1),
    language: z.string().min(1),
  }),
  /** Teksty pełnoekranowego menu na telefonie. */
  menu: z.object({
    label: z.string().min(1),
    closeLabel: z.string().min(1),
    scheduleLabel: z.string().min(1),
    scheduleHref: z.string().min(1),
    servicesTitle: z.string().min(1),
    hoursTitle: z.string().min(1),
    callLabel: z.string().min(1),
  }),
});

export const footerSchema = z.object({
  about: z.string().min(1),
  contactTitle: z.string().min(1),
  copyrightText: z.string().min(1),
  attribution: z.object({
    label: z.string().min(1),
    href: z.url(),
    prefix: z.string().min(1),
    linkLabel: z.string().min(1),
  }),
  aria: z.object({
    quickNav: z.string().min(1),
    legalDocs: z.string().min(1),
  }),
  columns: z.array(
    z.object({
      title: z.string().min(1),
      links: z.array(linkSchema),
    }),
  ),
  legal: z.array(linkSchema),
  newsletter: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      placeholder: z.string().min(1),
      consent: z.string().min(1),
    })
    .optional(),
  promo: z
    .object({
      tagline: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(1),
      ctaLabel: z.string().min(1),
      ctaHref: z.string().min(1),
      imageSrc: z.string().min(1),
      imageAlt: z.string().min(1),
    })
    .optional(),
});

export const breadcrumbsSchema = z.object({
  homeLabel: z.string().min(1),
  ariaLabel: z.string().min(1),
});

export const paginationSchema = z.object({
  ariaLabel: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
});

export const formMessagesSchema = z.object({
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  loadingTitle: z.string().min(1),
  loadingMessage: z.string().min(1),
  successTitle: z.string().min(1),
  errorTitle: z.string().min(1),
  resetLabel: z.string().min(1),
  retryLabel: z.string().min(1),
  successMessage: z.string().min(1),
  errorMessage: z.string().min(1),
  networkError: z.string().min(1),
  privacyNote: z.string().min(1),
  privacyLinkLabel: z.string().min(1),
  privacyHref: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1).optional(),
  rodoConsent: z.string().min(1),
  /** Adres, na który formularz wysyła dane metodą POST. Pusty adres oznacza brak wysyłki. */
  endpoint: z.string().optional(),
  demoMessage: z.string().min(1).optional(),
  serviceField: z
    .object({
      name: z.string().min(1),
      label: z.string().min(1),
      placeholder: z.string().min(1),
      otherOption: z.string().min(1),
    })
    .optional(),
  defaultFields: z.array(
    z.object({
      name: z.string().min(1),
      label: z.string().min(1),
      type: z.string().min(1),
      required: z.boolean(),
      placeholder: z.string().min(1),
      autoComplete: z.string().min(1).optional(),
      rows: z.number().int().positive().optional(),
    }),
  ),
});

export const cookieConsentSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  acceptLabel: z.string().min(1),
  essentialLabel: z.string().min(1),
  settingsLabel: z.string().min(1),
  privacyHref: z.string().min(1),
});

export const legalSchema = z.object({
  updatedLabel: z.string().min(1),
  legalBackLabel: z.string().min(1),
  legalFaqTitle: z.string().min(1),
  legalFaqText: z.string().min(1),
  legalContactCta: z.string().min(1),
  legalContactHref: z.string().min(1),
});

export const lightboxSchema = z.object({
  closeLabel: z.string().min(1),
  alt: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
  emptyLabel: z.string().min(1),
});

export const floatingBarSchema = z.object({
  ariaBackToTop: z.string().min(1),
  ariaCall: z.string().min(1),
  ariaEmail: z.string().min(1),
  backToTopLabel: z.string().min(1),
});

const imageSlotSchema = z.object({
  src: z.string().min(1).optional(),
  alt: z.string().min(1),
  /** Opis kadru widoczny, gdy zdjęcia jeszcze nie ma. */
  placeholder: z.string().min(1),
});

export const heroSchema = z.object({
  title: z.string().min(1),
  /** Obrysowane pierwsze słowo hasła i reszta hasła w osobnym kroju. */
  titleOutline: z.string().min(1),
  titleRest: z.string().min(1),
  description: z.string().min(1),
  /** Heading of the free slots shortcut next to the hero photo; without it the shortcut is hidden. */
  slotsTitle: z.string().min(1).optional(),
  primaryCta: ctaSchema,
  secondaryCta: ctaSchema,
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }).optional(),
  image: imageSlotSchema,
  imageNote: z.string().min(1).optional(),
});

export const servicesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: linkSchema,
  /** Pasek na stronie głównej. Bez tego pola pasek bierze tytuły pozycji z `items`. */
  ticker: z
    .array(
      z.object({
        label: z.string().min(1),
        href: z.string().min(1),
        price: z.string().min(1).optional(),
      }),
    )
    .optional(),
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      href: z.string().min(1),
      image: imageSlotSchema,
    }),
  ),
});

export const proofSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: imageSlotSchema,
  stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(2),
});

export const processSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  steps: z.array(z.object({ title: z.string().min(1), description: z.string().min(1) })).min(2),
});

export const testimonialsSchema = z.object({
  title: z.string().min(1),
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }).optional(),
  items: z.array(
    z.object({
      quote: z.string().min(1),
      author: z.string().min(1),
      role: z.string().min(1),
    }),
  ),
});

export const ctaSectionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  cta: ctaSchema,
});

/** Dokument prawny: treść w jednym polu body (akapity, "## " dla sekcji, "- " dla list) z placeholderami danych firmy. */
export const legalPageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  lastUpdated: z.string().min(1),
  body: z.string().min(1),
});

const imageObjectSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
});

const factSchema = z.object({ label: z.string().min(1), value: z.string().min(1) });

export const pageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  /** Krótka nazwa strony w okruszkach i w etykiecie nad tytułem. */
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  heroImage: z.object({ src: z.string().min(1).optional(), alt: z.string().min(1), note: z.string().min(1).optional() }).optional(),
  /** Teksty karty kontaktu, używane tylko na stronie kontaktu. */
  contactCard: z
    .object({
      title: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().min(1),
      hours: z.string().min(1),
      address: z.string().min(1),
    })
    .optional(),
  /** Bloki tekstu renderowane tylko na podstronach usług. Pozostałe strony mają własny układ, więc dostają pustą tablicę. */
  sections: z
    .array(
      z.object({
        heading: z.string().min(1),
        body: z.string().min(1),
        image: z.object({ src: z.string().min(1), alt: z.string().min(1) }).optional(),
      }),
    )
    .default([]),
  cta: ctaSchema.optional(),
  /** Strona usług: tabela wszystkich form współpracy. */
  table: z
    .object({
      caption: z.string().min(1),
      columns: z.object({
        name: z.string().min(1),
        scope: z.string().min(1),
        contact: z.string().min(1),
        forWhom: z.string().min(1),
        price: z.string().min(1),
      }),
      rows: z.array(
        z.object({
          name: z.string().min(1),
          href: z.string().min(1),
          duration: z.string().min(1),
          scope: z.string().min(1),
          contact: z.string().min(1),
          forWhom: z.string().min(1),
          price: z.string().min(1),
        }),
      ).min(1),
    })
    .optional(),
  /** Strona usług: zachęta do wyboru pierwszego kroku pod tabelą. */
  pick: z.object({ title: z.string().min(1), text: z.string().min(1), cta: linkSchema }).optional(),
  /** Podstrona usługi: krótkie fakty pod tytułem, np. czas, cena, prowadzi. */
  facts: z.array(factSchema).min(1).optional(),
  /** Podstrona usługi: dwie opcje do porównania, każda z ceną i punktami. */
  options: z
    .object({
      title: z.string().min(1),
      items: z
        .array(
          z.object({
            name: z.string().min(1),
            price: z.string().min(1),
            period: z.string().min(1),
            points: z.array(z.string().min(1)).min(1),
          }),
        )
        .length(2),
    })
    .optional(),
  /** Podstrona usługi: przebieg spotkania albo planu krok po kroku. */
  flow: z
    .object({
      title: z.string().min(1),
      items: z
        .array(z.object({ time: z.string().min(1), title: z.string().min(1), text: z.string().min(1) }))
        .min(4)
        .max(5),
    })
    .optional(),
  /** Podstrona usługi: końcowy blok z dwoma przyciskami. */
  next: z
    .object({
      title: z.string().min(1),
      text: z.string().min(1),
      primary: linkSchema,
      secondary: linkSchema,
    })
    .optional(),
  /** Metamorfozy: pełne historie z planem tygodnia. */
  stories: z
    .array(
      z.object({
        title: z.string().min(1),
        person: z.string().min(1),
        start: z.string().min(1),
        agreed: z.string().min(1),
        week: z.string().min(1),
        story: z.string().min(1),
        plan: z.array(z.object({ day: z.string().min(1), text: z.string().min(1) })).length(7),
        image: imageObjectSchema.optional(),
      }),
    )
    .min(1)
    .optional(),
  /** O nas: profile osób z zespołu. */
  people: z
    .array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        image: imageObjectSchema,
        paragraphs: z.array(z.string().min(1)).min(1),
        principle: z.string().min(1),
        topics: z.array(z.string().min(1)).min(1),
      }),
    )
    .min(1)
    .optional(),
  /** O nas: opis studia z kartą faktów. */
  studio: z
    .object({
      title: z.string().min(1),
      text: z.string().min(1),
      image: imageObjectSchema,
      facts: z.array(factSchema).min(1),
    })
    .optional(),
  /** O nas: zasady pracy z początkującymi. */
  principles: z
    .object({
      title: z.string().min(1),
      items: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })).min(1),
    })
    .optional(),
  /** Kontakt: opcje dojazdu. */
  directions: z
    .object({
      title: z.string().min(1),
      items: z.array(z.object({ label: z.string().min(1), text: z.string().min(1) })).min(1),
    })
    .optional(),
  /** Kontakt: skrócony grafik z linkiem do sekcji na stronie głównej. */
  scheduleSummary: z
    .object({
      title: z.string().min(1),
      text: z.string().min(1),
      link: linkSchema,
    })
    .optional(),
});

const fieldLabelSchema = z.object({
  label: z.string().min(1),
  placeholder: z.string().min(1),
});

const timeSchema = z.string().regex(/^\d{2}:\d{2}$/);

/** Grafik tygodnia: każdy termin wskazuje istniejący dzień, godzinę i rodzaj zajęć, bez dublowania tej samej komórki. */
export const scheduleSchema = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1),
    days: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          short: z.string().min(1),
        }),
      )
      .min(1),
    times: z.array(timeSchema).min(1),
    types: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          duration: z.number().int().positive(),
          with: z.string().min(1),
        }),
      )
      .min(1),
    slots: z
      .array(
        z.object({
          day: z.string().min(1),
          time: timeSchema,
          type: z.string().min(1),
          taken: z.boolean(),
        }),
      )
      .min(1),
    takenLabel: z.string().min(1),
    selectLabel: z.string().min(1),
    selectedLabel: z.string().min(1),
    minutesLabel: z.string().min(1),
    note: z.string().min(1),
  })
  .superRefine((schedule, context) => {
    const dayIds = new Set(schedule.days.map((day) => day.id));
    const times = new Set(schedule.times);
    const typeIds = new Set(schedule.types.map((type) => type.id));
    const seen = new Set<string>();

    schedule.slots.forEach((slot, index) => {
      const issues: Array<[string, boolean]> = [
        [`Nieznany dzień: ${slot.day}`, !dayIds.has(slot.day)],
        [`Nieznana godzina: ${slot.time}`, !times.has(slot.time)],
        [`Nieznany rodzaj zajęć: ${slot.type}`, !typeIds.has(slot.type)],
      ];
      for (const [message, failed] of issues) {
        if (failed) context.addIssue({ code: 'custom', message, path: ['slots', index] });
      }
      const key = `${slot.day} ${slot.time}`;
      if (seen.has(key)) context.addIssue({ code: 'custom', message: `Zdublowany termin: ${key}`, path: ['slots', index] });
      seen.add(key);
    });
  });

export const packagesSchema = z.object({
  title: z.string().min(1),
  items: z
    .array(
      z.object({
        name: z.string().min(1),
        price: z.string().min(1),
        period: z.string().min(1),
        meetings: z.string().min(1),
        contact: z.string().min(1),
        // Przebieg pakietu tydzień po tygodniu: spotkanie albo praca z planem.
        steps: z
          .array(z.object({ label: z.string().min(1), kind: z.enum(['session', 'self']), text: z.string().min(1) }))
          .min(1),
        note: z.string().min(1).optional(),
        cta: linkSchema,
        featured: z.boolean(),
        badge: z.string().min(1).optional(),
      }),
    )
    .min(1),
  singles: z.object({
    text: z.string().min(1),
    link: linkSchema,
  }),
});

export const storiesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
  startLabel: z.string().min(1),
  agreedLabel: z.string().min(1),
  weekLabel: z.string().min(1),
  link: linkSchema,
  items: z
    .array(
      z.object({
        title: z.string().min(1),
        start: z.string().min(1),
        agreed: z.string().min(1),
        week: z.string().min(1),
        person: z.string().min(1),
        image: imageObjectSchema.optional(),
      }),
    )
    .min(1),
});

export const teamSchema = z.object({
  title: z.string().min(1),
  members: z
    .array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        bio: z.string().min(1),
        principle: z.string().min(1),
        topics: z.array(z.string().min(1)).min(1),
        image: imageObjectSchema,
      }),
    )
    .min(1),
  link: linkSchema,
});

export const firstSessionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  selectedLabel: z.string().min(1),
  emptySelection: z.string().min(1),
  changeLabel: z.string().min(1),
  changeHref: z.string().min(1),
  goalLegend: z.string().min(1),
  goals: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(1),
  fields: z.object({
    name: fieldLabelSchema,
    contact: fieldLabelSchema,
    experience: z.object({
      label: z.string().min(1),
      options: z.array(z.string().min(1)).min(1),
    }),
    message: fieldLabelSchema,
  }),
  requiredError: z.string().min(1),
  consentNote: z.string().min(1),
  privacyLabel: z.string().min(1),
  privacyHref: z.string().min(1),
  submitLabel: z.string().min(1),
  successTitle: z.string().min(1),
  successText: z.string().min(1),
  questions: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).min(1),
  image: imageObjectSchema,
});
