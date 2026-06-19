# Drive Trip Logger

A small full-stack web app for ROVE customers to log driving trips and mark the memorable ones.

## How to run it

1. Copy the environment file:

```bash
cp .env.example .env
```

2. Start the full stack:

```bash
docker compose up --build
```

3. Open the app:

- Frontend: http://localhost:3000
- API health check: http://localhost:4000/health

No local Node.js, database, or toolchain install is required.

## Tech stack and why

- **Frontend:** Next.js (App Router) with TypeScript and Tailwind CSS for a polished, responsive UI that matches the assignment requirement.
- **Backend:** Node.js with Express and TypeScript for a small, readable REST API with clear separation from the frontend.
- **Database:** PostgreSQL because trip data is relational, easy to sort/filter, and simple to aggregate for the summary card.

## What I would do next

- Add seed data and basic API tests.
- Improve form validation messaging from the API field-level errors.
- Add optimistic UI updates for memorable toggles and deletes.
- Polish mobile spacing further and add keyboard shortcuts for power users.

## Anything that broke or felt off

- The memorable filter currently reloads from the API instead of client-side filtering; this keeps the list and summary in sync, but adds an extra request on filter change.
- Date/time inputs rely on browser `datetime-local`, which can vary slightly across browsers.
- No pagination yet; fine for a demo, but not production-ready for large trip histories.
