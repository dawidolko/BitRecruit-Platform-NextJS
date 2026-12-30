# Changelog

What changed for the people who use the project. Versions follow [SemVer](https://semver.org).

## Unreleased

- The share pictures carry the new dawidolko.pl logo.

## 2.1.0 (2026-12-26)

The whole menu works, offers can be saved, and a filtered list has its own address.

- Every entry of the menu now works: categories, technologies, locations and companies come from the offers, show how many there are, and open the matching list. "Remote" shows the remote offers.
- New filters: work mode, location and company, in the panel, in the "All filters" dialog and in the address. Above a filtered list stand the number of offers and the filters in force, each with a button to remove it.
- Back and forward in the browser move between filtered lists.
- Offers can be saved with a button on the card and are kept on the device. "Saved" and "All offers" replace "Sign In" and "Post a job", which did nothing.
- The menu works from the keyboard and by touch, and closes after a choice.
- Offer cards show the city instead of "PL" on every offer, and offers without an office say "Remote".
- Seven invented company names that turned out to belong to real firms are replaced with made-up ones. The names of real firms, the company types and the blog card are gone from the menu.
- The title and the first sentence say "Poland and Europe", because more than half of the offers with an office are abroad.
- Shared links have a new picture: the page itself above a band with the logo, the name and the address.
- An opened address of a filtered list no longer draws a blue frame around the offers, and the filter panel on a phone has one bottom edge instead of two.
- Offer cards no longer look like links, since the sample offers have no pages of their own; "Employer dashboard", which opened nothing, is gone, and "Explore offers" goes to the offers.

## 2.0.2 (2026-12-25)

Offers come first on a phone.

- On a phone the offers stand before the filters.
- A clearer title and description of the page, and dates without a stale year.
- Next.js 16.4.6.

## 2.0.1 (2026-12-24)

This release describes BitRecruit as it is published now.

Version 2.0.0 tried a new design. The application has gone back to the look and the features it had before, and those are the ones the README and the wiki describe. The code of 2.0.0 stays available under its tag.

### What is in it

- 48 sample job offers, generated when the site is built
- Filters by technology, category, seniority and salary, kept in the address
- Sorting by date, pages of results, grid and list view
- Next.js 13, React 18, Mantine 7 and Tailwind CSS 3, exported as a static site

### Links

- Live site: https://bitrecruit.dawidolko.pl
- Documentation: https://github.com/dawidolko/BitRecruit-Platform-NextJS/wiki

## 2.0.0 (2026-12-24)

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

## 1.1 (2026-12-07)

BitRecruit becomes an installable app with support links, and gets an accessibility panel, SEO metadata and a security update of Next.js.

### Highlights
- Installable PWA: web manifest, maskable icons, a network-first service worker and an install button.
- Support links: GitHub Sponsors and Buy Coffee, a navbar support entry and a floating support button.
- Accessibility panel, skip link, landmarks and a footer.
- Canonical URL, Open Graph tags, structured data, robots.txt and a sitemap.
- Next.js upgraded to 16.4.2 to clear critical advisories.

### Added
- Web app manifest, service worker and install button.
- Support block with GitHub Sponsors and Buy Coffee, a navbar support entry and the floating support button.
- Accessibility panel.
- Canonical URL, Open Graph tags and structured data; robots.txt and a sitemap.
- Scroll to top from the logo and the Home link.

### Changed
- The offer list is prerendered and the site meets the shared quality standard.
- The commercial heading font is replaced with Figtree.
- GitHub Pages actions updated and Node bumped to 22.
- README unified with screenshots and a demo; code comments translated to English.

### Fixed
- Next.js upgraded to 16.4.2 and transitive dependencies patched.
- The filter dialog closes on apply, and the filter groups render inside the all-filters dialog.
- Category filters expand, with a skip link, main landmark and footer added.
- Mantine theme tokens moved out of `body`.
- Site fonts and transitions stay out of the accessibility panel.

**Live demo:** https://bitrecruit.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/BitRecruit-Platform-NextJS/compare/ver1.0...ver1.1

## 1.0 (2026-03-01)

First release of BitRecruit, a recruitment platform built with Next.js that connects tech candidates with companies.

### Highlights
- Job offers with a context provider and related services.
- Responsive interface for browsing offers.
- Published on GitHub Pages.

### Added
- Job offers context provider and services.
- GitHub Pages configuration.
- GitHub Sponsors link.

**Live demo:** https://bitrecruit.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/BitRecruit-Platform-NextJS/commits/ver1.0
