# Clinic demos

One template (`clinic/build.js`, `css/`, `js/`), one folder per business under `clinic/sites/<name>/`:
`site.config.js` (brand, contact, wording), `treatments.json` (categories and treatments with price rows),
`treatment-details.json` (descriptions, facts, FAQs) and `images/`.

## Build one
`node build.js clinic <name>` builds `dist/`. `node build.js clinics` builds every site except `edgbaston` under one address.

## Adding a new demo
0. (Optional) Agent: copy `clinic/clinic-demo-builder.agent.md` to `.claude/agents/clinic-demo-builder.md` to have Claude Code run steps 1 to 3 as a named agent.
1. Read the prospect's own site: treatments, prices, wording, logo, photos, contact, booking system.
   Use only what they publish. Leave a price off if they don't publish one ("Price on consultation").
2. Copy the closest folder in `clinic/sites/` and fill in `site.config.js`, `treatments.json`, `treatment-details.json`, `images/`.
   Check whether their booking page can be embedded (no frame-blocking); if not, set `BOOKING_EMBED: false`.
   If they have no online booking, set `BOOKING_MODE: "request"`.
3. `node build.js clinic <name>`, serve `dist/`, look at the home, treatments, a detail page and book page on a phone and desktop.
4. Commit to a branch, open a PR, merge to `main` (only after the owner says yes).
5. Create a Cloudflare Pages project `<name>-demo` (build command `node build.js clinic <name>`, output `dist`, branch `main`).
   By hand in the dashboard, or `CLOUDFLARE_API_TOKEN=... node scripts/create-pages-project.js <name>-demo <name>`.
6. `node scripts/check-demo.js https://<name>-demo.pages.dev --expect "Business name"`.

## Always flag to the owner
Ratings and years not taken from the business's own site; clinical wording and claims (all theirs, need their sign-off);
regulated items (prescription-only medicines, logos of regulators and professional bodies); stock photos; anything that is
a live booking system (real bookings are possible).

## Redesign of the Edgbaston draft (v2)

`clinic/v2/` is a second, redesigned look for the Edgbaston draft. It reads the same treatments, prices, wording and photographs from `clinic/sites/edgbaston/`, so nothing is copied, and it does not change the existing build.

- `node build.js clinic` (no site name) now builds this redesign, so the existing Edgbaston Cloudflare project serves it. `node build.js clinic-v2` does the same. The earlier look is still available as `node build.js clinic-classic`.
- Build it: `node build.js clinic-v2` (output in `dist/`). Preview: `cd dist && python3 -m http.server 4311`, then open http://localhost:4311/
- Cloudflare Pages: the Edgbaston project's build command stays `node build.js clinic`, output directory `dist`.
- Design files: `clinic/v2/css/tokens.css` (colours, type, spacing), `base.css`, `site.css`; markup in `clinic/v2/build.js`; behaviour in `clinic/v2/js/site.js`.

## Redesigns of the other three prospect demos (v2, per site)

`node build.js clinic-v2 <site>` builds the redesign of `midland-skin`, `the-look` or `authentic-aesthetics` (output in `dist/`). Each reads its own `clinic/sites/<site>` config, treatments and images, and brings its own look from `clinic/v2/sites/<site>/`: `variant.js` (home-page layout and wording) and `css/` (tokens, type pairing and layout on top of the shared `components.css`). The existing sites (`node build.js clinic <site>`) are unchanged.

- Cloudflare Pages build commands: `node build.js clinic-v2 midland-skin`, `node build.js clinic-v2 the-look`, `node build.js clinic-v2 authentic-aesthetics`. Output directory `dist`.
- Midland Skin is booking by request (a form that sends nothing in the draft); The Look and Authentic Aesthetics embed their own booking pages.
- The Look's category tiles use library stand-in photographs; the salon's own photographs should replace them.
