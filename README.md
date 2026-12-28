# mgalvan.dev — Marco Galván

Personal site of Marco Galván, Software Engineer & Product Builder. It brings together technical writing, professional experience, and independent products such as Marfen, a retail management product in production.

The site is a static bilingual Astro project with a Vercel Action for contact. Spanish is the primary editorial language. The original service routes and their publication history are recorded in `docs/seo/organic-growth-v1.md`.

## Routes

| Route | Content |
| :--- | :--- |
| `/` | English Home |
| `/es/` | Spanish Home |
| `/work/marfen/` | English Marfen case study |
| `/es/trabajos/marfen/` | Spanish Marfen case study |
| `/cv/en/` | English CV |
| `/cv/es/` | Spanish CV |
| `/en`, `/en/` | Permanent redirect to `/` |

Both homes share the same anchors in both languages:

`Hero → #projects / #products → #services (engineering) → #process → #about → #articles → #contact`

Navigation follows Products, Notes, About me, and Contact. The language switch keeps the current home section when possible and opens the equivalent localized Marfen case from the case page. The service and partnership routes remain published. The home offers CV requests by email, and the existing CV pages and PDFs remain available by direct URL. Phase 2 must review the privacy and currency of the public CV content in both HTML and PDF before those routes are promoted.

## Architecture

```text
/
├── public/                    # favicons, profile.jpg, og-image.{svg,png}, robots.txt, CV PDFs, logos
├── scripts/
│   ├── fixtures/                 # content and contract test fixtures
│   ├── *.test.mjs                  # Node contract and unit tests (pnpm test)
│   ├── e2e/                        # Playwright browser tests against astro dev (pnpm test:e2e)
│   ├── qa/                         # responsive captures and lab metrics (pnpm qa:screens, qa:lab)
│   ├── verify-services-v1-seo-output.mjs
│   └── export-cv.mjs
├── src/
│   ├── actions/
│   │   ├── index.ts           # contact Astro Action (Resend)
│   │   └── contact-input.mjs  # schema, localized validation, email and idempotency helpers
│   ├── components/            # personal home, case study and shared contact
│   ├── data/
│   │   ├── routes.mjs            # published route and translation registry
│   │   ├── cv/                # CV-only source data
│   │   ├── marfen-case.ts     # bilingual Marfen case study
│   │   └── service-ids.mjs    # contact topics and legacy service IDs
│   ├── dictionaries/          # localized metadata and contact content
│   ├── layouts/               # Home and CV layouts (tokens, SEO, analytics)
│   ├── models/                # dictionary contract
│   └── pages/                 # bilingual homes, Marfen case studies and CVs
└── package.json
```

`src/components/studio/` renders the personal home. `src/components/studio-case/` renders the case study using `src/data/marfen-case.ts`. The contact form lives in `src/components/contact-cta/`.

## Stack and infrastructure

- Astro 7 with static output and TypeScript, CSS Modules and global tokens in `Layout.astro`.
- `@astrojs/vercel` only exposes Astro's Action boundary; pages are prerendered.
- `@astrojs/sitemap` and `public/robots.txt` for discovery.
- `@vercel/analytics` and `@vercel/speed-insights` in the Home layout.
- Node 24 LTS. `.nvmrc` and the Docker build stage pin `24.14.0`. Vercel uses the managed `24.x` release selected by `engines.node` in `package.json`. Astro 7.4.7 requires Node `>=22.23.4`.
- The `Dockerfile`/`nginx.conf` path is not supported: it copies `dist/`, but the adapter writes pages to `dist/client/` and the contact Action needs the Vercel function.

The shared layout provides canonical URLs, reciprocal hreflang, Open Graph and Twitter metadata, and JSON-LD for Marco as `Person`, the `WebSite`, and Marfen as a `SoftwareApplication` created by Marco.

## Contact runtime

`contact-cta.astro` renders the form with name, email, optional company, optional contact reason, and a message. Its script validates the fields with localized messages and sends `FormData` to `actions.contact`. The Action validates again with `contactInputSchema`, ignores honeypot submissions, and sends through Resend with `replyTo` set to the sender's email.

