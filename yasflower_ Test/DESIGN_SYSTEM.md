# DESIGN SYSTEM — Yasflower_

Source of truth for **visuals, components, responsive behaviour and motion**. Persian, RTL, **light mode only** (no dark theme, no toggle, no `prefers-color-scheme` rules; set `color-scheme: light`).

---

## 0. Design intent

**"A bright, well-kept flower boutique in the morning."** Premium and calm in structure; joyful and alive through flower photography, rose pink, leaf green and responsive motion.

- Flowers supply most of the colour. The interface frames them; it does not compete.
- Premium = generous space, consistent radii, precise alignment, great photos, smooth feedback.
- Happy = confident pink actions, green contrast moments, soft tinted surfaces, playful micro-interactions.

**Signature element — the Arch.** An arched-top frame (like a florist's window / a petal). Use it ONLY for: hero image, occasion tiles, order-success illustration, empty states. Never for product cards, buttons or forms. This is what makes the site recognisably Yasflower_.

---

## 1. Hard rules against an "AI-generated" look

NEVER:
- **Gradients** on backgrounds, buttons, text, borders, icons or badges. (Single exception: a flat-to-transparent dark scrim over a photo when text sits on it.)
- **Glow**: no coloured shadows, no neon, no blurred light spots, no `drop-shadow` halos. Shadows are neutral and soft, per §3.4.
- Glassmorphism, blobs, floating random shapes, sparkles, decorative patterns.
- Purple / indigo / neon accents or any hue outside the tokens.
- Emoji in the interface.
- Small "eyebrow" labels above every heading; one coloured word inside a headline.
- Three identical icon-title-text columns as filler.
- Every section built as the same centred block of rounded cards. Vary composition.
- Fade-up-on-scroll applied to every section.
- Invented slogans, statistics, urgency, ratings or trust badges.

---

## 2. Visual composition

- Alternate section surfaces: `--bg` → `--surface` → `--rose-50` → `--bg` → one `--leaf-700` band (max **one** solid green band per page, e.g. the custom-bouquet promo).
- Pink is for actions and highlights, roughly 10% of any screen. Do not paint large areas solid pink.
- Green is the counterpart: success, availability, "build your own" moments, secondary emphasis.
- Alignment is right-aligned (RTL start). Centre only the order-success and empty states.
- Vary layouts: asymmetric hero, occasion rail, product grid, split builder promo, compact info list.

---

## 3. Tokens

All values live as CSS variables in `src/styles/tokens.css` and are mapped into Tailwind. **No raw hex, px radius or shadow in components.**

If the supplied logo's pink differs from `--rose-600`, keep these accessible values for UI and tell the owner. Never recolour the logo.

### 3.1 Colour

```css
/* Rose — primary */
--rose-50:#FFF4F8;  --rose-100:#FDE7EF;  --rose-200:#FACDDD;  --rose-300:#F4A3C0;
--rose-500:#E2558A; --rose-600:#C92F68;  --rose-700:#A92456;

/* Leaf — secondary / contrast */
--leaf-50:#F2F8F4;  --leaf-100:#E5F2EA;  --leaf-300:#A9D3BA;
--leaf-600:#2E7A5A; --leaf-700:#1F5C45;  --leaf-800:#174634;

/* Neutrals (plum-tinted) */
--bg:#FFFFFF;       --surface:#FFF9FA;   --surface-2:#F8EFF2;
--border:#EFE0E5;   --border-strong:#DCC5CE;
--text:#2D1822;     --text-2:#6E5A63;    --text-3:#806B74;

/* Semantic */
--success:var(--leaf-700); --success-bg:var(--leaf-100);
--warning:#8A5A00;         --warning-bg:#FFF3D6;
--danger:#B42318;          --danger-bg:#FDECEA;
--star:#E8A317;            --overlay:rgba(45,24,34,.42);
```

Usage: primary button = `rose-600` + white; hover `rose-700`. `rose-500` is decorative only (never behind small white text). Discount badge = `rose-700` on `rose-100`. "Available" = leaf. Errors use `--danger` **plus icon and text**, so they are never confused with brand pink.

### 3.2 Spacing
4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.
Section vertical padding: 80–96 desktop, 40–56 mobile.

### 3.3 Radius — round and soft
```
--r-pill:999px   buttons, chips, search, steppers, badges
--r-xs:10px      checkboxes area, small thumbnails
--r-input:16px   inputs, selects, textarea (textarea 20px)
--r-card:24px    product cards, panels
--r-lg:32px      banners, modals, bottom-sheet top corners
--r-arch:999px 999px 24px 24px   signature arch
```
Nested rule: inner radius = outer radius − padding.

### 3.4 Elevation
```
--sh-0: none                                  (resting cards use a 1px border)
--sh-1: 0 4px 16px rgba(45,24,34,.06)         (sticky header, chips on photo)
--sh-2: 0 16px 40px -12px rgba(45,24,34,.16)  (card hover, popover)
--sh-3: 0 24px 64px -16px rgba(45,24,34,.24)  (modal, drawer)
```

### 3.5 Layout
Container max 1320px; side padding 32 desktop, 24 tablet, 16 mobile. 12 columns desktop. Breakpoints: 640, 768, 1024, 1280.
Z-index: header 30, bottom nav 30, sticky action bar 35, popover 40, overlay 50, drawer/modal 60, toast 70.

---

## 4. Typography

### 4.1 Families
- **Persian: YekanBakh**, supplied by the owner in `font/YEKANBAKH/` at the project root. Inspect the files, load with `next/font/local` (prefer variable/woff2), `display: swap`. Never substitute another Persian font silently.
- **Latin: Outfit** (Google Font), self-hosted through `@fontsource-variable/outfit` (no runtime request to Google). For Latin words, the `Yasflower_` text mentions, codes.
- Stack: `"YekanBakh", "Outfit Variable", system-ui, sans-serif`. If YekanBakh contains Latin glyphs, give Outfit a `unicode-range` face placed first so Latin text really uses it.

### 4.2 Scale (size / line-height / weight)
| Token | Desktop | Mobile | Weight |
|---|---|---|---|
| display | 52/1.35 | 32/1.45 | 800 |
| h1 | 36/1.45 | 26/1.5 | 800 |
| h2 | 28/1.5 | 21/1.55 | 700 |
| h3 | 20/1.6 | 17/1.6 | 700 |
| body | 16/1.9 | 15/1.9 | 400 |
| small | 14/1.8 | 13/1.8 | 400–500 |
| caption | 12/1.7 | 12/1.7 | 500 |

Never add `letter-spacing` to Persian text. Never use font size below 12px. Inputs are ≥16px on mobile (prevents iOS zoom).

### 4.3 Numbers, money, dates
Persian digits in UI via shared formatters only. Price: `۱٬۲۵۰٬۰۰۰ تومان` with the number bold and «تومان» smaller. Jalali dates. Phone numbers, order IDs, Latin text inside `<bdi dir="ltr">`. Use tabular figures for totals if the font supports it.

---

## 5. Icons, logo, images

- **Icons: `lucide-react` only** (`pnpm add lucide-react`). Stroke 1.75; sizes 16/20/24. Mirror only directional icons (arrows, chevrons). If an icon truly does not exist (e.g. social brands, teddy bear), use one SVG in the same stroke style inside `components/ui/icons/`, and report it.
- **Logo:** the supplied asset, original ratio, never recoloured or redrawn. Until supplied: a plain text `Yasflower_` placeholder.
- **Images:** ratios — product card 4:5, PDP 4:5, occasion 3:4 (arch), banner 16:7 desktop / 4:5 mobile. `next/image` with `sizes`; reserved ratio; `object-fit: cover`; fallback placeholder.
- **Generated demo images (Nano Banana):** allowed for hero, occasions, products, cards, plush, wrapping swatches. One art direction for all: *natural soft daylight from one side, plain pale blush or off-white studio backdrop, realistic petals and stems, centred subject with margin, no text, no logo, no hands unless required, no glow, no gradient backdrop*. Green props are welcome. The image must match the product's colour, stem count and wrapping. Save as WebP in `public/images/demo/`, mark as demo. Never copy images from other shops.

---

## 6. Consistency contract (MOST IMPORTANT)

1. Every repeated UI element exists **once** as a shared component. Pages compose; they never restyle.
2. Before creating a component, read `docs/COMPONENTS.md`. After creating one, register it (name, path, variants, where used).
3. Differences only through declared `variant` / `size` props. No page-level CSS overrides, no copy-paste forks.
4. Exactly one of each: `StoreHeader`, `MobileHeader`, `MobileBottomNav`, `Footer`, `Button`, `IconButton`, `ProductCard`, `FlowerCard`, `PriceBlock`, `Badge`, `ColorSwatchGroup`, `QuantityStepper`, `SectionHeader`, `ProductRail`, `ProductGrid`, `BouquetSummary`, `CartGroup`, `OrderSummary`, `StatusTimeline`, `Sheet`, `Modal`, `Toast`, `EmptyState`, `Skeleton`.
5. Same content type = same component on every page (home, listing, search, related, wishlist).
6. A visual fix is made in the shared component or token, never on one page.

---

## 7. Buttons — lively, tactile, pill-shaped

| Variant | Look | Use |
|---|---|---|
| primary | `rose-600` fill, white | main action, one per area |
| secondary | `leaf-700` fill, white | "ساخت دسته‌گل اختصاصی", confirm-type moments |
| soft | `rose-100` fill, `rose-700` text | add to cart on cards, repeat actions |
| outline | white, 1.5px `border-strong` | neutral alternative |
| ghost | text only, `rose-50` on hover | tertiary |
| danger | `danger` | destructive |

Sizes: sm 36px (desktop/admin only), md 44px, lg 52px. Horizontal padding ≥ 20. Weight 700. Icon 20px with 8px gap.

States and motion:
- **Hover** (fine pointers only): colour deepens; a darker flat fill wipes in from the right (RTL) via `transform: scaleX` in 320ms; the icon moves 3px in its direction.
- **Active:** `scale(.97)`, 100ms.
- **Focus-visible:** 2px `leaf-600` outline, 2px offset.
- **Loading:** spinner replaces icon; width does not jump.
- **Success** (add to cart): label morphs to check + «اضافه شد» for 1.5s, then returns.
- **Disabled:** `surface-2`, `text-3`, no motion, reason shown nearby when useful.

---

## 8. Forms and controls
- Label above field; 48px height; `r-input`; focus = `rose-600` border + 3px `rose-100` ring (flat, not glow).
- Error: red border, icon, message under field. Optional fields say «(اختیاری)».
- **Chips:** pill; selected = `rose-600` border, `rose-50` fill, check icon.
- **ColorSwatchGroup:** circle 32px inside a 44px hit area **with the colour name visible**; selected ring; unavailable = diagonal line + «ناموجود».
- **QuantityStepper:** pill, 44px buttons, number rolls vertically on change (220ms), respects min/max and explains the limit.

---

## 9. ProductCard — the heart of the store

One component, variants by product type: `ready`, `plush`, `card`; plus `FlowerCard` for stems (different action model, same shell and tokens). Layout modes: `grid`, `rail`, `compact` (cart suggestions).

### 9.1 Anatomy
White card, 1px `border`, `r-card`, 8px inner padding, image radius 16.
1. Image 4:5.
2. On image: one badge (top-right); on desktop (`≥1024px`, fine pointer), wishlist `IconButton` (top-left, 44px) — hidden at rest unless saved, and omitted completely on mobile/touch cards (users save from the PDP).
3. Title, 2 lines, fixed height (admin-capped at 52 characters per §15).
4. One meta line (ready: main flowers · plush: size · card: occasion).
5. `PriceBlock` (number + «تومان» stay unbroken on one line) + round add button.

Every card in a row has equal height. No price jumping.

### 9.2 Desktop hover (only `@media (hover:hover) and (pointer:fine)`)
Orchestrated, 420ms, `--ease-out`:
1. Card lifts 6px; `--sh-2` fades in.
2. Image scales to 1.06 and crossfades to the second photo (if any).
3. A solid white **info tray** slides up over the lower image (radius 16), content staggering 40ms:
   - ready: flower colour dots **with names**, approximate stems/size, preparation time;
   - plush: size, material, availability;
   - card: the predefined message preview, occasion.
4. Round add button expands into a labelled pill «افزودن به سبد».
5. Wishlist heart button is hidden at rest (`opacity: 0`, unless already saved) and smoothly glides in on card `:hover` or `:focus-within`; when saved (`.is-wishlisted`), it remains visible.

Show only real data; if a field is missing, omit it. No layout shift: the card's outer size never changes. The same tray and actions appear on **keyboard focus-within**. Mouse-leave reverses smoothly.

`FlowerCard` hover: the flower head tilts ~2° and zooms; colour swatches rise into view; hovering a swatch crossfades the photo to that colour; price per stem stays visible. When stems are already added on desktop, give the `QuantityStepper` a dedicated non-overflowing row/slot so it never clips card bounds.

**Compact cards (`layout="compact"`):** share the same smooth boutique hover and `:focus-within` feedback on fine pointers — gentle 3px lift, `--sh-2`, `--border-strong`, `1.06` thumbnail zoom, and rose-600 activation on the `+` button (`scale(.99)` on press).

### 9.3 Mobile card (designed separately, not shrunk)
- **Never squish mobile product cards into cramped sub-220px 2-column boxes** where titles, prices, or steppers break.
- Curated sections use comfortable full-bleed horizontal scroll rails (`~248px` cards on phones, `264px` on tablet, `.bleed-scroll-x`) so ~1.4 cards peek cleanly across the screen edge.
- Filterable listing grids use spacious single-column cards on narrow phones and enter 2 columns only at `≥520px` (ensuring comfortable card widths), 3 columns on tablet (`≥768px`), and 4 columns on desktop (`≥1024px`).
- No hover content and **no wishlist heart button** on mobile/touch cards (users save from the PDP). Essential info is always visible: image, title, one meta line, unbroken price, 44px add button. Press feedback: `scale(.98)`.
- Extra detail: tap opens the product page. Optional `QuickViewSheet` from the add button when a choice is required.
- Mobile `FlowerCard`: do **not** render cramped interactive colour swatches or an inline 3-button stepper beside the price. Show a clean, non-interactive colour summary (static dots + readable Persian colour count/label) and a single crisp 44px add button (with compact count badge if added); colour and stem-quantity selection happens on the PDP or the dedicated custom bouquet builder.
- Rails: native scroll-snap, full-bleed edge-to-edge scrolling via `.bleed-scroll-x`.

### 9.4 States
Loading skeleton (same dimensions), out of stock (image 60% opacity + «ناموجود», add disabled), limited stock, discount, long title, no image, already in cart.

---

## 10. Other key components
- **SectionHeader:** h2 at start, "مشاهده همه" ghost at end. No eyebrow text.
- **ProductRail:** native CSS scroll-snap; full-bleed edge-to-edge scroll on mobile/tablet via `.bleed-scroll-x` (`~248px` mobile / `264px` tablet cards); round RTL arrow buttons on desktop only. On desktop when overflowing, peeks ~30% of the next card (`4.32` visible at `≥1280px` peeking the 5th card, `3.32` at `1024–1279px` peeking the 4th card) using the same single fluid `ProductCard`/`FlowerCard` component (no duplicate card fork), with vertical padding so desktop hover lift and `--sh-2` never clip.
- **BouquetSummary:** grouped lines (swatch, name, colour, stems, unit price, subtotal), wrapping row attached to its group, total with number-roll. Desktop: sticky side panel. Mobile: bottom bar (stem count + total + «ادامه») that expands to a sheet.
- **WrappingOptionCard:** swatch photo, name, «+ قیمت», check mark; «بدون کاغذ و روبان» is a real first option.
- **CartGroup:** one bordered container per custom bouquet, leaf-50 header, nested lines, edit/remove.
- **StatusTimeline:** vertical; done = leaf check, current = rose ring with one gentle pulse (not looping), next = grey. Cancelled / attention states have own icon and text.
- **EmptyState:** arch illustration, one sentence, one action.
- **Toast:** bottom-centre on mobile (above nav), bottom-left on desktop.

---

## 11. Header, navigation, footer

**Desktop:** Zero top announcement/utility strip. Pure white two-tier header (`bg-bg`):
1. **Tier 1 (sticky):** rose `Yasflower_` logo (`yasflower-logo-rose.webp`), inline search pill (`bg-surface`) opening an **anchored downward search dropdown** (`Ctrl+K`, never a centered modal), account link, and soft rose cart pill with `rose-600` count badge. Compacts `72px→64px` with `--sh-1` on scroll.
2. **Tier 2 (scroll-away, NOT sticky):** crisp white navigation ribbon (`48px`, `border-b border-border`) with shop links + divider + info links (`راهنمای ارسال`, `درباره ما`, `تماس با ما`) at full parity with mobile, plus dedicated `/builder` leaf pill at end. Only Tier 1 remains pinned while scrolling.

**Mobile:** Zero top announcement strip. Pure white sticky header `64px` (`bg-bg`: tactile circular surface menu button, centred rose logo, tactile circular search toggle opening a **compact downward search dropdown** capped at `min(60dvh,420px)` with `maxFeatured=2`/`maxFiltered=4`). Menu = clean side sheet with a calm `surface` brand/builder card and grouped shop/account/info sections (no bottom contact box clutter). **Bottom nav:** elevated **Floating Botanical Dock** (`rounded-[28px]`, `bg-bg`, `--sh-3`, active `rose-50` pill capsules w/ dot, sculpted white-collared raised `leaf-700` «ساخت دسته‌گل» medallion) above `safe-area-inset-bottom`: خانه، دسته‌گل‌ها، **ساخت دسته‌گل**، سبد خرید، حساب من. Hide the bottom dock on builder, checkout and PDP where a sticky action bar replaces it. Never stack two bottom bars.

**Footer:** Compact **forest-green (`leaf-700`)** surface with crisp white logo (`yasflower-logo-light.webp`), real Bukan contact details, 3 link columns (native `<details>` accordions on mobile), reserved trust-seal slots (`اینماد`, `ساماندهی`, honestly marked «در حال دریافت»), and a compact single-row social-media strip (`اینستاگرام`, `تلگرام`, `واتساپ`, «به‌زودی») directly **underneath** the trust seals.

---

## 12. Page patterns and mobile adaptation

| Page | Desktop | Mobile (re-composed) |
|---|---|---|
| Hero | split: text + two CTAs / large arch photo | photo first (4:5, arch), short headline, two stacked full-width CTAs |
| Occasions | 5–6 arch tiles in a row | horizontal rail |
| Listing | collapsible accordion filter side panel (first open by default) + dynamic RTL `RangeSlider` + inline pill switches + 2–3-col grid | unified sticky twin-pill bar (`فیلترها` + `مرتب‌سازی` + count) opening bottom sheets + borderless horizontal `ProductListRow` rows with hairline dividers (`<768px`) |
| PDP | gallery right, sticky buy panel left | swipe gallery, sticky price + add bar, accordions |
| Builder | stepper + flower grid + sticky summary | one step per screen, compact progress, bottom summary bar |
| Cart | list + sticky summary | stacked groups + sticky checkout bar |
| Checkout | 2 columns | single column, sectioned |
| Account | side menu + content | menu list → sub-pages with back button |
| Admin | sidebar + tables | drawer menu + record cards |

Mobile may reorder, merge, hide or add sections when it serves the user. Simply narrowing the desktop layout is a defect.
Required: works at 320px, targets ≥44px, `env(safe-area-inset-*)`, `100dvh`, no horizontal page scroll, sticky bars never cover inputs when the keyboard is open.

**Mobile Full-Bleed Horizontal Scroll Rule:** ALL horizontally scrollable sections on mobile and tablet (`<1024px`) — product rails, occasion rails, category/filter chip bars, and tag strips — MUST break edge-to-edge across the full viewport width using `.bleed-scroll-x` (synced with `.container-store` side padding: `16px` on `<768px`, `24px` on `768–1023px`, reset to `0` at `≥1024px`, with matching `padding-inline` and `scroll-padding-inline`) so there are zero left/right gutter walls clipping the scroll area.

---

## 13. Motion — smooth, expressive, purposeful

```css
--dur-1:120ms; --dur-2:220ms; --dur-3:360ms; --dur-4:600ms;
--ease-out:cubic-bezier(.22,1,.36,1);
--ease-in-out:cubic-bezier(.65,0,.35,1);
--ease-spring:cubic-bezier(.34,1.4,.64,1);  /* small elements only */
```

| Moment | Motion |
|---|---|
| Hero (first load only) | arch photo reveals by `clip-path`, headline and CTAs follow; total < 900ms |
| Product / flower card | §9.2 |
| Occasion tile hover | photo zooms inside fixed arch, label lifts |
| Add to cart | thumbnail flies to cart icon (600ms), count pops |
| Wishlist | heart fills, 5 small flat petals burst once |
| Builder add flower | thumbnail travels into the summary; new row expands; total rolls |
| Wrapping choice | preview photo crossfades |
| Step change | slide in the RTL direction of progress |
| Sheet / drawer | spring-like slide; mobile sheets drag to close |
| Modal / popover | fade + scale .97→1 |
| Accordion, filter chips | height / layout transition |
| Order success | arch draws, check appears, once |

Rules:
- Animate `transform`, `opacity`, `clip-path`; no `transition: all`.
- CSS first. `motion` (Framer Motion successor) with `LazyMotion` is allowed only for flying thumbnails, layout changes in the summary and draggable sheets.
- No infinite decorative loops, no parallax, no scroll-jacking, no per-section scroll reveals.
- Motion never delays a tap. `prefers-reduced-motion`: remove movement, keep short opacity changes.
- Admin uses only quiet motion (no flying or bursts).

---

## 14. Admin visual pattern
Same tokens, calmer and denser: white surfaces, `r-card` 16px, sm/md buttons, leaf for success states, pink for primary action only. Grouped sidebar, sticky save bar on forms, unsaved-changes warning, `FieldHelp` (info icon → popover desktop / sheet touch), tables become record cards on mobile.

---

## 15. Accessibility and edge cases
WCAG 2.2 AA; visible focus; semantic elements; focus trap in dialogs; alt text; colour never alone.
Every component must survive: max-length Persian or mixed title, 8+ colours, no image, no price discount, huge price, out of stock, empty, loading, error, 320px width.
Catalog copy limits are enforced at the admin/config level (`businessConfig.catalogLimits`): product titles max **52 characters**, short descriptions max **120**, flower colour names max **24**, wrapping set names max **40** — keeping cards and PDP headings crisp and legible without brutal truncation.

---

## 16. Persian UI copy
Warm, plain, polite plural. «ی» / «ک» Persian, correct نیم‌فاصله. One label per action everywhere: «افزودن به سبد خرید»، «ساخت دسته‌گل اختصاصی»، «ثبت سفارش»، «پیگیری سفارش»، «توضیحات سفارش (اختیاری)». Keep product titles within the admin-enforced **52-character** limit so 2-line cards and headings read naturally. Errors say what happened and how to fix it. No exaggerated marketing language.
