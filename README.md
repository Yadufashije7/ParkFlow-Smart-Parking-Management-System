# ParkFlow Attendant

ParkFlow is a responsive React and Vite frontend for a digital parking management system. It uses mock data and React state to simulate parking operations.

## Features

- Role-aware login for Owner, Manager, Attendant and Cashier
- Parking dashboard with live total, available and occupied statistics
- Parking slot filters and occupied-slot protection
- Vehicle entry registration with validation and photo preview
- Active parking sessions search
- Reports with date and lot filters, search and CSV export
- Responsive desktop, tablet and smartphone layouts
- PWA manifest metadata for future service-worker implementation

## Run locally

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm test
npm run build
```

## Demo login

Enter any email or phone number and a password of at least 6 characters. Select a role before signing in.

Owner and Manager roles can access all modules. Attendants access parking operations, while Cashiers access dashboard, sessions and reports.

## Test coverage

The Vitest suite covers login validation, role navigation, slot filtering, duplicate prevention, vehicle registration, active-session search and report filtering/CSV export.

## GitHub Actions

The workflow in `.github/workflows/ci.yml` runs linting, automated tests and the production build on pushes and pull requests.
