# Gather App — UI Kit

A high-fidelity, interactive recreation of the **Gather** iOS app **Home screen**
(Figma frame `/UI/4`). It is a cosmetic prototype — real layout, type, color and
interactions, with stubbed data — not production code.

## Run
Open `index.html`. It renders a 393-wide phone shell containing the live app.

## What works (click-through)
- **Hero invitation rail** — horizontally swipe between open plans; the dot indicator
  tracks the active card. Tap **I'm in** to join (button → "You're in ✓", confirmation toast).
- **My plans** — Confirmed / open-seats cards. Tap **Open chat** to enter that plan's
  group **chat thread** (received + sent bubbles, composer); back arrow returns home.
- **+ (FAB)** — opens the **Start a plan** bottom sheet: title field + vibe chips +
  "Send to your circle".
- **Tab bar** — Home is the captured screen; Discover / Chats / You are intentionally
  **placeholder stubs** (out of the captured frame — flagged in-screen).

## Files
| File | Role |
|------|------|
| `index.html` | Phone shell, font + CSS loading, script mounting |
| `Icons.jsx` | Hicon icon set (bold + outline) as `currentColor` SVG components |
| `Primitives.jsx` | `Avatar`, `AvatarStack`, `Badge`, `Button`, `Chip`, `SectionHeader`, `MetaRow` |
| `Chrome.jsx` | `StatusBar`, `AppHeader`, `TabBar` |
| `Cards.jsx` | `HeroCard`, `PlanCard`, `CircleCard` |
| `Sheets.jsx` | `CreateSheet`, `ChatScreen`, `StubScreen` |
| `App.jsx` | Screen data + `HomeScreen` + state/navigation orchestration |

Components are exported to `window` (shared scope across Babel scripts). All styling
references the vars in `../../colors_and_type.css`.

## Notes / fidelity caveats
- Only the Home screen exists in the source frame. Chat and the create sheet are
  **plausible extensions** built in the same visual language, not captured designs.
- The Druk Wide display face is substituted with Archivo — see the root README.
