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
- **Texts**: `src/content/i18n/en.json` is the English master. The other language files have exactly the same structure. Change a text in `en.json` only: the translation robot (below) updates every language. The language list is `src/content/languages.json` (code, name, direction, the word "Welcome", date format).
- **Facts and media**: `src/content/site.json`: offices (Toronto, Unit 510 + Kitchener), phones, booking link (Microsoft Bookings), Zeffy form, socials (as on the official site), hero slides, programs and their photos, 11 albums (exactly the official galleries, each photo in its own album), board and management (official names, roles, phones, photos), volunteers, 14 awards with their certificate photos, funders, 13 partners with logos, 2025 report figures, 2020–22 money table, news links.
- **Pages** (46 per language, 552 total + 404): Home, About (About, Mission/Vision/Values, Executive Director, Board, Management & team, Annual reports, Awards & recognition, Funders, Partners), Programs (index + 14 program pages, same as the official menu), Events & gallery (index + 11 albums), News (IRCC pause, War in Sudan, Stop torture in Egypt), Donate (Zeffy embed), Volunteer (official form fields), Book a consultation, Contact (form), Get help now, Privacy, Accessibility, Terms.
- **Hero**: full-screen crossfading slideshow of 8 bright photos from the official albums (Awards 2025, airport welcome, seniors Oct 2025, Canada Day 2023, Iftar 2026), slow zoom, light shading only behind the text (no blur), caption links to the album, progress bars, pause on hover, swipe on phones; still image if the visitor prefers reduced motion.
- **Program photos**: only where WORI has a matching photo (sponsorship/settlement: arrivals; seniors; food relief; women: senior women event; youth: young people at the Awards; community/events: Canada Day). Programs without a matching photo use a colour tile with the program icon instead of a misleading picture.
- **Old addresses**: all official WordPress addresses (`/about-us`, `/board-of-directors`, `/wadi_gallery/...`, program slugs, `/donation`, `/volunteer-application-form`, …) and the first-redesign addresses redirect to the new pages: `.htaccess` (Apache) and `public/_redirects` (Netlify), all 12 languages.
- **Netlify test** (wori-wori.netlify.app): `netlify.toml` → `npm run build`, publish `dist`. Netlify serves `/about` from `about.html` and `404.html` for anything unknown.
- Photos: `public/media/photos/` (WebP 1600 px + `-sm` 600 px), only official-site photos plus the office building photo. Sizes in `src/lib/photo-sizes.json`.
- Reports: `public/media/reports/` (2025, 2024 and 2020–2022 PDFs + covers).
- Sudan news: the official page linked to Yahoo search results with tracking codes; replaced with clean links to the same sources (Al Jazeera, Al Arabiya, Al Hadath on YouTube, NewsNow).

## Languages (22, since 19 Dec 2026)
- Order and names in `src/content/languages.json` follow WORI's priority list (EN, FR, AR, SO, TI, AM, SW, ES, ZH, PT, Dari, PS, UR, PA, HI, BN, TA, UK, FA, OM) + Hausa and Hebrew kept from before. Dari's site code is `prs` (`/prs/...`), its date format `fa-AF`, and `"mt": "fa-AF"` tells the robot which code the translation service uses. Chinese is Simplified (`zh`, `mt: zh-CN`).
- RTL: ar, fa, prs, ps, ur, he. Fonts: see brand-dna.md (Chinese and Indian scripts use device fonts).

