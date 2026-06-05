# Gather — Design System

**Gather** is a mobile app for organizing casual, low-pressure plans with the people
you already know. Instead of formal event invites, friends float loose ideas —
*"Dinner this weekend?"*, *"Padel, sometime this week?"* — and others tap **I'm in**.
Plans firm up socially: you see who's interested, how many seats are open, and you
coordinate the details in a per-plan group chat. The product is organized around three
ideas: **invitations** (open plans you can join), **my plans** (things you've committed
to), and **circles** (recurring friend groups like "Padel regulars" or "JBR Brunch").

The captured surface is the **Home screen** of the iOS app. It is warm, social and
near-flat: a white canvas, blue-white surface cards, one confident brand blue for every
action, and candid lifestyle photography behind the hero invitations.

> The product was also explored under the working name **"Offline"**; the shipped
> wordmark in the Figma file reads **Gather**.

---

## Source material

This system was reverse-engineered from a Figma file the user provided:

- **Figma file:** `Gather.fig` (mounted read-only during creation)
- **Scope:** the user narrowed extraction to a single frame — **`/UI/4`**
  (node `73:2017`), the app Home screen (375 × 848). Sibling frames `/UI/1–3` are
  variants of the same screen.
- **Brand/typography exploration:** `/mood-board/9` (typeface candidates for the
  wordmark) and `/mood-board/1`.
- **Icons:** the **"Hicon"** component library (bold + outline weights), materialized
  from the file and rebuilt as clean SVGs in `ui_kits/app/Icons.jsx`.

No live codebase or production repo was provided — everything here is built from the
Figma frame, so treat measurements as faithful-to-source but not authoritative beyond it.

---

## CONTENT FUNDAMENTALS

How Gather writes.

- **Voice — a friend, not a platform.** Copy sounds like a person texting the group.
  Plans are phrased as **open questions**: *"Dinner this weekend?"*, *"Padel, sometime
  this week?"*. The tentativeness is the point — it lowers the stakes of saying yes.
- **Person & tone.** Second-person and first-person, casual. The hero CTA is literally
  **"I'm in"** (note the curly apostrophe `'`). The header greets you directly:
  **"Good evening, Vino!"**
- **Casing.** Sentence case everywhere in the UI — titles, buttons, sections
  (*"My plans"*, *"Your circles"*, *"Open chat"*, *"See all"*). The **only** uppercase
  is micro status badges (`CONFIRMED`, `2 SEATS OPEN`) and the display **wordmark**.
