---
name: gather-design
description: Use this skill to generate well-branded interfaces and assets for Gather (a mobile app for organizing casual plans with friends), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

`colors_and_type.css` is the single source of truth for color, type, radius, spacing and
elevation tokens — load it (or copy its `:root` block) before building anything. The
`preview/` folder holds spec cards for every foundation and component; `ui_kits/app/`
is a runnable, high-fidelity recreation of the app home screen with reusable React/JSX
components (`Icons.jsx`, `Primitives.jsx`, `Chrome.jsx`, `Cards.jsx`, `Sheets.jsx`).
Real brand assets (hero photography, avatars) live in `assets/img/`.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out
and create static HTML files for the user to view. If working on production code, copy
assets and read the rules here to become an expert in designing with this brand.

Key brand notes: warm, friends-first, near-flat. Brand blue `#377BF6` for every action,
ink navy `#091732` for text, on white with `#F8FAFF` surface cards (no shadows). Host
Grotesk for all UI, sentence case, no emoji in product UI. Generous radii, pill badges,
circular ringed avatar stacks, candid lifestyle photography with a bottom-up scrim.
Druk Wide (display) is substituted with Archivo — flag if a license is available.

If the user invokes this skill without any other guidance, ask them what they want to
build or design, ask some questions, and act as an expert designer who outputs HTML
artifacts _or_ production code, depending on the need.
