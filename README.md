# BevTrace Frontend

Angular frontend for BevTrace, a beverage logistics and traceability platform covering inventory, dispatch, traceability, IoT telemetry, incidents, analytics and subscriptions.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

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

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
