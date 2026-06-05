# Gather — App Flows (Phases 1 & 2)

A high-fidelity, sectioned **design canvas** of the Gather iOS app, built on the
light visual system from the Figma home screen (`/UI/4`). Open **`index.html`** and
pan/zoom; each screen is an artboard you can drag-reorder, rename, or open fullscreen
(←/→/Esc). **38 screens across 7 flows.**

> **Theme note.** The product brief floated a dark mode, but the Figma v4 home screen
> is the agreed source of truth, so the entire system is **light** (`#FFFFFF` canvas,
> `#F8FAFF` surfaces, `#377BF6` primary, Host Grotesk UI, **Cabinet Grotesk** screen
> titles). Splash, contacts soft-ask, create chooser and the "plan locked" celebration
> use a deep-navy brand surface for contrast — consistent with the wordmark treatment.

## Scope — 38 screens, 7 flows

**Flow 1 · Onboarding & Auth** (10) — phone-first first run
`1.1` Splash · `1.2` Welcome · `1.3` Phone number (+971) · `1.4` OTP · `1.5` Name + photo
(photo required) · `1.6` Activity picker (pick ≥3) · `1.7` Contacts soft-ask · `1.8`
Friends found · `1.9` Instagram (optional) · `1.10` Land in home (welcome overlay)

**Flow 2 · Core tabs** (8) — the surfaces beyond Home
`2.1` Plans · list (Upcoming/Past, status chips) · `2.2` Plans · **calendar** (month grid
with status dots → day's plans) · `2.3` Plan detail (photo hero, attendee grid, open-seat
slots, venue card, sticky Share+Chat) · `2.4` Create chooser (Nudge vs Plan) · `2.5` Chat
list (group threads only) · `2.6` Chat thread (command rail: RSVP / Split / Modify /
Venue / Share, inline venue + system bubbles) · `2.7` Profile · yours · `2.8` Profile ·
other (group-scoped — connecting chip, "4 things in common", no DM)

**Flow 3 · Create plan & open seats** (6) — the differentiator
`3.1` **Starter ideas** (prefilled templates — beats the blank page) · `3.2` Plan
composer (activity → time presets → area) · `3.3` Nudge composer (flexible window +
threshold) · `3.4` Review + open-seats toggle (match-pool size, friends-of-friends) ·
`3.5` **Open-seats fill view** (plan card always visible, seat row with filled / empty /
candidate-with-MATCH seats, per-candidate strips with commonality count + "shared with" +
Add/Skip, **"see N more matches"** to expand — no swipe, no card stack) · `3.6` Plan
locked (celebration, attendee grid, Open chat + Share to WhatsApp)

**Flow 4 · Nudge momentum** (3)
`4.1` Nudge active (momentum bar toward threshold, I'm in / Pass) · `4.2` **Who's
interested** (group-scoped In / Maybe list, plan always visible) · `4.3` Threshold hit
(celebration → auto-converts to a plan)

**Flow 5 · Circles** (2)
`5.1` Circle detail (member grid, Plans/Members/Activities tabs, "start a plan with this
circle") · `5.2` Create circle (name, photo, members — invite-only, no public discovery)

**Flow 6 · Sharing & growth** (5)
`6.1` **Invite friends** (share link + contacts to invite) · `6.2` **People you may know**
(follow suggestions from contacts / friends-of-friends) · `6.3` Share to WhatsApp
(pre-filled message preview) · `6.4` Friend-of-friend opt-in (network reach diagram +
1-hop toggle) · `6.5` Post-event prompt ("you met 3 new people" → follow)

**Flow 7 · Empty & cold-start states** (4) — the hardest moment: a brand-new user with an
empty network. Each is friendly with several concrete ways to begin.
`7.1` Home · **getting started** (welcome card + 3-step checklist + one-tap starter
activities) · `7.2` Plans · **starter ideas** (ready-made plan cards + start from scratch)
· `7.3` Chat empty (start a plan / invite friends first) · `7.4` Profile 30% (completeness
prompt cards)

> **Cold-start design note.** A new user with nobody on the app is where a plans product
> lives or dies, so the empty states aren't dead ends — every one offers multiple paths:
> **invite friends**, **follow people you know**, or **start from a ready-made idea**.
> The Home empty state is a real getting-started surface, not an apology.

## Product rules honored
Group is always the unit · no swiping / no 1:1 stranger matching · no public stranger
feed (discovery via friends, circles, friends-of-friends) · privacy by default
(commonality **count** only) · light booking (venue card links out) · chat is the
logistics hub. Gender composition on open seats is **omitted** from V1 per direction.

## Files
| File | Role |
|------|------|
| `index.html` | The pannable design canvas (deliverable) |
| `cover.html` | Static 4-screen cover (Design System card) |
| `Canvas.jsx` | Canvas assembly — sections + artboards |
| `Kit.jsx` | Phone shell + shared primitives (Avatar, Button, PillButton, Chip, Field, TabBar, MomentumBar, MetaRow…) |
| `Icons2.jsx` | Flow-specific icons (camera, phone, contacts, whatsapp, wallet, spark…) |
| `Flow1Onboarding.jsx` · `Flow2Tabs.jsx` · `Flow3OpenSeats.jsx` · `Flow4to7.jsx` · `FlowExtras.jsx` | Screen components (FlowExtras holds the cold-start / calendar / who's-interested screens that live inside Flows 2–6) |
| `design-canvas.jsx` | Canvas engine (starter component) |

Icons reuse `../ui_kits/app/Icons.jsx`; tokens come from `../colors_and_type.css`;
photography + avatars from `../assets/img/`.

## Caveats
- Activity tiles & some hero backgrounds reuse the two Figma photos (padel, dinner);
  remaining activities use warm-gradient tiles with subtle noise rather than fabricated
  imagery. Drop real photography into `../assets/img/` to upgrade.
- Screen titles use **Cabinet Grotesk**; the **Druk Wide** wordmark is still substituted
  with Archivo pending the font file.
- Flows 1–7 are complete. Remaining polish candidates: live calendar view on the Plans
  tab, the "who's interested" group-scoped list from 4.1, and richer venue/booking cards.
