# Development notes: WORI: Wadi-Kaja Organization for Refugee & Immigrant Services

Toronto charity (Reg. 74887 3338 RR0001) supporting refugees, newcomers and immigrants: settlement, housing, language mentorship, IRCC guidance, emergency relief.

- Live domain: wadikajaorganization.org (DNS: 184.107.91.1, Network Solutions hosting)
- Host: Network Solutions, FTP upload of `dist/` to `public_html/`
- Design and audience: see `brand-dna.md`. Placeholders: `PLACEHOLDERS.md` (create it when you find one).

## Studio rules (Jacques' web studio: apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element. No generic AI layout (centered hero + 3 icon cards + testimonial slider + CTA band) unless Jacques asks for it.
- Read `brand-dna.md` in this repo before any design or content change. Items marked ❓ are not confirmed: ask, don't invent.
- Real copy and real photos only. Never invent reviews, testimonials, statistics, people or partner logos. Every placeholder goes in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, you checked desktop and mobile yourself, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to the deploy branch only after the build passes and the change is verified (pushing deploys the live site). Never commit secrets.
- Report to Jacques in plain language, no jargon, with the live link. Anything he must do himself (secrets, DNS, accounts): click-by-click steps.
- Studio stack (zero recurring cost): client's own host via GitHub Actions FTP deploy; Cloudflare free in front; images in Cloudinary or the repo; video on YouTube or Mux (store the public Playback ID, never the Asset ID); forms via Web3Forms; editing via Pages CMS + Sveltia at `/admin`. No Vercel Hobby or Netlify for client sites.
- Commits and pull requests: author is Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>. No co-author, session or tool attribution lines in commit messages or pull request descriptions (owner decision, 28 Nov 2026).

## Rebuild from the official site (9 Dec 2026, second pass)
Source of truth: the current official site, wadikajaorganization.org, read page by page (crawl kept on the `crawl-official` branch: `official/pages.json`, `official/media.json`, the 2024 and 2025 annual report PDFs). Everything from the first generator ("Reti.ai") that was not on the official site was dropped.

- **Stack**: Vite + React + TypeScript + Tailwind 4 + React Router 7. 12 languages, English at `/…`, others under `/fr`, `/ar`, `/fa`, `/ur`, `/he`, `/am`, `/ti`, `/so`, `/sw`, `/om`, `/ha`; Arabic, Persian, Urdu, Hebrew are right-to-left.
- **Texts**: `src/content/i18n/en.json` is the English master. The 11 other files have exactly the same structure and were translated in full from this English (no fallbacks left). To change a text, change it in `en.json` and in each language file (same key). Studio workspace keeps `wori-gen/merge.py`, which checks every language has every key.
- **Facts and media**: `src/content/site.json`: offices (Toronto, Unit 510 + Kitchener), phones, booking link (Microsoft Bookings), Zeffy form, socials (as on the official site), hero slides, programs and their photos, 11 albums (exactly the official galleries, each photo in its own album), board and management (official names, roles, phones, photos), volunteers, 14 awards with their certificate photos, funders, 13 partners with logos, 2025 report figures, 2020–22 money table, news links.
- **Pages** (46 per language, 552 total + 404): Home, About (About, Mission/Vision/Values, Executive Director, Board, Management & team, Annual reports, Awards & recognition, Funders, Partners), Programs (index + 14 program pages, same as the official menu), Events & gallery (index + 11 albums), News (IRCC pause, War in Sudan, Stop torture in Egypt), Donate (Zeffy embed), Volunteer (official form fields), Book a consultation, Contact (form), Get help now, Privacy, Accessibility, Terms.
- **Hero**: full-screen crossfading slideshow of 8 bright photos from the official albums (Awards 2025, airport welcome, seniors Oct 2025, Canada Day 2023, Iftar 2026), slow zoom, light shading only behind the text (no blur), caption links to the album, progress bars, pause on hover, swipe on phones; still image if the visitor prefers reduced motion.
- **Program photos**: only where WORI has a matching photo (sponsorship/settlement: arrivals; seniors; food relief; women: senior women event; youth: young people at the Awards; community/events: Canada Day). Programs without a matching photo use a colour tile with the program icon instead of a misleading picture.
- **Old addresses**: all official WordPress addresses (`/about-us`, `/board-of-directors`, `/wadi_gallery/...`, program slugs, `/donation`, `/volunteer-application-form`, …) and the first-redesign addresses redirect to the new pages: `.htaccess` (Apache) and `public/_redirects` (Netlify), all 12 languages.
- **Netlify test** (wori-wori.netlify.app): `netlify.toml` → `npm run build`, publish `dist`. Netlify serves `/about` from `about.html` and `404.html` for anything unknown.
- Photos: `public/media/photos/` (WebP 1600 px + `-sm` 600 px), only official-site photos plus the office building photo. Sizes in `src/lib/photo-sizes.json`.
- Reports: `public/media/reports/` (2025, 2024 and 2020–2022 PDFs + covers).
- Sudan news: the official page linked to Yahoo search results with tracking codes; replaced with clean links to the same sources (Al Jazeera, Al Arabiya, Al Hadath on YouTube, NewsNow).

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTP upload of `dist/` to `public_html/` (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`).
- **Broken since 29 Nov 2026**: the FTP server (184.107.91.1, port 21) refuses the connection ("ECONNREFUSED"), so nothing has been published since August 2026. The host must allow FTP/FTPS again or give the right server name/port (see PLACEHOLDERS.md).
