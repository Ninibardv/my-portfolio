# Portfolio — "My work into folders" · Design handoff

Personal portfolio + CV site for a **Product (UI/UX) designer who is also a Frontend & iOS developer**.
Concept: the whole site is a paper desk — folders, polaroids, tape, a lanyard badge, a bookshelf, a tear-off flyer and a letter.

The `design/` folder holds the approved mockups (`*.dc.html`). They are **visual reference only**: they were made in a design canvas and load a runtime (`support.js`) that is not included, so open them in an editor and read the markup/styles — don't try to run them. Every colour, size, shadow and animation value below was taken from those files.

---

## 1. Stack

| Need | Choice |
|---|---|
| Build | Vite + React + TypeScript |
| Routing | React Router (data router) |
| Motion | `motion` (Motion for React, formerly Framer Motion) — springs, `layoutId`, `AnimatePresence`, `drag`, `whileInView` |
| Smooth scroll (optional) | Lenis |
| Styles | CSS Modules + one `tokens.css` with CSS variables (or Tailwind with the tokens in the theme — pick one, don't mix) |
| Fonts | Google Fonts (see §3) |
| Deploy | Vercel or Netlify |

## 2. Routes

| Route | Mockup | Notes |
|---|---|---|
| `/` | `Main.dc.html` | marquee, header, hero + badge, folder stack, contact teaser, footer |
| `/work/:category` | `Work-UIUX.dc.html` | grid of project folders; categories: `product-design`, `frontend`, `ios` (same template) |
| `/work/:category/:slug` | `Project.dc.html` | case study |
| `/cv` | `CV.dc.html` | personnel file, experience timeline, skill bookshelf |
| `/contact` | `Contact.dc.html` | tear-off flyer + letter |

Header on every inner page: name (→ `/`) · Work · CV · **Let's talk** pill (→ `/contact`). Home header is a 3-column grid (`1fr auto 1fr`) with the nav exactly centred.

## 3. Design tokens

```css
:root {
  /* paper & ink */
  --paper: #EFE9DF;        /* page ground, with 6px dot grain: radial-gradient(rgba(60,45,30,.07) 1px, transparent 1px) */
  --paper-light: #FBF7F1;  /* polaroids, sheets, letter, cards */
  --paper-2: #F4EFE6;      /* second sheet */
  --rule: #E7E0D4;         /* notebook lines */
  --ink: #1E1C1A;
  --ink-2: #2A2826;        /* dark folder */
  --ink-soft: #3A3631;
  --muted: #5E5850;        /* mono labels (passes 4.5:1 on paper) */

  /* folders / accents */
  --beige: #DCD3C3;        /* 01 Product design */
  --pink: #F2A7C3;         /* brand accent, marquee, badge */
  --pink-soft: #EBC6CC;    /* 02 Frontend */
  --pink-deep: #B23A6B;    /* text accent on paper */
  --pink-envelope: #E795B5;
  --blue: #C3D0DC;         /* 03 iOS, skills shelf panel */
  --lilac: #B9A8E8;        /* star sticker */
  --note-yellow: #FFF3A8;

  /* type */
  --f-display: 'Archivo Black', sans-serif;          /* big headlines, folder titles */
  --f-serif: 'Instrument Serif', serif;               /* italic accents, section titles */
  --f-soft: 'Bricolage Grotesque', system-ui, sans-serif; /* book spines, flyer headline (weight 500) */
  --f-mono: 'Space Mono', monospace;                  /* labels, tabs, meta */
  --f-hand: 'Caveat', cursive;                        /* handwritten notes, captions */
  --f-body: 'Inter', system-ui, sans-serif;

  /* motion */
  --ease-out: cubic-bezier(.22, 1, .36, 1);           /* everything that settles */
  --ease-in: cubic-bezier(.5, 0, .75, 0);             /* tear-off falling */

  /* shadows (paper) */
  --shadow-paper: 0 14px 24px -12px rgba(40,25,15,.35);
  --shadow-folder: inset 0 1px 0 rgba(255,255,255,.55), 0 -14px 26px -16px rgba(40,25,15,.45), 0 22px 34px -24px rgba(40,25,15,.4);
  --shadow-tab: inset 0 1px 0 rgba(255,255,255,.45), 0 -8px 16px -10px rgba(40,25,15,.4);
}
```

Google Fonts URL:
`https://fonts.googleapis.com/css2?family=Archivo+Black&family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@400;700&family=Caveat:wght@500;700&family=Inter:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500&display=swap`

Layout: content `max-width: 1280px`, side padding 40px; section dividers `1.5px solid rgba(30,28,26,.14)`; buttons are pills, min-height 44–48px.

## 4. Components

### Paper primitives (`components/paper/`)
- **Tape** — washi tape, always semi-transparent (pink `rgba(242,167,195,.85)`, blue `rgba(195,208,220,.95)`, yellow `rgba(255,232,140,.75)`); never fully opaque, never so faint it disappears.
- **Polaroid** — `--paper-light`, padding `9px 9px 0`, Caveat caption 19px, `rotate` prop (-7…6deg), `--shadow-paper`.
- **PaperLabel** — mono 11px uppercase, pink tape strip on top (`rgba(242,167,195,.8)`, 44×16, rotate -3deg).
- **Tape**, **Pushpin** (18px `--pink-deep` dot with inset shadow), **StarSticker** (4-point star SVG).
- **Placeholder** — diagonal stripes `repeating-linear-gradient(135deg,#D6CEC1 0 10px,#CFC6B8 10px 20px)` until real photos exist.
- **Barcode** — `repeating-linear-gradient(90deg, …)`.

### Home
- **Header (home)** — 3-column grid `minmax(0,1fr) auto minmax(0,1fr)`: "My work / into folders" · centred nav (Work, About & CV, black "Let's talk" pill — all vertically centred) · "Tbilisi, GE / Open to work" right-aligned. Thin divider below.
- **Marquee** — pink band, Archivo Black 18px, `[NAME] ✶ PRODUCT DESIGNER ✶ FRONTEND ✶ iOS DEVELOPER ✶`, 28s linear loop. It sits above the badge (`z-index: 5`) with a soft bottom shadow — the lanyard comes out from behind it.
- **Hero** — Caveat intro line (rotate -2deg), H1 `I design it, *then* I ship it.` (Archivo Black, "then" in Instrument Serif italic `--pink-deep`), body copy, two pill CTAs.
- **Badge** = `Lanyard` (34px black strap, vertical mono text in pink) → `Hook` (metal SVG: crimp, swivel, ring, lobster clasp with a grey linear gradient) → `Sleeve` (clear vinyl holder: `rgba(255,255,255,.32)`, white border, slot + two holes at top, diagonal gloss overlay) → `IdCard` (pink, photo with dashed stamp frame, barcode, "your new favorite / DESIGNER / & developer", mono meta, signature line). The whole assembly sways from the strap's top: rotate -2.5deg ↔ 1.5deg, 6s ease-in-out. **Upgrade in code:** Motion `drag` + `useSpring` so visitors can pull the card and it springs back.
- **FolderStack** — 4 folders: 01 Product design (beige, tab left), 02 Frontend (pink-soft, tab at 26%), 03 iOS (blue, tab right), 04 About & CV (ink, tab at 18%).
  - Each folder body is 300px tall; folders 2–4 overlap the previous one by `-180px`, so only tab + title strip show (collapsed).
  - Two paper sheets peek out above each body (z-index -1), plus a 1px white crease 12px from the top.
  - Peeks per folder: 2 polaroids + 1 PaperLabel, placed so they never cover that folder's own tab.
  - **Hover:** hovered folder `y: -10`, every folder after it `y: +160` (expands), its peeks `y: -36`, description fades in (opacity 0→1, y 10→0). Duration .8–.9s, `--ease-out`. In React use a `hoveredIndex` state + Motion springs (`stiffness ~200, damping ~28`) instead of CSS sibling selectors.
  - On scroll into view: `whileInView` + `staggerChildren` so the folders slide up one after another.
  - Click → `/work/:category` with a shared `layoutId` from folder to page.
- **HowIWork** — "From sketch *to shipped*", hand note "no hand-off gap — it's all me ✶". One card shown at 4 fidelities, left → right, joined by dashed pencil arrows:
  1. **Sketch** — grid paper (16px blue-grey grid), wobbly hand-drawn SVG of the card, pink note "friendlier?", tape.
  2. **Wireframe** — `--paper-2`, grey bars, dashed avatar circle, outlined button, "44px" spec mark, pushpin.
  3. **UI** — `--pink-soft` frame, finished card (avatar, "Hi, Mari", text, black pill "Say hello" with heart icon).
  4. **Code** — dark editor, `HelloCard.tsx`, syntax-coloured JSX in brand colours, "SHIPPED ✓" pill.
  Each frame 280px tall, slight rotation, caption below (mono step · Bricolage title · one line). Hover: `y: -8`. Good candidate for a scroll-driven reveal: frames appear one by one as the section enters.
- **RightNow** — asymmetric: narrow left column (mono kicker, "Right now." serif heading, one line, dashed pink "UPDATED [MONTH]" stamp) + a free **desk collage** on the right (540px tall, objects absolutely positioned, overlapping, each rotated):
  - open **notebook spread** (biggest): ruled left page "learning —" list, grid right page "building —" + small sketch, spiral binding, pushpin;
  - **polaroid** top-right: "reading: East of Eden" with `public/images/east-of-eden-quote.png`;
  - **pink translucent vinyl** sliding out of a cream **sleeve** ("NOW PLAYING / [song] / [artist] / SIDE A · 33⅓ RPM"); the label has circular text via SVG `textPath`; the record spins (3.2s linear) while the collage is hovered/in view. Shading must stay soft: grooves `repeating-radial-gradient(circle, #F2AFC8 0 2px, #EC9CBC 2px 4px)`, a very faint conic sheen (white at ≤ .14 alpha), a darker pink rim (`rgba(178,58,107,.12)` at the edge), warm pink drop shadow `0 22px 30px -18px rgba(120,40,70,.45)` — **no white rings or bright white wedges**;
  - **retro wired gamepad** (generic, no brand look) lying on the lower-left of the notebook / desk, rotated −7deg: dusty-blue body `#C3D0DC` (rounded `28px 28px 40px 40px`, top highlight, soft bottom shade), ink D-pad, two cream start/select pills, one pink + one ink round button; a dark cable (5px) curving onto the notebook and ending in a small **plug** (dark housing + metal tip) so it doesn't end in mid-air; a small paper label taped on it with **semi-transparent yellow tape** `rgba(255,232,140,.75)`: Caveat "fav game lately —" + Bricolage "[game title]". Exact offsets are in `design/Main.dc.html`.
  - The collage is 520px tall and the left text column is vertically centred against it (no empty gap under the "UPDATED" stamp).
- **ContactTeaser** — "and that's *a wrap.*" + envelope with a note card → `/contact`. Spacing: `padding: 120px 0 104px` below the divider (desktop) so the card sticking out of the envelope never touches the divider line, and the gap to the footer is not bigger than the gap above. Rule of thumb: anything that pokes above its box (cards, tabs, polaroids) needs at least 64px of clear space between its top and the line above.
- **Envelope (used here and on /contact)** — must look like folded paper, not flat shapes:
  - back/inside `#E58AAE` with a top-down inner shade `linear-gradient(180deg, rgba(0,0,0,.14), transparent 45%)` + 1px inner edge `rgba(120,40,70,.15)`;
  - front pocket `#F2A7C3` with a light top edge → slightly darker bottom `linear-gradient(180deg, rgba(255,255,255,.28), transparent 40%, rgba(120,40,70,.08))`, V-shaped via `clip-path`;
  - fold lines on the V edge: 1.5px white highlight + 1.5px darker line just below it; faint side folds from the bottom corners to the centre;
  - layered warm drop shadow on the whole envelope (`filter: drop-shadow(0 26px 26px rgba(40,25,15,.22)) drop-shadow(0 4px 5px rgba(40,25,15,.14))`), rotated ~2deg on Home;
  - the card inside has a top highlight and `0 8px 16px -6px rgba(40,25,15,.25)`.

### Work grid (`/work/:category`)
- Filter pills (All · Mobile apps · Web · Design systems).
- **FolderCard** — back panel + tab, two inner sheets, peeks (polaroid, phone, yellow sticky), front pocket with number / meta / name. Hover: peeks `y: -26`, front pocket `y: +6`. Six pastel pairs: `#F7C9D4/#F2B3C3, #8FB3A4/#A9C6B9, #F3B26B/#F7CB93, #EFC85C/#F4D98A, #D9A3E8/#E8BEF2, #8CC9E8/#B4DEF2`.
- "Other folders" tab row at the bottom.

### Case study (`/work/:category/:slug`)
Opened folder (tab "PROJECT 01" + `#F7E1E6` body). Sections, in order: title + meta grid (Role, Timeline, Platform, Team, Tools) → hero image with "the problem" note → 01 Overview (+ "What I owned" checklist card) → 02 Problem & goals (3 dark goal cards) → 03 Research (method chips + 3 ruled-paper insight cards) → 04 Process (4 polaroids) → 05 Solution (phone mockups alternating left/right with decision notes) → 06 Design system (swatches + type) → 07 Results (3 outlined metric cards) → 08 Reflection (yellow note) → Back to folder / Next project.

### CV (`/cv`)
- Dark "personnel file" header: name, role, summary, Download PDF + Get in touch, photo polaroid, "OPEN TO WORK" stamp.
- **Experience timeline** — dashed vertical line; each job is a paper card with a coloured tab holding the dates; role, company, type; "What I did" bullets; tool tags; "See related project →".
- **Skill bookshelf** — blue folder panel (`--blue`) with tab "02 — SKILLS".
  - Left: title "*My skill* shelf." + a ruled notebook card (pink tape) showing the selected book: group chip, VOL. n, title, description, tags, handwritten years.
  - Right: horizontal book spines of varied widths/offsets (pink / paper-light / beige), a number band on the left of each spine (contrasting colour, same font as the title), small mono tags on the right end, thin "sheet" spacers, two leaning books on the left, all standing on a cream shelf plank with a shadow.
  - Spine font: Bricolage Grotesque 500, ~24px.
  - Hover: book `x: -14`. Click: selected book `x: -36` + ink outline, detail card swaps (`AnimatePresence`).
- Education / Languages (yellow note) / Recognition cards, pink CTA band.

### Contact (`/contact`)
- Hero "let's make *something.*" + "Available from [date]" stamp, location, reply time.
- **TearOffFlyer** (left, "Quick way · take a tab ↓"): pinned paper, "AVAILABLE FOR WORK" boxed label, "designer **&** developer" in Bricolage 500, one line of copy. Six vertical tabs: Email, Phone, Telegram, LinkedIn, GitHub, Behance.
  - Tab hover: rotate 3deg, y 4. Click: tear animation (rotate → 24deg, translate (40px, 280px), fade, .7s `--ease-in`), a torn stub stays in its slot, toast ("EMAIL COPIED — it's in your pocket now").
  - Email/phone → `navigator.clipboard.writeText`; others → open link in a new tab. "Put the tabs back" resets.
  - **Upgrade in code:** `drag="y"` on a tab — tear only when pulled past a threshold.
- **Letter** (right, "Or write me a letter · pick a label first"): topic tags (Full-time role, Freelance project, iOS app, Website, Collab, Just hi) → selected tag sticks to the letter corner as "RE: …" (stick animation). Message placeholder changes per topic. Ruled-paper letter inside a pink envelope; "Seal & send" button with a heart icon → sent state ("Letter's in the mail.") → "Write another".
  - Hook the form to a real endpoint (Formspree / Resend / a serverless function).

## 5. Content model (`src/content/`)

```ts
type Category = 'product-design' | 'frontend' | 'ios';

interface Project {
  slug: string; category: Category; number: string; title: string;
  tagline: string; meta: string; year: number; colors: [back: string, front: string];
  role: string; timeline: string; platform: string; team: string; tools: string[];
  cover: string; overview: string; owned: string[]; problem: string; goals: string[];
  research: { methods: string[]; insights: string[] };
  process: { title: string; image: string }[];
  screens: { title: string; image: string; why: string; beforeAfter?: string }[];
  results: { value: string; label: string }[];
  reflection: string;
}

interface Job { dates: string; role: string; company: string; type: string; did: string[]; tags: string[]; color: string; projectSlug?: string }
interface Skill { n: number; title: string; group: 'DESIGN' | 'FRONTEND' | 'iOS' | 'TOOLBOX'; tags: string[]; description: string; years: string }
interface ContactTab { kind: string; value: string; action: 'copy' | 'open'; href?: string; toast: [string, string] }
```

All `[BRACKETED]` text in the mockups is placeholder copy — replace with real content. Never ship invented metrics.

## 6. Folder structure

```
src/
  app/            router.tsx, Layout.tsx (header, page transitions)
  components/
    paper/        Polaroid, PaperLabel, Tape, Pushpin, StarSticker, Placeholder, Barcode
    home/         Marquee, Hero, Badge/{Lanyard,Hook,Sleeve,IdCard}, FolderStack, Folder, ContactTeaser
    work/         FolderCard, FilterPills
    case/         sections/*
    cv/           FileHeader, ExperienceTimeline, Bookshelf/{BookSpine,BookDetail,Shelf}
    contact/      TearOffFlyer, TearTab, Toast, Letter, TopicTag, Envelope
  content/        projects.ts, cv.ts, contact.ts
  styles/         tokens.css, globals.css
  motion/         springs.ts, variants.ts
```

## 7. Build order
1. Vite + TS + Router + Motion, tokens, fonts, global paper background.
2. Paper primitives.
3. Header + Marquee + Hero + Badge (static, then sway, then drag).
4. FolderStack with hover expand.
5. Work grid → case study (+ shared `layoutId` transition).
6. CV (timeline, bookshelf).
7. Contact (flyer, letter, real form endpoint).
8. Responsive pass — follow §9 exactly, then `prefers-reduced-motion`, image optimisation (AVIF/WebP, lazy), Lighthouse.

Assets: `public/images/east-of-eden-quote.png` (reading polaroid). In the mockup it appears as `/_blob/a37c5797…` — that is this file. All other images are striped placeholders for my real photos.

## 8. Rules
- Animate only `transform` and `opacity`.
- Respect `prefers-reduced-motion`.
- Real `<button>` / `<a>` elements; icon-only buttons get `aria-label`; text contrast ≥ 4.5:1.
- Keep the paper look consistent: every paper object has a slight rotation and a soft warm shadow; nothing floats without something holding it (tape, pin, clip, shelf, lanyard).

---

## 9. Responsive — phone & tablet (must be designed, not just squeezed)

The mockups are drawn at 1440px. Every section below must also look intentional at these widths. Test at **375, 390, 430** (phones), **768, 820, 1024** portrait/landscape (tablets), **1280, 1440, 1920**.

### Breakpoints & global rules
```css
--bp-sm: 600px;   /* large phone */
--bp-md: 900px;   /* tablet portrait */
--bp-lg: 1200px;  /* tablet landscape / small laptop */
```
- Mobile-first CSS: write the phone layout first, add `@media (min-width: …)`.
- Page side padding: 20px (phone) → 32px (tablet) → 40px (desktop). Max content width 1280px.
- Fluid type with `clamp()`; minimum sizes on phone: body 16px, mono labels 11px, Caveat notes 20px. H1 never wraps to more than 4 lines.
- Section spacing: 72px phone · 104px tablet · 140px desktop.
- Touch: every tap target ≥ 44×44px. **Hover effects must also exist as tap/scroll effects** (`@media (hover: none)`): what hovering reveals on desktop is shown by default, on tap, or on scroll-into-view on touch devices.
- Rotations on paper objects get smaller on phones (max ±2deg) so text stays readable.
- No horizontal scroll anywhere except deliberate carousels; use `overflow-x: clip` on the page root.
- Use `dvh`/`svh` only for full-screen things; never `100vh` for content sections.
- Respect safe areas (`env(safe-area-inset-*)`) for the sticky header on iPhone.

### Header & nav
- Desktop/tablet ≥ 900px: 3-column grid as designed.
- < 900px: compact bar — name left, black **"Let's talk"** pill + a menu button (≥44px) right. Menu opens a full-screen **paper sheet** that slides down with the three links as big Archivo Black words (each a folder-tab shape), closes on link tap / Esc / swipe up. Focus trapped while open.
- Marquee: smaller (14px) on phones, same speed.

### Hero + badge
- ≥ 1200px: two columns as designed.
- 900–1199 (tablet landscape): two columns, badge scaled to 85%.
- < 900px: one column. Text first, then the badge centred under it at ~78% scale (card max-width 340px). The lanyard still runs up behind the marquee — shorten it to fit (it hangs from the marquee above the text block only on ≥ 900px; on phones make the strap 120px and hang the badge from the bottom of the hero text area, attached to a small pin/clip so it never floats).
- Drag-to-pull on the badge stays on touch (it's fun on phones); sway is reduced.

### Folder stack (home)
- Desktop: hover expands as designed.
- Touch / < 900px: **tap a folder tab** to expand it (accordion: one open at a time, the folders below slide down with the same spring). A second tap or the "Open →" label navigates. The first folder starts open on phones so people see what's inside.
- < 600px: tabs all left-aligned (no staggered positions), body height 260px, peeks shrink: 1 polaroid + the label only; collapsed overlap −150px.
- 600–899: staggered tabs kept, 2 polaroids + label, peeks ~80% size.

### How I work (sketch → code)
- ≥ 1200px: 4 frames in a row with arrows.
- 600–1199: 2×2 grid, arrows hidden, numbers stay.
- < 600px: **horizontal swipe carousel** with scroll-snap (`scroll-snap-type: x mandatory`), each frame ~82vw wide so the next one peeks, dot indicator below. Alternative if the carousel feels heavy: vertical stack with a dashed line connecting them.

### Right now (desk collage)
- ≥ 1200px: absolute-positioned collage as designed.
- 900–1199: same collage, container scales (use a fixed-ratio stage and `transform: scale()` or `container queries`) so overlaps stay identical.
- < 900px: heading block first, then a **simplified collage**: notebook full width, then a 2-column row with polaroid + vinyl/sleeve (still slightly overlapping and rotated), sticky note last. Keep the "on a desk" feeling — don't turn it into identical cards. The vinyl spins when it scrolls into view instead of on hover.

### Contact teaser + footer
- Envelope under the heading on phones, footer links stacked, ≥44px tall.

### Work grid (`/work/:category`)
- Columns: 3 (≥ 1200) → 2 (600–1199) → 1 (< 600).
- Filter pills: one horizontal scrolling row on phones (no wrapping), with fade edges.
- Peeks are visible by default on touch (no hover), slightly raised.

### Case study
- Meta grid: 2 cols → 1 col on phones.
- Hero image: 16:10 on phones; the "problem" note moves below the image (no overlap) at < 600px.
- Solution rows: phone mockup on top, text below, never side-by-side under 900px; mockup width 220px.
- Process polaroids: 2 columns on tablet, horizontal snap carousel on phones.
- Results: 3 → 1 column, big numbers stay big.

### CV
- File header: photo on top-right on tablet, above the name on phones; stamp scaled down.
- Experience: timeline line moves to the far left (16px), cards full width; "What I did" stays a list; tags wrap.
- **Bookshelf**:
  - ≥ 900px: as designed (detail card left, shelf right).
  - < 900px: shelf first, detail card below it (sticky to the bottom of the shelf section is fine). Leaning books hidden; spines full width with smaller offsets (0–6%); spine title 18–20px, single line with ellipsis if needed; tags at the spine end hidden under 600px.
  - Tap a spine to pull it out (`x: -16` on phones) and scroll the detail card into view.
- Education / languages / recognition: 3 → 2 → 1 columns.

### Contact page
- ≥ 900px: flyer and letter side by side.
- < 900px: hero → **flyer** → letter, stacked.
- Flyer tabs on phones: keep all 6, tab width ≥ 48px; if the flyer is narrower than 6×48px, put them in **2 rows of 3** (two fringes, like a double-cut flyer). Tear works on tap; also support pulling down (`drag="y"`).
- Toast pinned to the bottom of the viewport on phones.
- Letter: inputs 16px font (prevents iOS zoom), topic tags in a horizontal scroll row, envelope narrower, "Seal & send" full-width pill.

### Tablet specifics
- Treat iPad portrait (768–834) like the "600–1199" rules, iPad landscape (1024–1194) like desktop but with **touch behaviour** (tap to expand folders, no hover-only content). Detect touch with `@media (hover: none) and (pointer: coarse)`, never by width alone.

### Motion on small screens
- Reduce distances by ~40% and durations by ~20% on phones; keep springs.
- `prefers-reduced-motion: reduce` → no sway, no spin, no tear fall (tab just disappears), folders open instantly, page transitions become fades.

### Definition of done for each page
- No horizontal overflow at 375px.
- Nothing important is hover-only.
- Lighthouse mobile ≥ 90 performance, 100 accessibility.
- Checked in Chrome DevTools device mode **and** on a real iPhone/Android + iPad (Safari!).
