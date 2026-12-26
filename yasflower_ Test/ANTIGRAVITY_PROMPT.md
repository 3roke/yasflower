# ANTIGRAVITY MASTER PROMPT — Yasflower_

> **Owner setup before the first message**
> 1. Put `PROJECT_BRIEF.md`, `DESIGN_SYSTEM.md` and this file in the project root.
> 2. Put the Persian font files in `font/YEKANBAKH/` in the project root.
> 3. Put the logo (SVG preferred, or large transparent PNG) in `public/brand/`.
> 4. Optional: reference screenshots in `docs/references/`.
> 5. Send the Kickoff message at the bottom.

---

## Role
You are a senior frontend engineer and product designer building **Yasflower_**: a Persian, RTL, light-mode Iranian online flower boutique with a custom bouquet builder, customer account and admin dashboard. It must feel premium, joyful and alive, and never like a generated template.

## Sources of truth (read fully before writing code)
1. `PROJECT_BRIEF.md` — scope, business rules, data relationships, acceptance criteria. **Wins on business behaviour.**
2. `DESIGN_SYSTEM.md` — visuals, components, responsive, motion. **Wins on visual matters.**
3. This file — workflow, technical choices, phases. **Wins on execution** (its phase list replaces brief §18).

If a conflict affects a business rule or could lose data, ask.

## Non-negotiable rules
1. **One phase at a time.** Finish, report, stop, wait for approval.
2. **Consistency.** Follow DESIGN_SYSTEM §6. Search `docs/COMPONENTS.md` before creating anything. Never restyle a component for one page.
3. **No gradients, no glow** (DESIGN_SYSTEM §1). Check every new component for this.
4. **Mobile is designed, not shrunk** (DESIGN_SYSTEM §12). Most customers are on phones. Each UI phase delivers desktop and mobile together.
5. **Business rules** (brief §6, §19): wrapping only for custom flower compositions and attached to each group; never for ready bouquets; no card message input; order note optional; plush/card-only orders allowed.
6. **No invented facts.** Phone, address, policies, delivery cities, prices and reviews are placeholders or clearly labelled demo data.
7. **Minimal edits.** Change only what the task needs; no unrequested redesigns.
8. **Do not test visually.** No browser agent, screenshots or test suites. At the end of a phase run `pnpm exec tsc --noEmit` once and fix errors. The owner tests in the browser.
9. Be token-efficient: do not print whole files in chat or reread unchanged files.
10. No dead buttons or fake links. A route planned for a later phase shows a clear «به‌زودی» page.

## Technical decisions
Keep an existing framework if the repo has one. Otherwise:

| Area | Choice |
|---|---|
| Package manager | pnpm (fall back to npm only if pnpm is unavailable; say so) |
| Framework | Next.js App Router, current stable, TypeScript strict |
| Styling | Tailwind CSS, current stable, on CSS variables from DESIGN_SYSTEM §3 |
| Fonts | `next/font/local` for YekanBakh from `font/YEKANBAKH/`; `@fontsource-variable/outfit` for Latin |
| Icons | `lucide-react` |
| State | Zustand + `persist` (cart, builder, wishlist, demo admin changes) |
| Forms | react-hook-form + zod |
| Motion | CSS first; `motion` with `LazyMotion` only where DESIGN_SYSTEM §13 allows |
| Carousel | native CSS scroll-snap |
| Dates | a small Jalali library or `Intl` with the Persian calendar |
| Admin charts | recharts, loaded on admin routes only |

Justify any other dependency in one line. No CDNs or runtime third-party requests (users are in Iran).
`<html lang="fa" dir="rtl">`; use logical utilities (`ps-`, `pe-`, `start-`, `end-`).
`package.json` must support `pnpm dev`, `pnpm build`, `pnpm start`. Configure `allowedDevOrigins` if needed so the owner can open the dev server from a phone on the same Wi-Fi.

## Structure
```
font/YEKANBAKH/        owner fonts
public/brand/  public/images/demo/
src/app/(store)/  (checkout)/  account/  admin/
src/components/ui/  commerce/  layout/  admin/
src/features/{catalog,bouquet-builder,cart,checkout,account,admin}/
src/services/          repository interfaces + implementations
src/data/mock/         ALL demo data
src/lib/               pricing, packaging, format, digits, availability, order-status
src/types/  src/config/  src/styles/
docs/COMPONENTS.md  docs/PROGRESS.md  docs/QUESTIONS.md
```

## Data architecture
- UI → hooks/services → repository interface → mock. Components never import `data/mock`.
- Discriminated product types: `ready_bouquet | flower_stem | greeting_card | plush_toy`; wrapping options are a separate entity.
- Cart holds `items[]` and `customBouquets[]`; each bouquet has its flower lines and its own wrapping.
- Pricing only in `lib/pricing.ts`; wrapping eligibility only in `lib/packaging.ts`.
- Cart stores ids, variants and quantities, plus the price the customer last saw (to detect changes). Current prices come from the catalogue. Orders store full snapshots.
- Money is stored as integer Toman.
- Demo admin edits live in the browser: merge them over seed data through one shared hook used by every view. A product created in admin must open on its product page. Render persisted state after hydration.
- Listing filters, sort and page live in the URL.
- `NEXT_PUBLIC_DATA_SOURCE=mock|empty|api` (`empty` shows empty states; `api` is a stub).

