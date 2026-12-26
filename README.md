<p align="center">
  <a href="https://bitrecruit.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="BitRecruit: web platform. IT Career Platform - a modern, fully frontend IT job board that runs without a backend" width="100%"></a>
</p>

# BitRecruit

> **IT Career Platform** - a modern, fully frontend IT job board that runs without a backend

**BitRecruit** is a modern IT job board platform built with Next.js 16, React 18, Mantine UI and Tailwind CSS. It ships with built-in mock data — 48 realistic job offers generated at build time — so the whole application runs client-side with no server required.

The project demonstrates a filterable, sortable and paginated job listing built on the Next.js App Router, with a React context for state and a dark emerald-cyan design, exported as a fully static site.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Mantine](https://img.shields.io/badge/Mantine-7-339AF0?logo=mantine&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://bitrecruit.dawidolko.pl/)** · [Screenshots](#screenshots) · [Getting started](#getting-started)

## Features

- **Filter offers**: by technology, category, seniority, work mode, location, company and salary range
- **Shareable address**: filters, sorting and page live in the query string, and back and forward work
- **Working menu**: the header lists categories, technologies, locations and companies from the data, with the number of offers
- **Saved offers**: kept in `localStorage`, with no account
- **Pagination**: navigate through pages of results
- **Sorting**: by date posted (newest / oldest)
- **Grid / List view**: toggle between display modes
- **Salary display**: dedicated salary presentation per offer
- **Dark theme**: emerald-cyan color palette
- **Responsive**: adapts to various screen sizes
- **Static export**: fully client-side, no server needed
- **Mock data**: 48 realistic job offers generated at build time

## Screenshots

| Home page | Job offers |
|---|---|
| ![The BitRecruit home page with the hero section and call to action](docs/screenshots/home.webp) | ![The job offers listing with filters, salary info and grid/list views](docs/screenshots/offers.webp) |

A dark-themed job board showing developer roles with filters, pagination, salary info, and grid/list views.

## Modules

| Module | Description | Stack |
| --- | --- | --- |
| **Filters** | Sidebar filter panel and dialog, and the line with the filters in force | `src/components/Filters`, `ActiveFilters` |
| **JobOffers** | Offer list, card, grid/list toggle, header controls and pagination | `src/components/JobOffers*`, `JobOffer`, `JobOfferSalary` |
| **Hero / Header** | Landing hero with CTA and the top navigation bar with its dropdowns | `src/components/Hero`, `src/components/Header` |
| **Providers** | Job offers context and the Mantine theme registry | `src/providers` |
| **Services** | Data access layer over the mock dataset | `src/services/jobOffersService.ts` |
| **Data** | Build-time mock generator producing 48 offers | `src/data/mockData.ts` |
| **Utils** | Offer helpers, saved offers, scrolling and focus, query-string handling, technology metadata, UUIDs | `src/utils` |

## Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="BitRecruit: a short scroll through the live site" width="80%">
</p>

## Technology Stack

### Frontend

- **Next.js 16**: React framework with the App Router
- **React 18**: UI library with Suspense
- **TypeScript 5**: Static type checking
- **Mantine 7**: UI components (Button, Modal, Pagination, etc.), with `@mantine/hooks`
- **Tailwind CSS 3**: Utility-first CSS framework
- **SCSS Modules**: Scoped component styles via `sass`
- **Tabler Icons** and **devicon** — Iconography and technology logos

### State & Data

- **React context**: State of the offers, the filters and the pages
- **Day.js**: Date formatting
- **query-string**: URL query parameter handling

### Infrastructure

- **GitHub Actions**: Automatic deployment to GitHub Pages on every push to `main`
- **GitHub Pages**: Static hosting on a custom domain via `public/CNAME`
- **Static export**: `output: "export"` with unoptimized images

## Getting Started

### Prerequisites

- **Node.js** >= 20.9
- **npm** >= 9.x (or yarn / pnpm)

### 1. Clone the Repository

```bash
git clone https://github.com/dawidolko/BitRecruit-Platform-NextJS.git
cd BitRecruit-Platform-NextJS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

Type check:

```bash
npm run typecheck
```

### Configuration

Copy [`.env.example`](.env.example) to `.env.local` if you want to point the service layer at a real backend:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | API URL for the job offers backend. The app runs on built-in mock data without it. |

## Accessibility

An accessibility panel in the corner of every page changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

## Project Structure

```
BitRecruit-Platform-NextJS/
├── .github/workflows/      # GitHub Pages deployment
├── docs/screenshots/       # README imagery
├── public/                 # CNAME, favicons, logos, background
└── src/
    ├── app/                # Next.js App Router (layout, page, loading, error, icons)
    ├── components/         # React components
    │   ├── ActiveFilters/      # Number of offers and the filters in force
    │   ├── Filters/            # Sidebar filter panel
    │   ├── Header/             # Top navigation bar
    │   ├── Hero/               # Hero section with CTA
    │   ├── JobOffer/           # Single job offer card
    │   ├── JobOffers/          # Job offers list
    │   ├── JobOffersGrid/      # Grid/list view toggle
    │   ├── JobOffersHeader/    # Sorting & layout controls
    │   ├── JobOfferSalary/     # Salary display
    │   └── JobOffersPagination/# Pagination
    ├── css/                # Global styles (SCSS)
    ├── data/               # Mock data generator
    ├── fonts/              # Local fonts
    ├── providers/          # Context providers (JobOffers, Query, Theme)
    ├── services/           # Service layer (data access)
    └── utils/              # Helper functions
```

## Deployment

The project uses **GitHub Actions** to automatically deploy to GitHub Pages on every push to `main`.

See: [.github/workflows/deploy.yml](.github/workflows/deploy.yml)

The site is served from a custom domain configured through [`public/CNAME`](public/CNAME).

## Support

If BitRecruit was useful to you, you can support further work through [GitHub Sponsors](https://github.com/sponsors/dawidolko) or [Buy Coffee](https://buycoffee.to/dawidolko).

## License

[MIT](LICENSE) © [Dawid Olko](https://dawidolko.pl). Fonts and other third-party material keep their own licences, listed in [CREDITS.md](CREDITS.md).

## Author

**Dawid Olko**, Fullstack / AI Developer

[Website](https://dawidolko.pl) · [Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
