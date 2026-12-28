# Mahamuni Homeopathy Hospital

Responsive, frontend-only website for Mahamuni Homeopathy Hospital in Maharashtra, India. Built with Angular 18. The site uses typed local content; unknown hospital details remain marked as pending rather than being invented.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build and test

```bash
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

Production output is written to `dist/mahamuni-homeopathy-hospital`. The build creates `sitemap.xml` and adds its URL to `robots.txt` when `SITE_ORIGIN` is set to the hospital's verified production origin. Without it, the build succeeds but skips sitemap generation; no domain is assumed.

For a local production-style build, set `SITE_ORIGIN` before running `npm run build`. Configure the same variable in Vercel's production build environment. The generated sitemap includes the published static routes and patient-guide slugs; update `scripts/generate-sitemap.mjs` when published routes change.

The SEO service updates document titles, descriptions, robots directives and canonical URLs on client-side navigation. Canonicals use the configured `SITE_ORIGIN`; local builds fall back to the current browser origin. The JSON-LD organization markup contains only the hospital name and the supplied Maharashtra location.

### Search Console and prerendering

After the official domain is configured and deployed, add that domain property in Google Search Console, verify ownership through the method Google provides, and submit `/sitemap.xml`. Do not add a verification token until one has been issued for the hospital's account.

The site is currently a static Angular SPA with Vercel rewrites, not an Angular-prerendered build. Its mostly local, structured content makes prerendering a suitable next SEO improvement, but enabling Angular SSR/prerender tooling was not completed in this phase. Re-evaluate it before deployment if search crawlers need route content in the initial HTML; it should remain a static build and must not introduce a runtime backend.

## Application structure

- `src/app/features/` contains Home, shared informational pages, appointment preview and not-found experiences.
- `src/app/shared/` contains the responsive site header and footer.
- `src/app/models/`, `src/app/data/`, and `src/app/services/` define typed content contracts and local content access.
- `src/app/app-routing.module.ts` defines the page routes.

The appointment form is a client-side preview only. It does not submit or persist entered data. A secure booking integration and verified contact details are required before online booking can be enabled.

Patient guides are general drafts marked as pending clinical review; they do not make treatment-effect claims. Practitioner details, hospital contact information and approved imagery remain placeholders until verified.
