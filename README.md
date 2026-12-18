# PinkPath

PinkPath is a privacy-conscious breast-health companion. It helps people organize reminders, keep personal journal notes, prepare for appointments, and find plain-language educational information to support conversations with a clinician.

PinkPath is an active MVP in development. It is not a diagnostic tool and does not replace professional medical advice.

## What is implemented

### Public experience

- Landing page with product explanation, interactive examples, privacy-conscious copy, and medical-content guardrails.
- Responsive sign-in and sign-up screens with clear validation, loading, and server-error states.
- Valid destinations for the privacy, terms, and medical-disclaimer information presented by the product.

### Authenticated experience

- Protected dashboard with a personalized greeting, quick actions, the nearest three active reminders, and the latest journal notes.
- Onboarding for profile information used by guideline lookups.
- Reminder management for breast self-awareness and mammogram reminders.
- Paginated reminder list with load-more, loading, empty, error, and end-of-list states.
- Private journal entries with date, notes, optional body location, editing, deletion, and pagination/load-more behavior.
- Appointment preparation with a selected journal date range, reminder context, clinician-question prompts, and a printable summary.
- Learn page for educational content and trusted-source links.
- Settings and account actions, including logout and account deletion where enabled by the backend.

### Engineering foundations

- React 19, React Router, TanStack Query, Vite, and Tailwind CSS on the frontend.
- FastAPI, SQLAlchemy, Pydantic, JWT authentication, and PostgreSQL on the backend.
- Alembic migrations for schema and index changes.
- User-owned resources are filtered by the authenticated user on every backend request.
- Query indexes support the main journal, reminder, and guideline access patterns.
- Route-based frontend code splitting is used for page components.
- Reduced-motion, keyboard-focus, semantic structure, and responsive layout considerations are built into the shared UI and page designs.

## Privacy and medical-content boundaries

PinkPath currently stores readable account, reminder, profile, and journal data in the backend database so the service can validate, search, display, and export it. The product must not claim that the server cannot read journal content.

Current protections and expectations:

- Passwords are hashed before storage.
- Authenticated resources are scoped to the current account.
- JWT/session authentication is used for API access.
- Sensitive content is sent over the configured HTTPS deployment in production.
- Users should only record information they are comfortable storing in the service.
- Medical information is informational and should be verified with a qualified clinician and the cited source.

PinkPath does not provide a personal cancer-risk score, diagnosis, or treatment recommendation. Screening schedules and educational content should always retain their source and review date.

## Repository structure

```text
pinkPath/
├── Backend/
│   ├── raw/                 # FastAPI application, models, schemas, and routes
│   ├── alembic/             # Database migration environment and revisions
│   ├── tests/               # Focused backend contract tests
│   ├── requirements.txt
│   └── .env                 # Local-only secrets/configuration; do not commit
├── Frontend/
│   ├── src/api/             # API client and resource functions
│   ├── src/components/      # Shared layout and UI components
│   ├── src/context/         # Authentication context
│   ├── src/hooks/           # React Query data hooks
│   ├── src/pages/           # Public and authenticated screens
│   └── package.json
└── README.md
```

## Local development

### Backend

From `Backend/`:

```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create a local `.env` file. The backend expects a SQLAlchemy-compatible `DATABASE_URL`; a Neon connection string can be used directly.

```dotenv
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@HOST/DATABASE?sslmode=require
SECRET_KEY=replace-with-a-long-random-value
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Apply migrations and start the API:

```bash
alembic upgrade head
uvicorn raw.main:app --reload
```

Do not commit `.env`, database passwords, JWT secrets, or production connection strings.

### Frontend

From `Frontend/`:

```bash
npm install
```

Optionally configure the API origin in `Frontend/.env`:

```dotenv
VITE_API_BASE_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

## API overview

The backend exposes authenticated resources for:

- `/auth` and `/users/me` — login, registration, and current-user information.
- `/profiles` — the current user profile.
- `/reminder` — reminder CRUD, completion, active filtering, offset pagination, and `/reminder/upcoming` for bounded dashboard results.
- `/journal` — journal CRUD with `limit` and `offset` pagination.
- `/guidelines` — public and personalized guideline lookup.
- `/appointment-prep` — bounded appointment-preparation data for a selected date range.

Reminder and journal list responses are ordered deterministically where pagination is used. The frontend scopes cached reminder and journal data to the active account and clears cached data when authentication expires or changes.

## Validation and quality checks

Run the smallest relevant checks from the repository:

```bash
# Frontend
cd Frontend
npm run lint
npm run build

# Backend
cd ../Backend
python -m unittest discover -s tests -p 'test_*.py' -v
alembic upgrade head --sql > /tmp/pinkpath-alembic.sql
```

The backend tests currently cover normalized guideline lookup, explicit appointment-prep limits, upcoming-reminder pagination metadata, and deterministic reminder ordering. Add focused tests whenever a new API contract, pagination behavior, or security-sensitive flow is introduced.

## Database and migration conventions

- Treat existing migrations as immutable once they may have been applied.
- Add a new revision for every schema or index change.
- Provide a safe downgrade for reversible changes.
- Keep country values normalized consistently for indexed guideline lookup.
- Keep composite indexes aligned with real filters and sort orders.
- Verify migrations with `alembic upgrade head --sql` before applying them to a shared database.

## Product guardrails

- Do not add diagnosis, risk scoring, or treatment claims.
- Keep medical guidance source-linked and reviewable.
- Do not describe readable server-side storage as zero-knowledge or end-to-end encrypted.
- Preserve account isolation in API queries, browser caches, exports, and print views.
- Keep appointment-prep exports explicit about selected date ranges and any limits.
- Prefer accessible native controls, visible focus states, readable contrast, and reduced-motion support.

## Roadmap and future additions

Future work should be added incrementally, with a short product decision and a focused validation test for each new behavior.

### Near-term improvements

- Add broader integration tests for authentication, account isolation, CRUD flows, and API error states.
- Add browser-level tests for sign-in, onboarding, reminder pagination, journal pagination, and printable appointment summaries.
- Add a clinician-reviewed guideline seed/import workflow with validation for normalized countries and source metadata.
- Add production deployment documentation, environment checks, health checks, backups, and migration runbooks.
- Measure frontend performance and accessibility with Lighthouse or an equivalent CI check.
- Improve concurrent-list behavior with snapshot or cursor pagination if the product needs a stronger completeness guarantee than the current deterministic offset pagination.

### Planned product capabilities

- Export personal data in a user-controlled JSON format.
- Improve the one-page doctor-summary PDF/export workflow.
- Optional email or push reminders through a background-job system with explicit consent.
- PWA/offline support with a documented conflict and privacy model.
- Additional languages, beginning with the highest-priority user groups.
- Account recovery, session management, and clearer device/session controls.

### Longer-term privacy work

Client-side journal encryption is a possible future architecture, but it requires deliberate decisions about key derivation, recovery, multi-device access, search, exports, appointment preparation, and account deletion. Until those decisions are implemented and audited, PinkPath should continue to describe its current server-readable storage accurately.

## Contribution checklist

Before submitting a change:

1. Confirm the change is within PinkPath’s medical and privacy boundaries.
2. Reuse existing components, hooks, API conventions, and design tokens where practical.
3. Add or update focused tests for changed behavior.
4. Run frontend lint/build and the relevant backend tests/migration checks.
5. Check responsive behavior, keyboard access, visible focus, reduced motion, loading states, error states, and empty states.
6. Update this README when a feature, setup requirement, API contract, or future plan changes.
