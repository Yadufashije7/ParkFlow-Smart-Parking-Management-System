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

## Deploy to Vercel

This project includes `vercel.json` with the Vite framework, install/build commands and `dist` output directory. To connect it:

1. Push this project to a GitHub repository.
2. Sign in at [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository and approve Vercel's GitHub access if prompted.
4. Confirm the detected settings: framework **Vite**, install command `npm install`, build command `npm run build`, output directory `dist`.
5. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL after the build completes.
6. To deploy later changes automatically, push commits to the connected repository. The production branch is normally `main`; set it in Vercel's project Git settings if you want to use another branch.

No environment variables are required for this mock-data frontend. Do not configure `VITE_API_URL` unless the app is changed to use a real API.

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