- Name accepts 2–100 characters, email up to 254, company up to 120, and message 10–2000. The existing `service` field carries the contact reason. Legacy `?service=…#contact` links still select their specific topic.
- Every form load gets a `submissionId`. The Resend idempotency key is a hash of that id plus the content, so a retry of the same inquiry is not delivered twice and an edited inquiry is sent normally.
- `security.actionBodySizeLimit` is 32 KB and Astro's origin check rejects cross-origin posts.
- Success is shown only after the Action responds without error and is announced in a persistent `role="status"` region. Errors keep the values, receive focus and offer the email address as an alternative; a server-reported failure renews the `submissionId` so the retry is not stuck behind a cached idempotent error.
- A short privacy notice next to the button explains the use of the data and that messages travel through Resend.

The Action reads only `RESEND_API_KEY` and `RESEND_FROM_EMAIL` on the server; the recipient is `CONTACT_EMAIL_ADDRESS` in `src/consts.ts`. The WhatsApp destination is the confirmed commercial number `5493855205726`.

## Analytics

`analytics-events.astro` sends Vercel custom events from `data-analytics-*` attributes and the contact result. Events and parameters are whitelisted in `analytics-payload.mjs`:

| Event | Trigger | Parameters |
| :--- | :--- | :--- |
| `contact_cta_click` | Contact in the home navigation or Marfen case | `locale`, `placement` |
| `service_cta_click` | Historical event retained in the schema | `locale`, `placement`, `service_id` |
| `product_click` | Hero products CTA or Marfen link | `locale`, `placement` |
| `external_contact_click` | Instrumented email and WhatsApp links | `locale`, `placement`, `channel` |
| `contact_submit_success` | Action confirmed, once per valid submission | `locale`, `service_id` (contact reason) |
| `contact_submit_error` | Validation or delivery error from the Action | `locale` |

No names, emails, companies or messages are sent. Vercel records custom events only on Pro and Enterprise plans; on Hobby these calls are ignored and only page views and Speed Insights are available, so leads are measured in the manual pipeline.

## Commands

Run `nvm use` before running the project commands. Use pnpm `11.24.0`, pinned in `package.json`. For a fresh checkout, run `pnpm install --frozen-lockfile` to install the committed dependency versions. To use the pnpm pin on Vercel, verify that Corepack is enabled for the target environment.

| Command | Action |
| :--- | :--- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the Astro development server |
| `pnpm check` | Run `astro check` |
| `pnpm test` | Run Node contract and unit tests |
| `pnpm test:e2e` | Run Playwright browser tests against a temporary `astro dev` without mail credentials |
| `pnpm build` | Generate the static site, sitemap and Vercel output |
| `pnpm verify:seo` | Validate generated metadata, canonical, hreflang, JSON-LD, sitemap, robots and the Vercel static/Action boundary |
| `pnpm qa:screens <url> <dir>` | Capture `/` and `/es/` at seven widths and report overflow, anchors, headings and touch targets |
| `pnpm qa:lab <url> <dir> [runs]` | Measure throttled mobile FCP, LCP, CLS, TBT and transfer size |
| `pnpm export:cv` | Generate printable CV PDF variants |

Release validation (build from a clean output; `dist/` and `.vercel/output/` are generated and ignored):

```sh
pnpm check
pnpm test
pnpm test:e2e
rm -rf dist .vercel/output && pnpm build
pnpm verify:seo
git diff --check
```

The publication and rollback procedure, the security review and the release criteria live in `docs/seo/organic-growth-v1.md` ("Release Readiness"). On Vercel Preview deployments (staging) the contact Action answers success without sending email, and pages are served with `noindex`; real delivery can only be checked in production. Never promote a Preview deployment to production.

For local captures serve the build with `python3 -m http.server 4322 --bind 127.0.0.1 --directory .vercel/output/static`. Captures go to `.qa/`, which is not versioned.

Do not commit `dist/`, `.vercel/`, `.qa/` or a local `.env`. After each deployment, send one controlled inquiry with synthetic data and confirm it reaches the inbox.

## Assets

The founder portrait, Puente mark and authorized synthetic Marfen demo screenshots are in `public/studio/`. Screenshot figures are demonstration data, not customer results. Marfen links to https://marfen.com.ar/. The site does not publish studio prices, customer counts, testimonials or client names.

## License

Personal use — all rights reserved.
