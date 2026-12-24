<p align="center">
  <a href="https://bitrecruit.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="BitRecruit: an IT job board that starts with your skills" width="100%"></a>
</p>

# BitRecruit

> An IT job board that starts with your skills

**BitRecruit** is a demonstration job board. You pick what you work with, and the offers sort themselves: you have it all, one skill away, two skills away. Next to the list there is a comparison of two offers, a calculator of B2B against an employment contract, and a board for your own applications.

The offers, companies and amounts are invented. The tools, the advice and the code are real. There is no server and no account: the site is a set of files, and what you enter stays in your browser.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://bitrecruit.dawidolko.pl/)** · [Screenshots](#screenshots) · [Getting started](#getting-started) · [Changelog](CHANGELOG.md)

## Features

- **Living board**: change a skill and the cards move to their new column. A hint names the skill that would open the most offers.
- **Offer list**: search that knows other spellings (`k8s`, `postgres`) and works without accents, filters with a count next to every option, a preview beside the list and a filter sheet on the phone. The address holds the filters, so a view can be shared.
- **Offer page**: required and welcome skills against yours, take-home estimate, similar offers.
- **Comparison**: two offers side by side, with B2B and employment brought to one figure.
- **Calculator**: B2B or an employment contract in Poland in 2026, with tax form, ZUS, days off and costs. Simplified, and it says what it leaves out.
- **Application tracker**: five columns, drag or menu, notes, next step, backup to a file and import.
- **Pages to read**: 12 technologies, 10 roles and 4 guides with requirements by level, interview questions and answers.
- **Two languages and two themes**, an accessibility panel, and work without a connection after the first visit.

## Screenshots

| Home | Offers |
| --- | --- |
| ![The board with skills on the left and offers in three columns](docs/screenshots/home.webp) | ![The offer list with filters and a preview](docs/screenshots/offers.webp) |

| Comparison | Calculator |
| --- | --- |
| ![Two offers side by side with take-home pay](docs/screenshots/compare.webp) | ![The calculator of B2B and employment in the dark theme](docs/screenshots/calculator.webp) |

| Application tracker | A technology page |
| --- | --- |
| ![The tracker with five columns](docs/screenshots/tracker.webp) | ![The React page with pay ranges of the sample offers](docs/screenshots/technology.webp) |

| Phone | Phone, offers | Phone, tracker |
| --- | --- | --- |
| ![The home page on a phone](docs/screenshots/phone-home.webp) | ![The offer list on a phone](docs/screenshots/phone-offers.webp) | ![The tracker on a phone in the dark theme](docs/screenshots/phone-tracker.webp) |

<p align="center">
  <img src="docs/readme/demo.webp" alt="Skills are added one by one and the offers move between the columns" width="80%">
</p>

## Getting started

Node.js 24 is used in the deployment; 22.18 is the oldest version that runs the tests.

```bash
git clone https://github.com/dawidolko/BitRecruit-Platform-NextJS.git
cd BitRecruit-Platform-NextJS
npm install
npm run dev
```

The site opens at [http://localhost:3000](http://localhost:3000). It needs no settings.

| Command | What it does |
| --- | --- |
| `npm run build` | Writes the static site to `out/` |
| `npm run serve` | Serves `out/` the way GitHub Pages does |
| `npm run verify` | Types, lint, unit tests, build and a check of the export |
| `npm run test:browser` | Clicks through the export in a headless browser (needs playwright-core and axe-core on the machine) |
| `npm run images` | Draws the pictures in menus, share previews, icons and this file from the running site |

## Architecture

```
src/
├── app/            # Addresses: (en) and (pl) with their own layouts, sitemap, robots, llms.txt, 404
├── content/        # Texts of the pages in both languages
├── lib/            # Logic without the interface: match, filters, search, pay, tracker, addresses, metadata
└── components/     # Pages and tools
    └── ui/         # The control set: button, select, menu, combobox, fields, dialog, toast, icons
tests/              # Unit tests, a check of the export, a browser check
scripts/            # Local server, pictures, font
docs/seo.md         # Which page answers which search
```

- **Static export.** Every page is written during the build with its full text. Next.js serves nothing at run time.
- **State in the browser.** Skills, applications and the comparison are small stores over `localStorage`, read with `useSyncExternalStore`, so tabs stay in step.
- **The match.** Required skills weigh twice as much as welcome ones. `src/lib/match.ts` is the single source for the board, the list and the offer page.
- **No interface library.** Popups use the Popover API and windows use `<dialog>`. The only dependencies are Next.js and React.
- **Sample offers** live in `src/lib/offers.ts`. They have an age in days instead of a date, and their pages are kept out of search results.

## Accessibility

The site is written for WCAG 2.2 AA and checked with axe-core on the main pages in both themes. Everything works from the keyboard, and the tracker can be used without dragging. A panel changes text size, contrast, font and motion; it is an addition and does not replace accessible markup.

## Deployment

A push to `main` runs [the workflow](.github/workflows/deploy.yml): types, lint, tests, build, a check of the export, then GitHub Pages under the address in [`public/CNAME`](public/CNAME).

## License

[MIT](LICENSE). The font, the logos of technologies and the icons keep their own licences, listed in [CREDITS.md](CREDITS.md).

## Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
