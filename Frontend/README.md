# PinkPath frontend

The frontend is a React 19 single-page application built with Vite, React Router, TanStack Query, and Tailwind CSS. It provides the public landing experience and the authenticated PinkPath health-planning workspace.

## Available screens

- `/` — public landing page
- `/login` and `/register` — authentication
- `/onboarding` — profile setup
- `/dashboard` — greeting, quick actions, upcoming reminders, and latest journal notes
- `/reminders` — active reminder management with pagination/load more
- `/journal` — journal list with pagination/load more
- `/journal/new` and `/journal/:entryId/edit` — journal entry creation and editing
- `/appointment-prep` — appointment preparation and printable summary
- `/learn` — educational content
- `/settings` — account settings and logout

Authenticated screens are protected by `ProtectedRoute` and rendered inside the shared `AppLayout`. Page components are lazy-loaded in `src/App.jsx` so each route can load its own bundle.

## Development

```bash
npm install
npm run dev
```

The API defaults to `http://localhost:8000` in a local browser and to `https://pinkpath-3.onrender.com` from a non-local browser. To use another API origin locally, create `Frontend/.env`:

```dotenv
VITE_API_BASE_URL=http://localhost:8000
```

## Checks

```bash
npm run lint
npm run build
```

## Frontend conventions

- Use shared components from `src/components/ui` for buttons, fields, cards, errors, and loading states.
- Keep API calls in `src/api` and server-state behavior in hooks under `src/hooks`.
- Use TanStack Query keys that include the active account when cached data is account-specific.
- Preserve loading, empty, error, and success states when changing a data-driven screen.
- Keep authenticated data scoped to the current user and clear or invalidate cached data when authentication changes.
- Prefer native controls, semantic headings, visible keyboard focus, sufficient contrast, and reduced-motion-safe transitions.
- Keep medical copy informational, source-linked where appropriate, and clear that PinkPath does not diagnose or replace clinical care.
- Do not add zero-knowledge or end-to-end-encryption claims while journal content remains readable by the backend.

## Adding a new page

1. Add the page under `src/pages`.
2. Lazy-load it in `src/App.jsx` and add the route in the appropriate public or protected section.
3. Reuse the existing layout, design tokens, and shared UI components.
4. Add the API resource and query/mutation hook if the page needs server data.
5. Include loading, empty, error, keyboard-focus, and responsive states.
6. Run `npm run lint` and `npm run build` before committing.

For overall product architecture, backend setup, privacy boundaries, migration conventions, and the future roadmap, see the [root project README](../README.md).
