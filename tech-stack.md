# Phase 1 — Existing Technology Stack

This records the stack after upgrading the starter to the requested Angular 18+ baseline.

## Framework, language, and runtime

| Area | Declared | Installed / observed |
| --- | --- | --- |
| Angular framework packages | `^18.2.14` | `18.2.14` |
| Angular CLI | `^18.2.14` | `18.2.21` |
| Angular build tooling | `^18.2.14` | `18.2.21` |
| TypeScript | `~5.4.5` | `5.4.5` |
| RxJS | `~7.8.0` | `7.8.2` |
| Zone.js | `~0.14.10` | `0.14.10` |
| Node.js in current environment | Not pinned in `package.json` | `20.17.0`; supported by the installed Angular 18 CLI. |
| npm in current environment | Not pinned in `package.json` | `10.8.2` |

Additional declared Angular packages are `@angular/animations`, `@angular/common`, `@angular/compiler`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, and `@angular/router`, all at `^18.2.14`. `tslib` is declared as `^2.3.0`.

## Build and test

- Angular CLI with the `@angular-devkit/build-angular:browser` builder.
- `npm start` runs `ng serve`; `npm run build` runs `ng build`; `npm test` runs `ng test`.
- Production is the default build configuration; output is `dist/mahamuni-homeopathy-hospital`.
- Production budgets: initial bundle warning at 500 kB / error at 1 MB; component style warning at 2 kB / error at 4 kB.
- Unit-test stack: Jasmine `~4.6.0`, `@types/jasmine` `~4.3.0`, Karma `~6.4.0`, `karma-jasmine` `~5.1.0`, `karma-chrome-launcher` `~3.2.0`, `karma-coverage` `~2.2.0`, and `karma-jasmine-html-reporter` `~2.1.0`.
- `tsconfig.json` enables strict TypeScript and strict Angular template checking; it targets ES2022.

## Architecture facts

- Module-based Angular bootstrap (`platformBrowserDynamic` → `AppModule`) with routes for the site's page experiences.
- Typed local page/article data is read through an injectable Angular service.
- The appointment form validates in the browser only and does not send or persist entered data.
- No backend client, database/ORM, authentication, or state-management dependency is present.
- No Angular SSR/prerender package or Vercel-specific configuration is present in the inspected project files.

## Version finding

The starter was upgraded sequentially from Angular 16 through 17 to Angular 18.2.14 using Angular CLI migrations. The locally installed CLI/build tooling is 18.2.21; Node 20.17.0 is reported supported by that CLI. The dependency baseline and application build/test checks passed after the upgrade.