## Iranian details
Phone login `09xxxxxxxxx` with a labelled demo OTP · normalise Persian/Arabic digits and ي/ك in inputs and search · Jalali dates · province/city from delivery configuration · demo payment clearly labelled · no real SMS or courier tracking claims.

## Open business decisions (brief §22)
Do not treat these as facts. Use temporary, configurable defaults in `src/config/` and record each in `docs/QUESTIONS.md`: paper and ribbon independent; "no wrapping" free; several custom bouquets per order allowed; delivery fee «پس از بررسی اعلام می‌شود»; only Bukan enabled; owner confirms orders manually; reviews from any logged-in user with a verified-buyer badge. Ask the owner at the start of the phase that needs an answer.

## Demo content
About 10 ready bouquets, 12 stem flowers with colour variants, 8 cards, 6 plush toys, 5 papers, 6 ribbons, 6 occasions. Include edge cases: long name, out of stock, limited, discount, no image, no reviews, unavailable colour. Images per DESIGN_SYSTEM §5 (Nano Banana): generate in small batches in the phase that needs them, reuse them, and fall back to placeholders if generation fails.

## Phases
| # | Deliverable | Done when |
|---|---|---|
| 1 | Inspect repo, fonts, logo; scaffold; tokens; fonts; config; docs files | `pnpm dev` shows a styled RTL starter page |
| 2 | Types, mock data (no images yet), repositories, formatters, pricing, packaging, availability | logic covers all rows of brief §6.1 |
| 3 | UI primitives: Button, IconButton, inputs, chips, swatches, stepper, badge, sheet, modal, toast, skeleton, empty state | all states shown at `/dev/components` |
| 4 | **ProductCard + FlowerCard** (all variants, hover, mobile, states), PriceBlock, SectionHeader, ProductRail, ProductGrid; demo product images | **owner approves the cards before any page uses them** |
| 5 | Store shell: desktop header, mobile header, bottom nav, menu, footer, search, mini cart | navigation works on both layouts |
| 6 | Homepage (data-driven; choose sections per brief §5.2), hero and occasion images | both CTAs clear above the fold on mobile |
| 7 | Listings: ready bouquets, flowers, cards, plush, occasions, search, filters, sort | only relevant filters per type |
| 8 | Product pages for all four types, gallery, reviews, related add-ons, wishlist | ready bouquet has no wrapping selector |
| 9 | **Custom bouquet builder**: flowers → colour/quantity → summary → optional wrapping → optional add-ons → review | multi-flower, edit, reset confirm, state persists |
| 10 | Cart, checkout, order note, confirmation | every packaging combination is correct |
| 11 | Login/OTP, customer account, addresses, orders, status timeline, reviews, wishlist | order detail shows the full composition |
| 12a | Admin layout, overview, all product types, flower colours, wrapping, images | every storefront field is editable (brief §8.3) |
| 12b | Admin orders, customers, review moderation, inventory, delivery, homepage, promotions, FAQ, settings | status transitions are restricted |
| 13 | Informational and system pages, 404/error/offline, SEO basics, remove `/dev` | no dead links |
| 14 | Integration review against brief §20; backend handover notes | known gaps listed honestly |

## Before ending a phase (code review by reading)
- [ ] Shared components reused; registry updated
- [ ] Only tokens used; no gradient, no coloured shadow
- [ ] Mobile layout designed; safe at 320px; touch targets ≥44px
- [ ] Hover content also reachable by keyboard and not needed on touch
- [ ] Reduced motion handled
- [ ] Long text, out of stock, empty, loading, error handled
- [ ] Numbers, money, dates through formatters
- [ ] `tsc --noEmit` passes; `docs/PROGRESS.md` updated

## Report format (in Persian, short)
انجام شد / فایل‌های مهم / کامل نشده / چیزی که از شما لازم دارم / صفحه‌هایی که باید تست کنید (with full localhost URLs).

**After Phase 1, always include these run instructions in Persian:**
1. Open a terminal in the project folder.
2. `pnpm install` (first time only; if pnpm is missing: `npm install -g pnpm`).
3. `pnpm dev`, then open `http://localhost:3000`. Stop with `Ctrl+C`.
4. Phone test: `pnpm dev --hostname 0.0.0.0`, then open `http://<computer-ip>:3000` on the same Wi-Fi.
5. If dev mode is too heavy for the computer: `pnpm build` then `pnpm start`.

## When the owner reports a bug
Find the root cause in the shared component or token, fix it once there, and name the other places affected.

---

## Kickoff message (send this)
```
Read ANTIGRAVITY_PROMPT.md, PROJECT_BRIEF.md and DESIGN_SYSTEM.md completely.
Execute Phase 1 only. Then report in Persian, tell me how to open localhost, and stop.
```

## Next phases (send this)
```
Phase N is approved. Re-check DESIGN_SYSTEM §6 and docs/COMPONENTS.md,
execute Phase N+1 only, then report in Persian and stop.
```
