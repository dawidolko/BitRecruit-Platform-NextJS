# Changelog

## 2.0.0 - 2026-12-24

The site is built anew. The old version was one page with filters.

### Added

- A home page with a living board: pick skills and the offers move between "you have it all", "one skill away" and "two skills away"
- Offer list with search suggestions, filters with counts, a preview next to the list, a filter sheet on the phone and an address that can be shared
- A page for every sample offer with the match, an estimate of take-home pay and similar offers
- Comparison of two offers, an application tracker with drag and keyboard moves, backup and import, and a calculator of B2B against an employment contract for 2026
- Pages about 12 technologies and 10 roles, and four guides
- Polish version of everything, light and dark theme, work without a connection
- Sitemap, robots, llms.txt, structured data and a share picture for every page, described in `docs/seo.md`
- Unit tests, a check of the built export and a browser check

### Changed

- Next.js 13 to 16, React 18 to 19
- Sample dates are counted back from today, so offers no longer look a year old
- All pay ranges are in PLN and split into B2B and employment
- The build in GitHub Actions uses Node 24 and runs the checks before a deployment

### Removed

- Mantine, Tailwind, Sass, Zustand, React Query, Day.js, query-string, country flags and the font of icons
- Fonts loaded during the build from Google
- The `NEXT_PUBLIC_API_URL` setting, which had no server behind it
