# PLACEHOLDERS: WORI (wadikajaorganization.org)

Nothing is shown as a placeholder on the site. Anything not on the official site was left out. Ask the client; do not invent.

## To confirm with WORI
- **Office hours**: not on the official site, so none are shown.
- **Booking page note**: the official booking page still mentions COVID in-person limits (from 2020); left out as outdated.
- **2024 report figures**: the 2024 PDF is a scanned document (no text), so only the 2025 figures are shown in numbers; the 2024 PDF is linked.
- **Board Chair**: the 2025 report names Babiker Yakob Abdelgadir as Board Chair, but the official Board page does not list him. The board page shows the official list only; the report quote keeps his name.
- **Instagram**: the official site links to `instagram.com/ordera1643`; kept as is, please confirm it is WORI's account.

## Translations
- All 12 languages are complete and were translated from the English text by the studio. A quick read by a native speaker is still recommended, especially Tigrinya, Afaan Oromoo, Hausa and Somali.

## Editing and automatic translation (set up 18 Dec 2026, waiting on accounts)
- **Translation service**: running on MyMemory (free, no account). Optional upgrade if WORI opens its own Azure account: `AZURE_TRANSLATOR_KEY` secret.
- **Editors**: nobody is invited to Pages CMS yet. Ask WORI who will edit (name + email).
- **10 new languages (19 Dec 2026)**: Spanish, Chinese, Portuguese, Dari, Pashto, Punjabi, Hindi, Bengali, Tamil, Ukrainian are machine-translated by the robot (free service, daily limit, so it may take a few days; until then those pages show English for what is not yet translated). Ask WORI for native speakers to read them ("4.xx Fix a translation" in the editor).

## Visual editor (built 19 Dec 2026, waiting on Jacques)
- Connect the repository to Cloudflare Workers (project `wori-editor`), add the secrets `GITHUB_TOKEN` and `ADMIN_KEY`, then create editor links at `/edit/admin`.

## Publishing
- The site is published on GitHub Pages (test copy https://jacquesmofa.github.io/WORI/). It reaches wadikajaorganization.org once WORI (or whoever holds the Network Solutions login) changes the domain's A and www records to GitHub (see DEVELOPMENT.md → Deploy). FTP to Network Solutions is refused since 29 Nov 2026.
