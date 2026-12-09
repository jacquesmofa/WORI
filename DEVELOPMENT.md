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

## Redesign (9 Dec 2026): what the site is now
- Rebuilt from scratch: Vite 8 + React 19 + TypeScript + Tailwind 4 + React Router 7. No i18next, Firebase, Supabase or Stripe. The old React `/admin` page and `public/api/save-content.php` (which needed a GitHub token on the server) were removed; so were the Netlify/Vercel leftovers.
- **12 languages, 12 addresses**: English at `/about`, every other language under its code: `/fr`, `/ar`, `/fa`, `/ur`, `/he`, `/am`, `/ti`, `/so`, `/sw`, `/om`, `/ha`. Arabic, Persian, Urdu and Hebrew pages are right-to-left (`dir="rtl"`; the layout uses start/end, never left/right).
- Texts: `src/content/i18n/<code>.json`, the old translations, cleaned (see below), plus the `w` section (new texts from the 2020–2022 report and the new design) written in all 12 languages. Source of `w`: `new_strings.py` in the studio workspace; edit the JSON files directly now. Missing keys fall back to English (Amharic, Tigrinya, Oromo and Hausa still lack some program texts: they show in English).
- English is bundled; every other language is a separate small file loaded only when needed (`src/lib/i18n.tsx`). Language switch: header button (native name + "12"), a sheet with all 12 languages in their own script, a ribbon on the home page and a row in the footer. A first visit from a browser set to one of the 12 languages opens the sheet once.
- Content and facts: `src/content/data.json` (address, phones, charity number, programs and their photos, photo albums, team, board, volunteers, partners, client messages, report figures).
- **Removed because invented** (by the old site generator): "Since 2008", "12,480 families", the fake news articles (ONN award, TCH partnership, $485,000 gala, 76% placement…), fake upcoming/past events, fake annual reports 2021–2024, the made-up partner list (Scotiabank, TD, Deloitte…), the "1-800-WORI-SAFE 24/7 crisis line", Saturday hours, "340+ volunteers", the "Amina H." testimonial, the invented Executive Director biography. Old `/news` addresses redirect to `/events`.
- **Real sources used**: the Wadi-Kaja Report 2020–2022 (profile, mission, vision, ED message, team, board, volunteers, funders, partners, 4,906 inquiries / 3,906 served, statements of operations 2020–2022, recommendations, three client messages), the program descriptions from the previous site, the photo gallery. The report PDF is at `/media/reports/wori-report-2020-2022.pdf` (rebuilt lighter: 2.5 MB).
- Get help page (`/crisis-center`): public hotlines only (911, 988, 211, Kids Help Phone, Assaulted Women's Helpline) + WORI's office number, with "WORI is not an emergency service".
- **Prerendered**: `npm run build` → 360 HTML pages (30 pages × 12 languages) + `404.html`, each with title, description, canonical, hreflang for all 12 languages, Open Graph, JSON-LD (NGO, BreadcrumbList, Service), `sitemap.xml`, `robots.txt`.
- Photos: all in the repo, `public/media/photos/` (WebP 1400 px + `-sm` 560 px; ~680 photos, 91 MB), converted from the old Cloudinary account. Sizes in `src/lib/photo-sizes.json`. Albums in `data.json` → `albums`.
- Forms: contact and volunteer forms send through Web3Forms (key in `data.json`, same key as before). Donations: Zeffy form (opens on the page on demand), CanadaHelps link, Interac e-Transfer to info@. Appointments: Microsoft Bookings link.
- Fonts: Young Serif (headings, Latin) + Noto Sans / Noto Sans Arabic / Hebrew / Ethiopic, self-hosted.

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTP upload of `dist/` to `public_html/` (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`).
- **Broken since 29 Nov 2026**: the FTP server (184.107.91.1, port 21) refuses the connection ("ECONNREFUSED"), so nothing has been published since August 2026. The host must allow FTP/FTPS again or give the right server name/port (see PLACEHOLDERS.md).
