# BodyFX Sports Recovery & Rehab — website

Redesign of https://www.bodyfxmelbourne.com (currently Square Online).

**Status:** all pages built (2026-12-24), in testing. Every page uses the real content from `CONTENT.md`.
Where the owner still has to supply text, the page shows a dashed **Text needed** box; where a photo is
missing, it shows **Photo needed**. Search the HTML for `copy-needed` and `photo-flag` to find them.

### Preview on your computer

Opening the files by double-clicking mostly works, but browsers block self-hosted fonts on
`file://` pages, so the headings fall back to a system font. To see it properly, run one of
these in this folder and open the address it prints:

```sh
node make-upload.mjs; npx wrangler pages dev   # http://localhost:8788 (also applies _headers and _redirects)
python -m http.server 8000                     # http://localhost:8000
```

Photos are still loaded from the Square Online image server for the preview. They'll be saved
into this folder before launch, and that server will then be removed from `_headers`.

Links use `page.html` so the preview works from disk. Before launch they switch to clean URLs
(`/physical-therapy`), which is what Cloudflare Pages serves.

## How it's built

- Plain static HTML/CSS. No framework, no build step. All files in this one folder, no subfolders.
- Hosted on **Cloudflare Pages** (Direct Upload project `bodyfx-website`), with the domain attached as a Pages custom domain.
  No GitHub auto-deploy while we're testing: each deploy is a manual upload (see Run and deploy).
- `nav.js`: phone menu toggle, kept in its own file so the CSP can forbid inline scripts.
- `_headers`: CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy.
- `_redirects`: forwards old Square URLs to the new pages.
- `.assetsignore`: the list of files in this folder that stay off the public site.
- `make-upload.mjs`: copies everything *not* in `.assetsignore` into `upload/`, the folder that goes to Pages.
  Pages publishes every file it's given, so always upload `upload/`, never the main folder.

| File | Purpose |
|---|---|
| `CONTENT.md` | Every piece of real business content from the current site, plus open conflicts |
| `DNS-RECORDS.md` | DNS records to keep, records to replace, and the cutover order |
| `_headers` | Security headers (draft until the design is final) |
| `_redirects` | Old URL → new URL (draft, follows the proposed site map) |
| `nav.js` | Phone menu |
| `styles.css` | All styles (colors from the logo) |
| `index.html`, `physical-therapy.html` | Design preview pages |
| `barlow-condensed-700.woff2`, `inter-var.woff2` | Self-hosted fonts (SIL OFL 1.1) |
| `wrangler.jsonc` | Pages config (project name, upload folder) |
| `make-upload.mjs`, `make-upload.bat` | Build the `upload/` folder (not in git, not published) |

## Proposed pages

All in this folder. With `html_handling: auto-trailing-slash`, `staff.html` is served at `/staff`.

- `index.html`: home, with a photo tile for each service linking to its page
- `physical-therapy.html`: Diagnostic Evaluation, Graston, Dry Needling, Cupping
- `sports-performance.html`: Movement Assessment, Performance Sessions, Gifted Nutrition (`#nutrition`)
- `massage-therapy.html`
- `hand-therapy.html`: Hand Therapy and Custom Splinting
- `shockwave-therapy.html`
- `staff.html`: same URL as today
- `faqs-contact-us.html`: same URL as today
- `blog.html` plus one `blog-<slug>.html` per post
- `404.html`, `robots.txt`, `sitemap.xml`

## Working rule

**Don't remove anything unless the owner says to.** If something seems like it should go, ask first.
Changes add or adjust; removals need an explicit instruction.

## Preview screenshots: naming

Preview images live in the `drafts/` folder, which is excluded from git (`.gitignore`) and from the website (`.assetsignore`).
Every design iteration's preview image is saved as **`<Page> - <Topic> V<n>.png`**,
for example `Home Page - Categories V5.png`. `<n>` goes up by one with each iteration of that page.
The site files themselves keep fixed names (`index.html` etc.), because their names are the
page URLs. Their history is in git.

**Working version:** Home Page V14 is the current working version of `index.html`. New iterations start from it.

