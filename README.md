# Pulse, free Astro template

**Industry:** Personal trainer and dietitian

Pulse is a website template for personal trainers, dietitians and small training studios, with a dark hero where an outlined headline word runs across a training photo, a slowly moving ticker of services with prices, a weekly schedule where each slot shows its length as a bar and a chosen time goes straight into the booking form, three packages laid out week by week, a stack of client stories, a two-person team section and a first session form with goal buttons. Graphite with a single orange accent and Archivo Black headings give the website a bold, focused character.

[![Pulse homepage](docs/screenshot.webp)](https://webscale.pl/preview/pulse/)

- **Live preview:** https://webscale.pl/preview/pulse/
- **Template page:** https://webscale.pl/en/astro-templates/pulse/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with an outlined headline word running across the training photo
- Slowly moving service ticker with prices that pauses on hover and focus
- Weekly schedule from Monday to Saturday with session length bars and booked slots
- Choosing a free slot fills in the day, time and session type in the booking form
- Day switcher with one day's list of times on mobile
- Three packages laid out week by week, with sessions and contact between sessions
- Stack of client stories with arrows, each with a starting point and what changed in the week
- Services page with a comparison table of eight formats, payment terms and a guide to choosing
- Three service pages: personal training with a minute-by-minute first session, online training and nutrition
- Transformations page with full stories and a weekly plan for each
- First session form with goal and experience buttons and three short answers with FAQPage structured data
- Polish and English versions, desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Pulse is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
