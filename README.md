# morrow.

**MORROW — Independent Specialty Coffee & Creative Space.**
*A place between moments.*

A one-page brand website for MORROW, a **fictional** specialty coffee shop and creative space, built as a portfolio project. The look is warm and friendly, built from rounded cards and pill buttons on a forest/linen/terracotta palette. Copy is written in a casual **mix of Indonesian and English**, the way a local café in Serang would actually talk.

> **Demonstration data.** MORROW does not exist. The address, opening hours, phone/WhatsApp number, Instagram account, menu prices and journal articles are all placeholder content. The site says this in the Visit section, the menu card, the articles and the footer. Replace everything in `src/config/site.ts` before using this for a real business.

---

## Brand identity

| | |
|---|---|
| Tagline | A place between moments. |
| Statement | Coffee, culture, and everything in between. |
| Personality | Editorial, thoughtful, relaxed, independent, understated |
| Wordmark | Lowercase `morrow.` set in Instrument Serif, with the full stop as a terracotta dot (`src/components/Wordmark.tsx`) |

**Palette** (Tailwind tokens in `src/styles/global.css`)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F3F0E7` | Main background |
| `forest` | `#343C32` | Primary text, buttons, dark sections |
| `sage` | `#78806B` | Large italic display text and accents only (fails AA contrast at small sizes) |
| `moss` | `#5A6150` | Small muted text: a darker sage that passes WCAG AA on paper and linen |
| `stone` | `#B8B6A4` | Secondary text on dark sections |
| `linen` | `#DDD9CC` | Alternate section background |
| `charcoal` | `#252923` | Body text, footer, lightbox |
| `clay` | `#A84B26` | **Accent, the second ink.** Terracotta (#B4532A) darkened one step so paper text on it passes AA. Used for the wordmark dot, primary buttons, prices, section labels, the hero marquee and the closing CTA block |
| `clay-soft` | `#E39A72` | Clay for text on forest and charcoal |
| `clay-deep` | `#9A4321` | Hover state for clay buttons |

**Signature devices**
- **Seduh. Singgah. Stay.** The hero is a full-height forest panel with the three-word line, a live "Lagi buka / Lagi tutup" badge (computed from `site.hours` in Asia/Jakarta time, `src/lib/openStatus.ts`), an arch-shaped photo and faint concentric rings (`Rings.tsx`). A terracotta marquee of menu names runs underneath.
- **Rounded everything.** Cards, gallery tiles, the map and the closing CTA use large radii (1.5–2.5rem); buttons and filters are pills.
- **Three colour cards.** The Cerita section ends with forest, clay and stone cards for The Ritual / The People / The Pause.
- **Two-ink rule.** Terracotta is the only accent. It marks actions and labels; the one large terracotta area is the closing CTA block.

**Motion & ornaments.** Smooth scrolling is [Lenis](https://github.com/darkroomengineering/lenis), driven by GSAP's ticker so it shares one clock with ScrollTrigger. Every scroll animation lives in `src/lib/motion.ts` and is switched on from markup with data attributes (`data-reveal`, `data-split`, `data-draw`, `data-spin`, `data-ripple`, `data-parallax`, `data-marquee`, `data-wordmark`; the file's header lists them all). Under `prefers-reduced-motion` neither Lenis nor any of these run. The brand ornaments in `src/components/Ornaments.tsx` and `Rings.tsx` are: the **stamp** (tagline, turns with scroll), the **steam squiggle** (draws itself), **rings** (a pour's ripple seen from above), and **beans/sparkles** (drift at different speeds). Framer Motion is still used for the hero intro, the menu filter and its layout animation.

**Type:** Instrument Serif (display, `.display`), DM Sans (body/UI), IBM Plex Mono (labels, numbers, prices, `.meta`). All three load from Google Fonts in `index.html`.

## Tech stack

React 19 · Vite · TypeScript (strict) · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText, DrawSVG) + Lenis · Framer Motion · Lucide React. There's no router, backend or component library. Dialogs (mobile nav, menu card, lightbox, articles) use the native `<dialog>` element, so the browser provides the focus trap, Escape-to-close and inert background.

```
src/
├── config/site.ts         business info, WhatsApp, Maps URL, navigation (all demo data)
├── data/
│   ├── images.ts          every photograph: Unsplash id, alt text, ratio, credit
│   ├── menu.ts            menu items, categories, extras, price formatting
│   ├── gallery.ts         The Space gallery: photos, captions, grid placement
│   └── journal.ts         Morrow Notes articles (fictional samples)
├── components/            Navbar, Footer, Button, SectionLabel, OpenBadge, Rings, ImageGallery, MenuItem, Modal, Img, Reveal, Wordmark
├── sections/              Hero, Menu, Space, Introduction ("Cerita"), Journal, Visit (cards + map embed), Contact (closing CTA)
├── lib/openStatus.ts      open/closed logic (check: `node scripts/openStatus.check.ts`)
├── styles/                global.css (Tailwind theme + base), motion.ts (easing)
├── App.tsx                page assembly + LocalBusiness JSON-LD
└── main.tsx
```

## Getting started

Requires Node 20+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check (tsc -b) + production build into dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Deployment

The output in `dist/` is static, so any static host works:

- **Vercel / Netlify:** import the repo, build command `npm run build`, output directory `dist`.
- **GitHub Pages / other hosts:** upload `dist/`. If the site is served from a sub-path, set `base` in `vite.config.ts`.

After deploying, consider adding `<link rel="canonical">` and an `og:url` with the real domain in `index.html`.

## Common changes

### Replace a photograph
All photos live in `src/data/images.ts`. For each one:
1. Find a photo on [Unsplash](https://unsplash.com) (use the *Free* license filter; Unsplash+ images are not covered).
2. Copy the id from its image URL: `https://images.unsplash.com/photo-<THIS-PART>?...`.
3. Update `id`, `w`/`h` (the aspect ratio, used to prevent layout shift), `alt`, and `credit`.

The `Img` component builds responsive `srcset` URLs automatically. If you change the hero photo, also update the `og:image` and `preload` URLs in `index.html`.

### Update the menu
Edit `src/data/menu.ts`. Each item has `name`, `price` (a number in Rupiah, formatted as `Rp28.000`), `description`, `category` (`'Coffee' | 'Non-Coffee'`), `photo` and an optional `note`. Filters and counts update automatically. Extras (oat milk and so on) appear in the "View The Menu" card.

### Change business information
Edit `src/config/site.ts`: address, opening hours (the `days`/`opens`/`closes` fields feed the structured data), phone, Instagram and `mapsUrl`. The Visit section, footer, mobile menu and LocalBusiness JSON-LD all read from this file. Set `isDemo: false` to hide the demonstration notice once the data is real.

### Configure WhatsApp
In `src/config/site.ts`:

```ts
export const WHATSAPP_NUMBER = '6281234567890'   // international format, digits only, no "+"
export const WHATSAPP_MESSAGE = "Hello MORROW! I'd love to know more about your coffee and menu."
```

Every WhatsApp button builds a `https://wa.me/<number>?text=<message>` link from these two values.

### Journal articles
Edit `src/data/journal.ts`. "Read More" opens the full article in a reading dialog. No routing is needed.

## Accessibility, SEO & performance notes

- Semantic landmarks, a skip link, one `h1` and ordered `h2`/`h3` headings, plus descriptive alt text on every photo.
- Visible focus states. All controls are keyboard reachable and touch targets are at least 44px.
- Menu filters use `aria-pressed` and announce results through a polite live region.
- The lightbox supports arrow keys, Escape, swipe and backdrop click.
- `MotionConfig reducedMotion="user"` turns off movement for people who prefer reduced motion. Smooth scrolling is also limited to `prefers-reduced-motion: no-preference`.
- The page includes a title, meta description, Open Graph and Twitter tags, an SVG favicon, and `CafeOrCoffeeShop` JSON-LD generated from the site config.
- The hero image is preloaded with `fetchpriority="high"` and the other images are lazy. Every image has width/height attributes and a fixed aspect ratio, which prevents layout shift.

## Photography credits & license

All photographs come from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license), which allows free commercial and non-commercial use without required attribution. Credit is still given in the site footer, in the figure captions and in the lightbox. Images are served from Unsplash's CDN (`images.unsplash.com`) as the license guidelines recommend.

| Use | Photographer | Source |
|---|---|---|
| Hero | Kaylee Stoll | https://unsplash.com/photos/barista-pouring-milk-into-a-cup-of-coffee-4ETUp0ua8gQ |
| The Idea | Goran Ivos | https://unsplash.com/photos/brown-glass-cup-on-white-table-f7MtheMfksk |
| Menu — House White | Scott Soltys-Curry | https://unsplash.com/photos/a-cappuccino-sitting-on-top-of-a-wooden-table--5Y5x_oZcnc |
| Menu — Brown Sugar Cloud | tabitha turner | https://unsplash.com/photos/pouring-cream-into-iced-coffee-F0Wd4djYvSA |
| Menu — After Hours Latte | nameless 3791 | https://unsplash.com/photos/a-cup-of-coffee-with-latte-art-on-a-saucer-5nYLHK68TLM |
| Menu — Slow Brew | Nadia Valko | https://unsplash.com/photos/pouring-hot-water-over-coffee-grounds-in-a-pour-over-brewer-F0XGFD9Z1Uk |
| Menu — Matcha Chapter | Jason Leung | https://unsplash.com/photos/white-ceramic-teacup-filled-of-matcha-tea-Z-hvocTfR_s |
| Menu — Cocoa Notes | Maddi Bazzocco | https://unsplash.com/photos/chocolate-coffee-pouring-in-white-mug-MjZq7A2RJxQ |
| Space — Coffee bar | Bibi Pace | https://unsplash.com/photos/brown-wooden-counter-desk-with-bottles-and-green-plants-goVkUb6wVuk |
| Space — Communal table | Dmitrii Filatov | https://unsplash.com/photos/a-dining-room-with-a-table-and-chairs-and-a-large-window-j6ERcKXdlXw |
| Space — Reading corner | BanhKem 236 | https://unsplash.com/photos/cozy-cafe-interior-with-bookshelves-and-seating-areas-xoKbH8VERR0 |
| Space — Preparation | Eiliv Aceron | https://unsplash.com/photos/person-pouring-water-in-clear-glass-jar-XP5zW2ngk9w |
| Space — Main room | Takafumi Yamashita | https://unsplash.com/photos/a-table-and-chairs-in-a-room-with-large-windows-FTvkl9IJ5zw |
| Space — Workspace | Syauqy Ayyash | https://unsplash.com/photos/a-man-sitting-at-a-table-with-a-laptop-Y5C2C3fU8yM |
| Experience — Ritual | Haberdoedas | https://unsplash.com/photos/espresso-machine-in-sunlit-cafe-6PzPt2-nieU |
| Experience — People | Toa Heftiba | https://unsplash.com/photos/man-and-woman-talking-in-front-of-gray-tabletop-inside-shop-Oyf1-w0lxbE |
| Experience — Pause | zero take | https://unsplash.com/photos/a-woman-sitting-in-a-chair-reading-a-book-M5Fq1UcaUmI |
| Journal — Morning | Barney Goodman | https://unsplash.com/photos/a-steaming-mug-on-a-sunlit-wooden-surface-Di2oDZKW2es |
| Journal — Slow brewing | Marie G. | https://unsplash.com/photos/hot-water-pouring-into-a-pour-over-coffee-filter-a0v-gPTSopg |
| Journal — Creative minds | Denise Karis | https://unsplash.com/photos/a-camera-and-a-notebook-on-a-table-HABTRI-7ZLc |
| Closing CTA | Ronnarit Jirathanyakorn | https://unsplash.com/photos/a-table-and-two-stools-in-a-room-GNfGGBp-oHg |

The people in these photographs are not affiliated with MORROW, which is a fictional brand.