- **Brevity.** Labels are 1–3 words. Meta is telegraphic: *"Fri 7:00 PM"*, *"Padel Pro"*,
  *"Evenings Mon–Thu"*, *"Flexible time"*. Counts are fractions — *"3/4 interested"*,
  *"6/8 interested"*, *"2 seats open"* — which read socially (who's missing) rather than
  as cold metrics.
- **Punctuation & emoji.** Question marks invite. No exclamation-mark spam (the greeting
  is the rare one). **No emoji in the product UI itself** — warmth comes from photography
  and the social counts, not emoji. (This kit uses an emoji or two only in throwaway
  sample chat copy; keep them out of real UI.)
- **Vibe.** Effortless, in-the-moment, friends-first. Never corporate, never "engagement"
  language. Specific real-world places and activities (Marina, Al Qudra, Downtown,
  padel, desert drives, brunch) ground it in a real social life.

Examples to imitate:
> "Dinner this weekend?" · "Padel, sometime this week?" · "I'm in" · "Open chat" ·
> "My plans" · "Your circles" · "See all" · "3/4 interested" · "2 seats open" ·
> "Confirmed" · "Good evening, Vino!" · "Flexible time" · "Evenings Mon–Thu"

---

## VISUAL FOUNDATIONS

- **Overall feel.** Light, airy, near-flat. White (`#FFFFFF`) canvas; cards sit on a
  barely-blue **surface tint** (`#F8FAFF`) instead of using drop shadows. Depth comes
  from *tint and rounding*, not elevation.
- **Color.** A disciplined core of **brand blue** `#377BF6` (every primary action and
  accent) and **ink navy** `#091732` (all text) on white. Text steps down by opacity:
  `.60` for meta, `.40` for inactive/placeholder, `.08` for hairlines. **Success green**
  `#03C977` marks confirmed plans. Status fills are 8%-opacity tints of their own color
  (`blue/.08`, `green/.08`); the floating nav bar is `blue/.08`. Mint `#D2FFBC` is the
  fallback fill for initials avatars. See the Colors cards.
- **Type.** **Host Grotesk** carries the entire UI (400/500); body titles & buttons are
  Medium. **Cabinet Grotesk** (700/800) sets large **screen & onboarding titles** ("Your
  plans", "Fill the seats") via `--font-title` / `.gx-screen-title`. **Space Grotesk** is
  the accent face for counts ("3/4 interested"). A heavy **display** cut sets the wordmark
  and big numerals. Tracking is **−0.5px almost everywhere**. Hero plan titles are 32/36
  Medium; body 14/20; meta 12/16; badges/nav labels 10/12.
- **Backgrounds & imagery.** The hero invitation cards are **full-bleed candid lifestyle
  photography** — warm, golden-hour, people mid-activity. Every photo carries a
  **bottom-up black scrim** (`rgba(0,0,0,.81)` → transparent) so white display type and
  meta chips stay legible. No gradients as decoration, no patterns/textures, no
  illustration.
- **Corner radii.** Generous and consistent: hero photo card **28**, plan/circle cards
  **24**, nested blocks **20**, buttons & inputs **16**, FAB / nav-active **12**, header
  icon buttons **8**, status badges & soft chips **fully pill (800)**, avatars **circle**.
- **Cards.** Filled `#F8FAFF`, 24px radius, 16px padding, **no border, no shadow**. Inner
  content stacks with 8–16px gaps. They read as soft tiles, not floating panels.
- **Buttons.** Primary = solid blue, white label, 16px radius. Secondary = **outline**
  (1px blue on transparent). Ghost/tertiary = `blue/.08` tint (e.g. "See all"). All
  Medium 14px labels, 12×16 padding.
- **Avatars.** Always circular with a **white ring**, overlapping in a **−8/−10 stack**
  to show who's in. Photo first; mint-green initials fallback. 24 (rails) / 28 (cards) /
  32 (header).
- **Shadows.** Near-none. Two soft shadows exist only for *floating* elements (the nav
  bar, toasts, bottom sheets): `0 1px 2px /.04` and `0 8px 24px /.10`. Everything else is
  flat.
- **Transparency & blur.** The header icon buttons and the floating tab bar use a light
  fill with `backdrop-filter: blur(20px)` — a subtle iOS-style frosted feel over content.
- **Motion.** Restrained and physical. Presses **scale to ~0.96** with a slight fade
  (120ms). Bottom sheets slide up on an iOS spring curve
  (`cubic-bezier(.32,.72,0,1)`, ~320ms). Toasts fade. No bounce, no decorative looping
  animation, no parallax.
- **Hover/press.** This is a touch product — there are no hover states. Press = scale
  down + dim. Selected chips/tabs swap to filled blue / blue tint.
- **Layout.** 375-wide screen, **16px side gutters**, **24px between sections**. Section
  header = Medium title on the left + a blue "See all ›" affordance on the right.
  Horizontal rails (heroes, circles) scroll and bleed slightly past the gutter. The tab
  bar floats above the home indicator.

---

## ICONOGRAPHY

- **One family.** Gather uses a single icon set — **"Hicon"** — in **two weights**:
  - **Bold (filled):** home, notification bell, location pin, time/clock, and the
    *active* nav tab.
  - **Outline (stroked):** search, message, profile, add (+), and *idle* nav tabs.
- **Form.** Soft, rounded, friendly. The home glyph is a rounded squircle/blob (not a
  literal house); strokes are ~1.25px at 20px. Sizes: **16px** inline (meta rows, header
  buttons), **20–22px** in the nav.
- **Color.** Icons are monochrome and inherit `currentColor` — ink at `.60` (header), ink
  at `.40` (idle nav), brand blue (active nav), white (on the FAB / over photos).
- **No emoji, no unicode-as-icons** in the product UI. Warmth is carried by photography
  and avatars instead.
- **Where they live.** Rebuilt as clean, currentColor SVG React components in
  **`ui_kits/app/Icons.jsx`** (also inlined into the preview cards). The Figma
  "location" vector failed to decode on export, so the pin was hand-rebuilt to match the
  bold weight — *flag for replacement if the original is available.*
- **Substitution flag:** if you have the licensed Hicon/Hugeicons source, drop the real
  SVGs in over `Icons.jsx`; the current set is a faithful trace, not the licensed files.

---

## Fonts & substitutions

| Role | Family | Source | Status |
|------|--------|--------|--------|
| UI (all text) | **Host Grotesk** | self-hosted `fonts/HostGrotesk-*.ttf` | ✅ exact |
| Numeric accent | **Space Grotesk** | self-hosted `fonts/SpaceGrotesk-*.ttf` | ✅ exact |
| Display / wordmark | **Druk Wide Cy TT** | — | ⚠️ **substituted with self-hosted Archivo (`fonts/Archivo-*.ttf`, 800/900)** |

> ⚠️ **Druk Wide is a paid typeface and is not bundled.** The wordmark and large display
> numerals use **Archivo** at black weight, which approximates Druk's heavy character.
> (Archivo is a standard-width static font, so the `font-stretch: 125%` hint on
> `.gx-brandmark` is a no-op — it renders at normal width.) If you have a Druk Wide
> license, add its files to `fonts/` and point `--font-display` at it in
> `colors_and_type.css`.

All three families are **self-hosted** from `fonts/` via `@font-face` in
`colors_and_type.css` — no external font CDN is required.

---

## Index — what's in this folder

| Path | What it is |
|------|------------|
| `README.md` | This file — context, content & visual foundations, iconography, manifest |
| `SKILL.md` | Agent-Skills entry point (for use in Claude Code) |
| `colors_and_type.css` | **Single source of truth** — all color, type, radius, spacing & elevation CSS vars + semantic `.gx-*` classes |
| `assets/img/` | Hero photography (`hero-dinner.png`, `hero-padel.png`) + avatar set (`avatar-*.jpg`) |
| `preview/` | Standalone Design-System spec cards (type, color, spacing, components, brand) |
| `preview/_card.css` | Shared styling for the spec cards |
| `ui_kits/app/` | **Gather App UI kit** — interactive, high-fidelity home-screen prototype |
| `ui_kits/app/Icons.jsx` | The Hicon icon set rebuilt as React/SVG components |
| `app_flows/` | **Gather App Flows** — 38-screen pannable design canvas (onboarding, core tabs, open-seats, nudge, circles, sharing & cold-start, empty states) |

### UI kits
- **`ui_kits/app/`** — the Gather iOS app. Open `index.html` for an interactive home
  screen: swipe the hero invitations, tap **I'm in**, open a plan's group **chat**, and
  hit **+** to compose a new plan in a bottom sheet. See its own `README.md` for the
  component breakdown.
- **`app_flows/`** — the full app flows as a pannable **design canvas** (`index.html`):
  Onboarding (10), Core tabs incl. calendar (8), Create & open-seats incl. starter ideas
  (6), Nudge momentum incl. who's-interested (3), Circles (2), Sharing & cold-start
  growth (5) and Empty states (4) — 38 screens across 7 flows, sectioned. See
  `app_flows/README.md`.

There is one product surface in scope (the mobile app). No marketing site, slide
template, or other surfaces were provided, so none were built. The app is covered at two
fidelities: the interactive home-screen kit (`ui_kits/app/`) and the full 38-screen flow
canvas (`app_flows/`).
