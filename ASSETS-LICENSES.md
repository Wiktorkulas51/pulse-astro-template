# Pulse, asset licenses

Every image, font and icon shipped with Pulse is listed below with its source and licence. The site loads all assets from its own files: no image, font or icon is requested from an external host.

Pulse Training Studio, its address, phone number, prices, schedule, people and client stories are fictional. Replace the copy, photos, prices and stories with the real business details before publishing a client site.

## Photos (AI generated)

Generated for this template with the OpenAI image generator built into Codex: twelve images on 2026-10-23, `hero-session.webp` and `hero-session-mobile.webp` on 2026-10-24. The people, rooms and training situations are fictional; there are no before and after photos or body result claims. The trainer and dietitian portraits use the same generated characters as identity references. Converted to WebP at quality 85 with metadata removed. The template author holds the rights to these files and grants everyone who uses this template the right to use them on websites built with Pulse.

Location: `public/images/demo/` (file names are paths, not visible text).

| File | Size | Content | Used in |
| --- | --- | --- | --- |
| `hero-session.webp` | 1536 × 1024 | trainer Anna coaching a client through a kettlebell squat in a dark studio | home hero (desktop), Open Graph images |
| `hero-session-mobile.webp` | 1448 × 1086 | the same scene cropped 4:3 | home hero below 1024 px |
| `personal-training.webp` | 1536 × 1024 | trainer watching a squat with a light dumbbell | personal training page |
| `partner-training.webp` | 1536 × 1024 | two people warming up with resistance bands | personal training page, home stories, transformations page |
| `online-training.webp` | 1536 × 1024 | a woman unrolling a mat at home | online training page, transformations page |
| `monthly-coaching.webp` | 1536 × 1024 | reviewing a weekly plan at a small table | online training page, transformations page |
| `nutrition-consultation.webp` | 1536 × 1024 | dietitian Michał talking with a client at a table | nutrition page |
| `meal-plan.webp` | 1536 × 1024 | hands preparing a simple meal in a home kitchen | nutrition page, home stories, transformations page |
| `progress-session.webp` | 1536 × 1024 | reviewing the week on a bench in the studio | home stories, transformations page |
| `studio.webp` | 1536 × 1024 | the empty studio room with a rack, bench and weights | first session section, services page, about page, contact page |
| `team.webp` | 1536 × 1024 | Anna and Michał talking in the studio | about page hero |
| `trainer-portrait.webp` | 1536 × 1024 | portrait of Anna | home team section, about page |
| `dietitian-portrait.webp` | 1536 × 1024 | portrait of Michał | home team section, about page |
| `hero-trainer.webp` | 1024 × 1536 | cut-out trainer with a transparent background | not shown; kept from the first hero concept |

`src/data/*/sections/services.json` and `proof.json` also reference some of these photos for optional sections that the current pages do not render.

AI images can contain small inaccuracies, for example in hands, equipment or window views. Check them before you use them for a real studio.

## Open Graph images

Composed by WebScale from `hero-session.webp`, with the Pulse wordmark and the hero headline set in Archivo Black (the first word as an outline, like the home hero). 1200 × 630, JPEG.

| File | Headline | Used in |
| --- | --- | --- |
| `public/images/og/pulse-en.jpg` | "Move in a way that fits you." | English pages (`src/data/en/global/seo.json`) |
| `public/images/og/pulse-pl.jpg` | "Ruch, który pasuje do Ciebie." | Polish pages (`src/data/pl/global/seo.json`) |

## Brand

`public/logo.svg` (PULSE wordmark), `public/favicon.svg` (letter P), `public/favicon.ico`, `public/favicon-32x32.png` and `public/apple-touch-icon.png` are the fictional Pulse logo and icons drawn for this template in Archivo Black. Replace them with the client's own brand.

## Placeholders

`public/assets/placeholders/` holds neutral SVG and video placeholders from the base starter. They are original files with no third-party content.

## Fonts

Self-hosted through Fontsource packages, no requests to Google Fonts. Both include latin-ext, so Polish characters render in every weight used.

| Font | Package | Licence |
| --- | --- | --- |
| Archivo Black 400 (headings, outline word, logo, prices, service ticker) | `@fontsource/archivo-black` | SIL Open Font License 1.1 |
| Figtree 400 to 600 (body, navigation, buttons, schedule) | `@fontsource-variable/figtree` | SIL Open Font License 1.1 |

## Icons

The arrow, check and phone icons in `src/components/pulse/PulseIcon.astro` and the schedule duration bars are drawn in SVG and CSS for this template. Base starter components use `@tabler/icons` and `@phosphor-icons/web`, both under the MIT License.

## Before publishing a client site

- [ ] Hero, service, story and team photos replaced with the client's own photos, or checked.
- [ ] Prices, schedule, opening hours and address checked.
- [ ] Client stories replaced with genuine ones, with the clients' consent.
- [ ] Open Graph images checked.
- [ ] Favicon and logo replaced with the client's brand.
- [ ] No private client asset left in the project.

## UI components

The components in `src/components/starwind/` come from [Starwind UI](https://starwind.dev/) and are covered by the MIT License. Its copyright and license text is in `src/components/starwind/LICENSE`.

## README screenshot

`docs/screenshot.webp` is a screenshot of this template. It shows the assets listed above.
