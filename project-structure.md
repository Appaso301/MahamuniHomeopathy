# Phase 1 — Project Structure and Architecture

## Current repository state

- **Project type:** frontend-only Angular single-page application.
- **Repository root:** `mahamuniHomeopathyHospital/`.
- **Source root:** `src/`.
- **Current feature domains:** Home, About, Doctors, Treatments, Conditions, Gallery, Health Articles, Appointment Request, and Contact.
- **Current layers:** application shell and routing; shared header/footer; feature pages; typed local content data and injectable content service; appointment form; global design styles; and focused component tests. No backend or persistence layer exists.
- **Source organization:** `src/app/features/` contains the page experiences; `src/app/shared/` contains the common site header and footer; `src/app/models/`, `src/app/data/`, and `src/app/services/` hold contracts, local content, and content access. `src/assets/` currently contains only `.gitkeep`.

## Existing entry points and configuration

| File | Current role |
| --- | --- |
| `src/main.ts` | Bootstraps `AppModule` using `platformBrowserDynamic`. |
| `src/app/app.module.ts` | Declares the root component and imports `BrowserModule` and `AppRoutingModule`. |
| `src/app/app-routing.module.ts` | Declares the home, informational, article, appointment, contact, and not-found routes. |
| `src/app/app.component.ts` | Renders the shared site header, router outlet and footer. |
| `src/index.html` | Browser document and `<app-root>` mount point. |
| `src/styles.css` | Design tokens, accessibility defaults, and imports for the global site component styles. |
| `angular.json` | Angular CLI build, serve, test targets, asset/style inputs, production budgets, and `dist/mahamuni-homeopathy-hospital` output path. |
| `tsconfig.json`, `tsconfig.app.json`, `tsconfig.spec.json` | Shared strict TypeScript/compiler settings and app/test compilation boundaries. |
| `package.json` / `package-lock.json` | npm scripts and dependency declarations / resolved dependency tree. |
| `src/app/app.component.spec.ts` | Jasmine/Karma test for the shared application shell. |

## Implemented source layout

Feature experiences are routed separately and share a data-driven content page for repeated informational layouts. Local page content is accessed through an injectable service, leaving a boundary for a future API implementation without introducing backend dependencies.

```text
src/app/
  app.component.*                 # application shell
  app-routing.module.ts           # top-level routes
  app.module.ts                   # NgModule composition
  features/
    appointments/                 # client-only request preview
    content-page/                 # data-driven informational/article pages
    home/
    not-found/
  shared/
    site-header/
    site-footer/
  models/                         # typed hospital/content/form contracts
  data/                           # local, typed content
  services/                       # injectable content access
src/assets/
```

Visual styles are centralized and imported from feature style files to preserve the existing Angular component-style budget. Do not create backend, database, or patient-record modules in this frontend-only phase.

## Application route map

| Path | Page | Notes |
| --- | --- | --- |
| `/` | Home | Landing page and links to key sections. |
| `/about` | About Us | Unknown hospital details are explicitly marked as pending. |
| `/doctors` | Doctors | Practitioner credentials/details are not invented. |
| `/treatments` | Treatments | Treatment information is pending qualified clinical review. |
| `/conditions` | Diseases and Conditions | Informational disclaimer; no diagnosis or treatment claims. |
| `/gallery` | Gallery | No unapproved or patient imagery is shown. |
| `/articles` | Health Articles | Local typed article list. |
| `/articles/:slug` | Article detail | Unknown slugs redirect to `/not-found`. |
| `/appointments` | Appointment Request | Browser-only preview; no data is sent or persisted. |
| `/contact` | Contact Us | Missing contact/address/hours are marked as not provided. |
| `/not-found`, `**` | Not Found | Branded page; unknown routes redirect to `/not-found`. |

The shared shell includes a responsive, keyboard-operable navigation control, skip link, footer and router outlet. Route title metadata is set for the page views.

## Implemented data contracts

There is no existing application data model, database, or backend API. These are frontend content/form contracts to guide subsequent implementation; they must not be presented as verified hospital facts.

- `HospitalProfile`: `name`, `location`, and optional `address`, `phone`, `email`, `hours`. Only the supplied name and Maharashtra location are populated.
- `DoctorProfile`: `id`, `name`, `qualifications`, `specialties`, `biography`, optional `imageUrl`.
- `Treatment`: `id`, `slug`, `title`, `summary`, `description`.
- `ConditionInformation`: `id`, `slug`, `name`, `overview`, `disclaimer`.
- `GalleryItem`: `id`, `imageUrl`, `altText`, `caption`.
- `HealthArticle`: `id`, `slug`, `title`, `summary`, section headings/paragraphs, review status, and optional `reviewedBy` and `publishedAt`. Current patient guides are marked as pending clinical review.
- `AppointmentRequest`: `name`, `phone`, `preferredDate`, `preferredTime`, optional `reason`. The current preview form does not construct, send, or persist a request; values are cleared after its local validation.

`SiteContentService` currently reads local typed content and can later be replaced or extended by an API-backed source. Appointment submission needs a separate secure integration before the UI can represent a real booking.

## Open architectural gate

The app now targets Angular 18.2 and retains NgModule bootstrap. Prerender/SSR, canonical metadata, structured data, sitemap/robots, and Vercel deep-link configuration remain for the SEO/hosting phase; no deployment configuration has been changed here.
