# Brand DNA: WORI (Wadi-Kaja Organization for Refugees and Immigrants)

**Status: "Riverlands" design system since 19 Dec 2026, after the president asked for the logo's own colours (light green + light marine blue) instead of the dark pine green, more beauty and visual effects, and 10 more languages. The 9 Dec version (pine / meadow / sky / paper / clay, Young Serif) is in git history (commit eab08ca7).**

## 1. DNA brief
1. **Who they are:** a Scarborough (Toronto) registered charity serving refugees and new immigrants, also in Kitchener-Waterloo. **Visitors must:** find help in their language, book an appointment, donate, volunteer.
2. **Personality:** welcoming, dignified, hopeful / not pitiful, not corporate.
3. **Roots:** the logo (green hills, light marine river, trees), 22 languages of the communities served, real photos of their events.
4. **References:** ❓ ask the client.
5. **Real assets:** logo (`/media/brand/`), ~680 event photos, the 2020–2022 report.

## 2. Design system: "Riverlands" (19 Dec 2026)
Every colour is sampled from the logo (hills #429e49 → #83c043 → #b8d32f, river #6bc9ce / #67c1bb).

| Token | Hex | Meaning / use |
|---|---|---|
| ink | `#06303b` | deep marine water: text, dark sections, footer (replaces the pine green) |
| ink-2 / ink-3 | `#0c4351` / `#0f5563` | layers of the dark sections |
| leaf | `#84c443` | the hills: growth; tags, icons, buttons with dark text |
| leaf-deep | `#3c8f3f` | large text and icons on white |
| lime | `#b9d531` | the sunlit hilltop: highlights on dark backgrounds |
| lagoon | `#5fc6c6` | the river (the "light marine blue"): primary action "Find help", accents |
| lagoon-deep | `#0a7a80` | links and small text on white (AA) |
| mist / foam / line | `#f4faf8` / `#e6f3ef` / `#d3e6e1` | page background, soft panels, borders |
| gradients | hills = leaf-deep → leaf → lime; brand = leaf → lime → lagoon | Donate button (dark text), kicker bar, welcome word, numbers, scroll bar |
| urgent red | `#b3261e` | ONLY emergency numbers and form errors |

- **Type:** Geologica (variable, Latin + Cyrillic) for headings, Noto Sans for text and for Arabic-script (Arabic, Persian, Dari, Pashto, Urdu), Hebrew and Ethiopic. Chinese, Devanagari, Gurmukhi, Bengali and Tamil use the device's own fonts (nothing to download, always fast). Not used by any other studio client.
- **Signature moments:**
  1. **Hero slideshow** of WORI's own photos under a deep-marine shade, with **"Welcome" in 22 languages** cycling in the brand gradient.
  2. **The logo's landscape as section edges** (`Hills`): two drifting green hills, the light-marine river with a ribbon of light flowing along it.
  3. **Impact card floating over the river** with numbers that count up.
  4. **Two rows of languages travelling in opposite directions** (tap one to switch) and a big gradient "22".
  5. **Aurora** dark sections: two soft lights (hill green, river blue) drifting behind the content, with the hills' contour lines as texture.
  6. Language chooser with search; partner logos travelling slowly; leaf-to-river scroll line at the top.
- **Motion rules:** everything stops for "reduce motion"; no transform left on `<main>` (viewers stay full-screen); first page never fades (prerendered HTML shows at once).
- **Imagery:** only WORI's own photos, each in the album it belongs to. No stock photos. A program without a matching photo gets a colour tile with its icon, never an unrelated picture.

## Update 20 Dec 2026: soft, light surfaces
The president asked for lightness: hope and a bright future. The deep marine (#06303b) is no longer used for large surfaces
(page heroes, leadership band, footer, news and donate panels, top bar, highlights). Those are now "morning" gradients:
#f1faf8 → #e1f3ef → #edf7e0 (river mist into hill light), with soft green and lagoon glows. Photo heroes use a light mist scrim.
Ink stays for text and small buttons (AA contrast). Light green and light marine blue remain the stars.
Technique: `.on-dark` sections remap white → ink and light accents → their deep shades (src/index.css), so contrast stays AA.
