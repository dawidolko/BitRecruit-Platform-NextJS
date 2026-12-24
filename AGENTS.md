# AGENTS.md

Guide for agents working on BitRecruit. Keep it short and change it together with the code.

## What this project is

A demonstration IT job board: a static Next.js 16 site (App Router, React 19, TypeScript, plain CSS) with invented offers and tools that really work. Read [README.md](README.md) first for the features, the structure and the commands.

## Rules that are easy to break

- **Everything is an example.** Offers, companies and amounts are invented and the page says so. Never add `JobPosting` data, reviews, user counts or market statistics.
- **Two languages in step.** Every text exists in `en` and `pl`; `tests/content.test.ts` fails when one side lacks a part. Code, comments and commits are in English.
- **Addresses come from `src/lib/routes.ts`.** Do not write a path by hand. A changed address needs a redirect page.
- **Offers have an age (`days`), not a date,** so the board never goes stale.
- **Nothing leaves the browser.** No requests to other servers, no analytics; the policy in `src/app/shell.tsx` blocks them.
- **The rates of the calculator** are in `src/lib/pay.ts`, with the year. Change the notes on the calculator page together with them.

## Look

- The controls are in `src/components/ui`. Use them; do not style a new button or field on a page.
- Colours are the variables in `src/app/globals.css`, designed for both themes. Yellow marks one thing on a screen, green means "you have it", pink means "missing".
- The row of small squares counts required skills. It is not decoration.
- Controls are 32, 36, 40 or 44 px high and at least 44 px on a touch screen.

## Comments

One header comment per file says what the file is for. Other comments explain why: the constraint, the trade-off or the failure behind the code. Delete a comment that repeats the code.

## Accessibility

- Focus stays visible on everything that can be pressed, and every action works from the keyboard.
- One `h1` per page and no skipped heading levels.
- Decorative icons are `aria-hidden`; an icon button has a label.
- Errors use `role="alert"`; `prefers-reduced-motion` switches movement off.

## Before finishing

- [ ] `npm run verify` passes (types, lint, tests, build, export check).
- [ ] `npm run test:browser` passes after a change of the interface.
- [ ] Both themes, both languages and a 360 px wide phone were looked at.
- [ ] `npm run images` was run when the look of a pictured part changed.
