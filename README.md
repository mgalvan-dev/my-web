# Marco Galván — Independent Software Consulting

Commercial website for Marco Galván, an independent technology partner who builds websites, automates workflows and develops custom software for businesses. It also presents Marfen, his own retail management product.

The site is a static bilingual Astro project deployed to Vercel. The approved content and acceptance criteria live in `docs/product/WEBSITE_SPEC.md` (v1.1) and the execution plan in `docs/plans/IMPLEMENTATION_PLAN.md`.

## Routes

| Route | Content |
| :--- | :--- |
| `/` | English Home |
| `/es/` | Spanish Home (share this URL with Spanish-speaking prospects) |
| `/cv/en/` | English CV |
| `/cv/es/` | Spanish CV |
| `/en`, `/en/` | Permanent redirect to `/` |

Both Homes follow the WEBSITE_SPEC v1.1 order, with the same anchors in both languages:

`Hero → #outcomes → #services → #projects → #products → #process → #about → #faq → #contact`

Navigation: Services · Projects · Products · About · Contact. The language switch keeps the current section when the URL has one of those anchors. CV routes remain available but are not linked from the Home.

## Architecture

```text
/
├── public/                    # favicons, profile.jpg, og-image.{svg,png}, robots.txt, CV PDFs, logos
├── scripts/
│   ├── fixtures/website-spec.mjs   # approved ES/EN copy used by the contract tests
│   ├── *.test.mjs                  # Node contract and unit tests (pnpm test)
│   ├── e2e/                        # Playwright browser tests against astro dev (pnpm test:e2e)
│   ├── qa/                         # responsive captures and lab metrics (pnpm qa:screens, qa:lab)
│   ├── verify-services-v1-seo-output.mjs
│   └── export-cv.mjs
├── src/
│   ├── actions/
│   │   ├── index.ts           # contact Astro Action (Resend)
│   │   └── contact-input.mjs  # schema, localized validation, email and idempotency helpers
│   ├── components/            # one folder per section; faq/ is the only new component
│   ├── data/
│   │   ├── cv/                # CV-only source data
│   │   └── service-ids.mjs    # shared service ids for UI, Action and analytics
│   ├── dictionaries/          # Home content: en.json and es.json
│   ├── layouts/               # Home and CV layouts (tokens, SEO, analytics)
│   ├── models/                # dictionary contract
│   └── pages/                 # index.astro, es/index.astro, cv/en.astro, cv/es.astro
└── package.json
```

Section components keep their historical folder names. The dictionary keys follow the spec ids:

| Spec id | Component | Dictionary key |
| :--- | :--- | :--- |
| home | `hero/` | `hero` |
| outcomes | `problem/` | `outcomes` |
| services | `capabilities/` | `services` |
| projects | `professional-work/` + `product-card/` | `projects` |
| products | `featured/` + `marfen-case/` | `products` |
| process | `process/` | `process` |
| about | `experience-summary/` | `about` |
| faq | `faq/` | `faq` |
| contact | `contact-cta/` | `contact` |

## Stack and infrastructure

- Astro 7 with static output and TypeScript, CSS Modules and global tokens in `Layout.astro`.
- `@astrojs/vercel` only exposes Astro's Action boundary; pages are prerendered.
- `@astrojs/sitemap` and `public/robots.txt` for discovery.
- `@vercel/analytics` and `@vercel/speed-insights` in the Home layout.
- Node 22 (`.nvmrc`); Astro requires Node ≥ 22.12.
- The `Dockerfile`/`nginx.conf` path is not supported: it copies `dist/`, but the adapter writes pages to `dist/client/` and the contact Action needs the Vercel function.

The Home layout provides canonical URLs, reciprocal hreflang (`x-default` → `/`), Open Graph/Twitter metadata and `ProfilePage`/`Person` JSON-LD with the localized services as `knowsAbout`. It does not declare an employer.

## Contact runtime

`contact-cta.astro` renders the form (name, email, optional company, optional service, message) with `novalidate`: its script validates on the client with the localized messages from the dictionary, then sends `FormData` to `actions.contact`. The Action validates again with `contactInputSchema` (same limits and localized messages), ignores honeypot submissions and sends through Resend with `replyTo` set to the lead's email.

- Limits: name 2–100, email ≤ 254, company ≤ 120, message 10–2000 characters; `service` is one of the five service ids or `unsure`.
- Every form load gets a `submissionId`. The Resend idempotency key is a hash of that id plus the content, so a retry of the same inquiry is not delivered twice and an edited inquiry is sent normally.
- `security.actionBodySizeLimit` is 32 KB and Astro's origin check rejects cross-origin posts.
- Success is shown only after the Action responds without error and is announced in a persistent `role="status"` region. Errors keep the values, receive focus and offer the email address as an alternative; a server-reported failure renews the `submissionId` so the retry is not stuck behind a cached idempotent error.
- A short privacy notice next to the button explains the use of the data and that messages travel through Resend.

The Action reads only `RESEND_API_KEY` and `RESEND_FROM_EMAIL` on the server; the recipient is `CONTACT_EMAIL_ADDRESS` in `src/consts.ts`. The WhatsApp destination is the confirmed commercial number `5493855205726`.

## Analytics

`analytics-events.astro` sends Vercel custom events from `data-analytics-*` attributes and the contact result. Events and parameters are whitelisted in `analytics-payload.mjs`:

| Event | Trigger | Parameters |
| :--- | :--- | :--- |
| `contact_cta_click` | Hero, navigation, services and about calls to contact | `locale`, `placement` |
| `service_cta_click` | “Explore services” and each service card | `locale`, `placement`, `service_id` |
| `product_click` | Marfen link | `locale`, `placement` |
| `external_contact_click` | Email, WhatsApp and LinkedIn links | `locale`, `placement`, `channel` |
| `contact_submit_success` | Action confirmed, once per submission; honeypot submissions are not counted | `locale`, `service_id` |
| `contact_submit_error` | Validation or delivery error from the Action | `locale` |

No names, emails, companies or messages are sent. Vercel records custom events only on Pro and Enterprise plans; on Hobby these calls are ignored and only page views and Speed Insights are available, so leads are measured in the manual pipeline.

## Commands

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

Release validation:

```sh
pnpm test
pnpm test:e2e
pnpm check
pnpm build
pnpm verify:seo
git diff --check
```

For local captures serve the build with `python3 -m http.server 4322 --bind 127.0.0.1 --directory .vercel/output/static`. Captures go to `.qa/`, which is not versioned.

Do not commit `dist/`, `.vercel/`, `.qa/` or a local `.env`. After each deployment, send one controlled inquiry with synthetic data and confirm it reaches the inbox.

## Assets

Use the assets that exist in `public/`. Marfen links to https://marfen.com.ar/. The site does not publish prices, metrics, customer counts, testimonials or client names.

## License

Personal use — all rights reserved.
