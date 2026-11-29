# Development notes: WORI: Wadi-Kaja Organization for Refugee & Immigrant Services

Toronto charity (Reg. 74887 3338 RR0001) supporting refugees, newcomers and immigrants: settlement, housing, language mentorship, IRCC guidance, emergency relief.

- Live domain: wadikajaorganization.org (found in code; confirm)
- Host: ❓ (FTP workflow to `public_html/`)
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

## Stack and build
- Originally a Readdy export: Vite + React + TypeScript + Tailwind + React Router, i18next installed.
- Install and build: `npm ci && npm run build` → output in `dist/`.
- Dev preview: `npm run dev`.
- Routes: `/`, `/about`, `/about/annual-reports`, `/about/board`, `/about/executive-director`, `/about/mission`, `/accessibility`, `/admin`, `/booking`, `/contact`, `/crisis-center`, `/donate`, `/events`, `/news`, `/news/:id`, `/partners`, `/privacy`, `/services`, `/services/community-engagement`, `/services/employment`, `/services/food-security`, `/services/housing`, `/services/ircc`, `/services/language-mentorship`, `/services/language-services`, `/services/mental-health`, `/services/private-sponsorship`, `/services/seniors`, `/services/settlement`, `/services/women-empowerment`, `/services/youth`, `/terms`, `/volunteer`.

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTP upload of `dist/` to `public_html/` (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`). Leftover Netlify files (`netlify/`, `netlify.toml`, `functions/`, `oauth-proxy-worker.js`) and `vercel.json` are not part of the studio stack.

## Where things live
- Pages: `src/pages/<page>/` (one folder per page, sections in `components/`). Routes: `src/router/`.
- Text, images and links are mostly hard-coded inside the page components (`src/pages/<page>/components/*.tsx`) and in `src/mocks/`.
- Next studio step for this site: move client-facing content into `src/content/*.json` and wire up both editors (Pages CMS + Sveltia at `/admin`), exactly like `jacquesmofa/CAWAP` (see its DEVELOPMENT.md and `scripts/studio-tools/` for `extract.mjs`, `snapshot.mjs`, `compare.mjs`). Verify with before/after snapshots that visitors see no change.

## Known issues (found 10 Nov 2026)
- Stripe/checkout code exists: check whether it is actually connected before telling anyone that payments work.
- Has an `/admin` page in the React app: check what it does before touching it.
- No Readdy placeholder images found (0): photos may already be real.
- Design overlap with other clients: Playfair + Inter pairing shared with many Readdy sites. Gold accent close to Sankofa, Kwetu, Elite Atelier, JRFAN and Jacques' portfolio (#D4AF37 family). Keep WORI's gold muted or replace it.