## Editing and translation (18 Dec 2026)
- **Website editor: Pages CMS** (https://app.pagescms.org, repo `jacquesmofa/wori`). Editors sign in with their email (no GitHub account): Jacques invites them in Pages CMS → the WORI project → Settings → Collaborators. Config `.pages.yml` is GENERATED: `npm run cms:config` (labels in `scripts/cms-registry.mjs`; `npm run cms:check` fails if stale). Sections: 1. English text, 2. Photos/albums/people/awards/partners (`site.json`), 3. Languages, 4.xx Fix a translation (one per language). Uploads go to `public/media/uploads/`.
  - No Sveltia at `/admin` on this site: its GitHub sign-in needs our PHP files on the host, and the host's FTP is broken. Add it once the site is on a host we control.
- **Translation robot**: `.github/workflows/website-robot.yml` runs when `en.json`, `languages.json` or uploads change:
  1. `scripts/translate-sync.mjs` translates only the English sentences that changed (or are missing in a language) into every language; a correction made by a person in a language file is kept until the English sentence changes again. `{placeholders}`, links, emails and numbers are protected. Fingerprints of what it did: `translations/memory.json` (`npm run translate -- --init` records the current files as approved).
  2. `scripts/compress-uploads.mjs` shrinks uploaded photos in place (max 2000 px, ~80% quality).
  3. regenerates `.pages.yml` (so a new language appears in the editor), commits as Jacques Mofa, which rebuilds the site.
  - Translation service: **MyMemory** by default (no account, no card, no key; 50,000 characters a day with the contact email in repo variable `MYMEMORY_EMAIL`, default info@wadikajaorganization.org). If WORI later opens its own Microsoft Azure account, the secret `AZURE_TRANSLATOR_KEY` (+ `AZURE_TRANSLATOR_REGION`) switches the robot to Microsoft Translator (better for Tigrinya, Oromo, Somali, Hausa). Anything not yet translated shows in English (never a blank) and is retried on the next run. Test: Actions → Website robot → Run workflow → tick "Only test".
  - The whole site is about 50,000 characters, so adding a new language costs about 50,000 characters (2.5% of the free month).
- **Adding a language**: add a line to `languages.json` (in the editor: "3. Languages") → robot writes `src/content/i18n/<code>.json` → the language switch, the welcome word, the language count, `/xx/...` pages, hreflang and sitemap all follow automatically. Old-address redirects (`.htaccess`, `_redirects`) only exist for the first 12 languages (new languages have no old addresses, so nothing to do).

## Visual editor (19 Dec 2026)
Editors change the real site in place at a private address (Cloudflare Worker `wori-editor`, free plan, no card).
- Build: `npm run build:editor` (VITE_EDITOR=1, output `dist-editor/`). The public build contains none of the editor code.
- Worker: `worker/editor.ts`, config `wrangler.editor.jsonc`. Secrets: `GITHUB_TOKEN` (fine-grained, WORI only, Contents read/write), `ADMIN_KEY`.
- Sign-in: personal links made at `/edit/admin`; only a sha-256 fingerprint is stored in `editor/editors.json`. Session = signed cookie, 30 days; removing an editor stops their access within a minute.
- How it works: every text from the language files carries an invisible key tag in edit mode (`src/editor/flag.ts`), so a click finds its key. Edits are operations (`src/editor/ops.ts`) applied live in the browser and, on Publish, re-applied by the worker on the LATEST files in one commit (no overwriting someone else's save). English list changes (add/move/remove an item) are mirrored to every language file and to the robot's memory so translations stay on the right items.
- Content added with the editor: `site.json` → `sections.<page>` (types text, split, gallery, list, cta) and `pages` (custom pages at `/p/<slug>`); their texts in `en.json` under `sections.<id>` and `pages.<id>`. The robot translates them like everything else.
- Photos are shrunk in the browser (webp, 1600 px + 560 px small) and saved in `public/media/uploads/`. Each file is sent on its own (`/api/editor/upload` makes a GitHub blob), then Publish makes one commit: this keeps every request light enough for Cloudflare's free plan.
- English list changes (add/move/remove an item) are noted in `editor/pending-ops.json`; the robot's first step (`scripts/apply-pending-ops.mjs`) mirrors them into the 21 other languages and the translation memory.
- Editor features: click text; photo tools (change, earlier/later, make cover, remove); item tools on awards, funders, partners, albums, banner photos (earlier/later, remove); header photo button on photo headers; Home banner photos window; + Add: section, photos, page, album, annual report (with key numbers), award/certificate, funder/donor, partner/sponsor.
- Lists & details window (`src/editor/Details.tsx`): contact & links, phones, offices, social media, Executive Director, board, team (roles incl. new ones), volunteers, funders, partners, news links, hidden pages (`site.hidden`: hidden pages leave menus and lists and show "page not found").
- Privacy: `editor/editors.json` stores names and a fingerprint of each email only; every commit is authored as Jacques Mofa (noreply), the editor's name is in the message.
- Test: `node /tmp/ed.mjs`-style playwright run against `dist-editor` with a mocked `/api/editor/*`.

## Domain, email and go-live plan (checked 22 Dec 2026)
- DNS today (Google Public DNS): nameservers `ns25/ns26.yourdevelopmentserver.net` = the cPanel hosting server, so the records are edited in **cPanel → Domains → Zone Editor**. Network Solutions is only the registrar (Jacques has "Technical User" access).
- A `wadikajaorganization.org` → 184.107.91.1 (old WordPress), `www` CNAME → wadikajaorganization.org, `mail` → same server.
- **Email is Microsoft 365**, independent of the website: MX `0 wadikajaorganization-org.mail.protection.outlook.com`, `autodiscover` CNAME → autodiscover.outlook.com, SPF TXT `v=spf1 ip4:184.107.91.1 include:spf.protection.outlook.com -all`. Never touch these. cPanel shows 0 email accounts.
- **Go-live stays on WORI's own hosting (owner rule: never move a client off their host or touch their domain/DNS).** Same pattern as the HostGator sites: GitHub Actions uploads the built site to this cPanel account on every push (editor and robot included). No DNS change; email untouched.
  1. Back up first: cPanel full backup + UpdraftPlus, downloaded off the server.
  2. **This cPanel has no FTP Accounts tool** (FTP removed by the host, hence the Nov "connection refused"). Tools present: File Manager, Backup, Git Version Control, SSH Access, Terminal, Manage API Tokens. Likely route: GitHub Action builds, then uses a cPanel API token over port 2083 (reachable) to pull + deploy through Git Version Control (`.cpanel.yml` copies the built files). Look first (read-only), agree the route with Jacques, change nothing on the account without his yes.
  3. Deploy first to `public_html/preview/` (wadikajaorganization.org/preview, noindex) while WordPress stays live; check it on the real server.
  4. Go-live: move the WordPress files out of `public_html` into `/home/wadikajaorganiza/wordpress-archive/` (outside the web folder), then switch the workflow to `public_html/`.
- Rollback: delete the new files and move `wordpress-archive/` back into `public_html` (minutes). Full backups cover the worst case.
- GitHub Pages stays only as the preview link.

## Deploy
- **GitHub Pages** (`.github/workflows/github-pages.yml`), on every push to `main` and after each robot run. Chosen over Netlify: Netlify's free plan is 300 credits a month (15 per publish, plus bandwidth) and pauses the site when they run out; GitHub Pages has no such cap for a public repo.
  - Now: test copy at https://jacquesmofa.github.io/WORI/ (built with `BASE_PATH=/WORI/`, hidden from Google). `src/lib/base.ts` prefixes every local address.
  - Going live: point the domain to GitHub (A records 185.199.108.153, .109, .110, .111; `www` CNAME jacquesmofa.github.io; keep the MX/email records), add `public/CNAME` containing `wadikajaorganization.org`, push; then Settings → Pages → Enforce HTTPS. Old WordPress addresses keep working: `scripts/pages-redirects.mjs` writes a redirect page for each line of `_redirects`.
- Netlify (wori-wori.netlify.app) still rebuilds on each push while connected (older test link).
- `.github/workflows/deploy.yml` (manual only now): FTP to Network Solutions → build → FTP upload of `dist/` to `public_html/` (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`).
- **Broken since 29 Nov 2026**: the FTP server (184.107.91.1, port 21) refuses the connection ("ECONNREFUSED"), so nothing has been published since August 2026. The host must allow FTP/FTPS again or give the right server name/port (see PLACEHOLDERS.md).
