# BevTrace Frontend

![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white) ![Angular Material](https://img.shields.io/badge/Angular_Material-22-757575?logo=angular&logoColor=white) ![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white) ![ngx-translate](https://img.shields.io/badge/i18n-ngx--translate-0D5C63) ![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

Angular frontend for BevTrace, a beverage logistics and traceability platform covering inventory, dispatch, traceability, IoT telemetry, incidents, analytics and subscriptions.

## Live demo

| Product | URL |
|---|---|
| Web application | https://bev-trace-front-end.vercel.app |
| Landing page | https://bev-trace-landing-page.vercel.app |
| RESTful API documentation (Swagger) | https://bevtrace-backend-production-fcb0f88f.up.railway.app/swagger-ui/index.html |

## Related repositories

| Product | Repository |
|---|---|
| Landing page | https://github.com/Codecraft-16692/BevTrace-LandingPage |
| Web services | https://github.com/Codecraft-16692/BevTrace-BackEnd |
| Project report | https://github.com/Codecraft-16692/BevTrace-Report |

## Technologies

- **Angular 22** with standalone components and lazy loaded routes.
- **Angular Material 22** for the user interface components.
- **ngx-translate 17** for internationalization: English by default and Spanish.
- **Chart.js 4 with ng2-charts 10** for the analytics charts.
- **TypeScript 6**.
- **Vercel** for hosting.

## Getting started

Install the dependencies:

```bash
npm install
```

Make sure the BevTrace backend is running at `http://localhost:8080` (see the `BevTrace-BackEnd` repository), then start the development server:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

The API base URL is set in `src/environments/environment.development.ts` (development) and `src/environments/environment.ts` (production). The backend allows `http://localhost:4200` through CORS by default; use its `CORS_ORIGINS` variable for other origins.

## Test accounts

Accounts of the deployed application:

| Role | Email | Password |
|---|---|---|
| Administrator | admin@bevtrace.com | Admin12345 |
| Logistics Manager | alex.rivera@bevtrace.com | Logistics1 |
| Warehouse Operator | maria.paz@bevtrace.com | Warehouse1 |

When the backend runs locally with the `dev` profile it only creates the administrator. New logistics managers and warehouse operators register with the sign-up form and can sign in after the administrator grants them a permission.

## Bounded contexts

| Folder | Contents |
|---|---|
| `iam` | Sign in, sign up, users and roles (admin) |
| `inventory` | Catalog and shrinkage, batch intake by code, shrinkage logging, reconciliation and discrepancies |
| `dispatch` | Dispatch queue, scheduling, classification, vehicle assignment, pallet validation, departure |
| `traceability` | Active routes map, checkpoints, delivery / rejection, history |
| `telemetry` | Connectivity dashboard (critical > 30 min), provisioning, read-only readings (auto-refresh) |
| `incident` | Anomaly detection, rules, incidents, corrective actions, notifications |
| `analytics` | KPI dashboard (OTIF, Fill Rate, ERI, rotation, shrinkage) and reports with CSV export |
| `subscription` | Plans, simulated payment, billing and admin view |
| `shared` | Layout, public bar, language switcher, landing page, dashboard, common components |

Each bounded context follows a DDD layered structure: `domain`, `application`, `infrastructure` and `presentation`.

## Building

```bash
ng build
```

The build artifacts are stored in the `dist/` directory. The production build optimizes the application for performance and speed.

## Deployment

Vercel builds and publishes the `main` branch as the production site. Every pull request gets a preview deployment.

## Branching and commits

The repository follows GitFlow: `main` holds the released versions, `develop` integrates the work, and each change is made in a `feature/*`, `fix/*` or `docs/*` branch that is merged into `develop` through a pull request. Commit messages follow Conventional Commits.

## Team - CodeCraft

| Name | Code |
|---|---|
| Mauricio Sebastian Castillo Yataco | U202113229 |
| Enrique Augusto Ochoa Prado | U202411222 |
| Alvar Lucas Córdova | U202324461 |
| Giuseppe Adrián Villanueva Rodríguez | U20221C554 |
| Diego Rances Rojas Huaranga | U20241E096 |

Software Engineering students at Universidad Peruana de Ciencias Aplicadas (UPC).
