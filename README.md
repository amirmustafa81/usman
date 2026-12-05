# Unique Lab

A complete Next.js App Router agency website built from the supplied Unique Lab brief. Includes a responsive homepage, three service detail pages, five clearly labeled concept case studies, a filterable portfolio, categorized technology explorer, about page, three editorial articles, inquiry form, legal drafts, custom error/loading views, SEO metadata, sitemap, robots configuration, and proposed SVG branding.

## Run locally

Requires Node.js 20.9+ and npm. The lockfile records installed versions.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [the local preview](http://localhost:3000). Self-hosted Inter and Space Grotesk fonts require no Google Fonts connection at runtime. All illustrations are lightweight HTML/CSS/SVG interface compositions. No stock photos, remote image hosts, analytics, or advertising trackers are included.

## Project structure

- `src/app/[[...slug]]/page.tsx`: typed, statically generated page routing and per-page metadata. Unknown routes produce the custom 404.
- `src/components/sections.tsx`: homepage and reusable marketing sections.
- `src/components/pages.tsx`: individually composed inner-page layouts.
- `src/components/ui.tsx`: navigation, gallery filters, tabs, industry explorer, FAQ, form, and footer.
- `src/components/artwork.tsx`: original interface compositions and service illustrations.
- `src/lib/content.ts`: services, concepts, industries, technology options, articles, and FAQ content.
- `src/app/globals.css`: shared design tokens and responsive styles, with Tailwind available through PostCSS.
- `src/app/api/inquiry/route.ts`: server validation and webhook delivery.
- `public/brand/`: proposed light/dark SVG logos, monogram/favicon, and SVG social asset.
- `src/app/opengraph-image.tsx`: generated PNG social image.
- `PRODUCT.md` and `DESIGN.md`: durable product truth and design system.

## Inquiry delivery

The unconfigured preview deliberately returns HTTP 503 and never shows a successful delivery. Configure these server environment variables on the host:

| Variable                   | Purpose                                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`     | Final canonical origin, including `https://`; also used for same-origin validation, sitemap, and indexing. Leave blank in an unapproved preview. |
| `INQUIRY_WEBHOOK_URL`      | Trusted HTTPS endpoint that accepts a JSON inquiry and returns 2xx **only after it has successfully delivered or durably accepted the inquiry**. |
| `INQUIRY_WEBHOOK_TOKEN`    | Optional bearer token for that endpoint; server only.                                                                                            |
| `UPSTASH_REDIS_REST_URL`   | Optional HTTPS REST endpoint for a shared Upstash-compatible rate limiter.                                                                       |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only credential for the shared limiter.                                                                                                   |

Payload: `name`, `email`, `company`, `phone`, `service`, `budget`, `timeline`, `description`, `consent`, `receivedAt`, `source`. The honeypot and timing values are not forwarded. The webhook can be a small authenticated email gateway or lead-management endpoint. No email recipient has been invented or configured.

Both client and Zod server validation protect the fields. The endpoint also checks origin/content type, caps the request stream at 20 KB, uses a honeypot and elapsed-time check, limits requests to five per 15 minutes, applies a 12-second delivery timeout, and rejects webhook redirects. A failed or uncertain delivery preserves form values for retry. A successful submission requires a backend 2xx response.

The default rate limiter is **process-local**, suitable for development or a single server. Configure the shared limiter before multi-instance/serverless deployment. Ensure your reverse proxy overwrites `X-Forwarded-For` with a trustworthy client address; do not accept arbitrary client-supplied forwarding headers. A public high-volume deployment may also need an owner-selected challenge provider. Never put webhook credentials in `NEXT_PUBLIC_` variables.

The contact page is pre-rendered. Configure delivery variables before building and rebuild after changing configuration so its development notice matches the endpoint.

## Validation

```sh
npm run typecheck
npm run build
# While the unconfigured preview server is running:
npm test
```

The ten inquiry endpoint tests cover origin rejection, unsupported content types, malformed JSON, invalid email, consent, honeypot, timing, payload size, absent delivery configuration, and rate limiting. Four additional checks cover all 20 page routes, unique titles, internal links, primary headings, the custom 404, preview indexing, social images, and security headers. Use `TEST_BASE_URL` to test another local port. These tests intentionally target an **unconfigured local preview**, not a live lead endpoint.

Manual browser checks covered desktop and 390px mobile homepage composition, mobile navigation, portfolio filtering, inquiry validation and loading/error feedback. All authored page routes and local links were checked over HTTP. Lighthouse targets (performance 90+, accessibility 95+, SEO 95+) and Core Web Vitals remain measurement targets; no scores or field metrics are claimed. Test the final production deployment with real content, an accessibility audit, keyboard use, and target devices.

## Deployment

Use a host supporting Next.js 16 App Router and Node server routes, such as a configured Next.js hosting environment or a Node.js server. This project is not a static-export-only app because inquiry delivery requires a server.

1. Complete the items in `OWNER-INFORMATION.md`, especially the legal notice and delivery destination.
2. Configure the final production origin and server-only delivery secrets in the host's environment settings.
3. Configure shared rate limiting for multi-instance hosting and trusted proxy headers.
4. Install with `npm ci`, build with `npm run build`, then run `npm start` (default port 3000; set `PORT` as needed).
5. Use HTTPS at the reverse proxy and verify that same-origin form requests reach the endpoint correctly.
6. Send a controlled test inquiry, confirm actual receipt, then verify server error/timeout paths.
7. Verify canonical URLs, `/robots.txt`, `/sitemap.xml`, and `/opengraph-image` on the final origin. Without an origin configured, indexing is disabled deliberately.
8. Run production Lighthouse and accessibility checks. Review deployment logs without logging inquiry content or credentials.

No site has been registered or publicly deployed from this workspace. Hosting tools and credentials were not available in the session.

## Authenticity and remaining decisions

All five projects are self-initiated **concepts** with illustrative interface data. They are not client work, live applications, or evidence of business outcomes. The technology list is a discussion guide pending company confirmation. The brand identity is preliminary. No client logos, testimonials, statistics, awards, employee profiles, business addresses, phone numbers, email addresses, or social accounts have been fabricated. Legal pages are clearly labeled drafts and require owner review before public launch.