Current versions: Home Page = V14 (V13 plus a Learn More button under Book Now in the StemWave feature card, linking to shockwave-therapy.html).
Sports Performance Page = V2 (heading "Sports Performance" on one line, no eyebrow; lead "Increase speed, strength, agility, power, mobility, endurance, and injury resistance."; header buttons Book Online | Call | Meet the Staff; StemWave poster cropped off the gym photo; the four areas as columns directly under the header, lined up with subgrid: picture | text | Chris Boldrin name block | centered Book buttons; column 3 Gifted Performance logo, column 4 Gifted HQ logo with Book Online + Learn More at Gifted; no subnav, no bottom CTA band).
Physical Therapy Page = V2 (V1 plus a Corrective Exercises section; heading without "in Melbourne, FL").
Massage Therapy Page, Hand Therapy Page = V2 (V1 with the heading shortened: no "in Melbourne, FL").
Staff Page = V2 (heading "Meet the BodyFX Team" on one line; lead starts "Physical Therapist"; owners side by side, then Kirstie + Chris two across, then Alexis, Lauren, Leigh three across; in each card name/role/credentials beside the photo, bio under the photo, Book buttons lined up along the bottom of each row; credential tags on every card (taken from each bio); header background now seven full-body silhouettes in casual clothes, 4 women and 3 men (Openclipart 262606, 260145, 236557, 35263, 337522, CC0 public domain, no credit needed); Brett and Courtney photos re-cropped and hosted locally with glare softened; Chris's bio condensed, old version kept in CONTENT.md).
FAQs & Contact, Blog = V1 (first build, same design as Physical Therapy).
Column layouts: Book buttons line up across cards in the same row (Sports Performance columns, Staff cards).
Page headings: only the home page says "Melbourne, FL"; the other pages keep it in the <title> for local search.
Shockwave Page = V14 (machine picture in the header; "Where it can help" band: heading | treatment areas 2x2 | small $49 booking card on the right; three columns: "What is it?" | Benefits | Typical Treatment in dark blue, bars ordered 6–10, 3–4, 10–15 min; machine photo still temporary).

## Images

- **Small images** (logo, icons, favicon) are embedded as data URIs.
- **Photos should be separate files** (`.webp` with a `.jpg` fallback if needed), not data URIs. Data URIs are about 33% larger, can't be cached separately from the page, are downloaded again on every page that uses them, and delay the first paint. As files they lazy-load, cache for 30 days (see `_headers`), and Google Images can index them.

## Deploy status (2026-12-24)

Switched from a Cloudflare Worker to **Cloudflare Pages** on 2026-12-24. Tested locally with `wrangler pages dev`.

- **Published** (the contents of `upload/`): all nine pages plus `404.html`, `styles.css`, `nav.js`,
  the two fonts, `stemwave-machine.jpg`, `robots.txt`, `sitemap.xml`. Cloudflare reads `_headers` and `_redirects` and
  doesn't serve them as files.
- **Never published** (`.assetsignore`): docs, `wrangler.jsonc`, `.git`, `drafts/`, `media/`, `tests/`, `make-upload.*`, `gitstart.bat` and other scripts.
- **Checked:** all pages return 200; `.html` links redirect to the clean URL; unknown pages show `404.html`;
  the old Square URLs redirect (301); security headers are sent; docs and source photos return 404.
- **No custom domain yet**, so a deploy goes to `bodyfx-website.pages.dev` for review. That address sends
  `X-Robots-Tag: noindex` (`_headers`) so Google doesn't index it.

Before pointing www.bodyfxmelbourne.com at it:
1. Fill in the **Text needed** boxes: Individualized Training Plans, Therapeutic / Deep Tissue Massage,
   Lymphatic Drainage Massage, Corrective Exercises.
2. Save the photos into this folder instead of loading them from Square's image server, then remove that server from `_headers`.
3. Switch links from `page.html` to `/page` (Pages currently adds a redirect for `.html` links).
4. Add blog posts to `sitemap.xml` as they're written.

## Run and deploy

Build the upload folder first, every time: `node make-upload.mjs` (or double-click `make-upload.bat`).
Then publish it one of two ways:

- **Drag and drop:** Cloudflare dashboard → Workers & Pages → `bodyfx-website` → Create deployment → drop the `upload` folder.
  (First time: Create → Pages → Upload assets, name the project `bodyfx-website`.)
- **Command line:**

```sh
npx wrangler pages dev                                 # local preview at http://localhost:8788
npx wrangler pages deploy                              # publish to bodyfx-website.pages.dev
npx wrangler pages deploy --branch test                # or a separate test copy at test.bodyfx-website.pages.dev
```

Check before every deploy: `node --test tests/file-access.test.mjs`.

**GitHub auto-deploy later:** Cloudflare can't connect an existing Direct Upload project to GitHub. When we're
ready, create a new Pages project from the GitHub repo and move the custom domains to it. Its build settings will
be: no framework, build command `node make-upload.mjs`, output directory `upload`.

Then follow the cutover order in `DNS-RECORDS.md`.

## Decisions still open

1. Domain: www.bodyfxmelbourne.com stays canonical? (bodyfxfl.com already forwards to it.)
2. Address: "Melbourne, FL 32904" (signature) vs "West Melbourne" (current home page).
3. Kinesiotaping: put under Physical Therapy, or drop it?
4. Movement Assessment: reuse the old "Sports Performance Assessment" text? (Used for now.)
5. Blog: owner-supplied posts, or drafts for review? (`blog.html` shows "No posts yet" for now.)
6. Photos: massage, hand therapy/splinting, shockwave, sports performance; headshots for Chris, Alexis, Lauren, Leigh.
7. Reviews: Google Business Profile link, or approved quotes?
8. Fonts: self-hosted Barlow Condensed + Inter (SIL Open Font License, via Fontsource). OK?
9. Map: embedded Google Map, or a "Get directions" link only? (Directions link only for now.)
10. Courtney's bio: the Staff page uses the staff-page wording ("drove her to starting this business in order to advocate..."); the old home page had a shorter version.
11. Per-service Jane booking links: service buttons go to the main booking page for now.
