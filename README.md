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

Production output is written to `dist/mahamuni-homeopathy-hospital`.

## Application structure

- `src/app/features/` contains Home, shared informational pages, appointment preview and not-found experiences.
- `src/app/shared/` contains the responsive site header and footer.
- `src/app/models/`, `src/app/data/`, and `src/app/services/` define typed content contracts and local content access.
- `src/app/app-routing.module.ts` defines the page routes.

The appointment form is a client-side preview only. It does not submit or persist entered data. A secure booking integration and verified contact details are required before online booking can be enabled.

Medical content, practitioner details, hospital contact information, approved imagery, search-engine metadata, prerendering and hosting-specific configuration remain subject to their respective review and implementation phases.
