# VitalMotion — Premium Physiotherapy Clinic Website

A production-ready, full-stack physiotherapy clinic website. Patients can browse
services, learn about the physiotherapist, and book an **online or offline**
consultation. On submission, the backend saves the request, creates a Google
Calendar event (with an auto-generated **Google Meet** link for online
sessions), and emails both the patient and the physiotherapist.

- **Frontend:** Next.js 14 (App Router) · Tailwind CSS · shadcn/ui-style components · TypeScript
- **Backend:** Python FastAPI · SQLAlchemy · Google Calendar API · SMTP email
- **Deployment:** Frontend → Vercel · Backend → Render

Design language: a deep teal / warm-ochre "clinical trust" palette, Fraunces +
Manrope typography, glassmorphism cards, and a signature **Recovery Arc**
motif (an animated curve representing a patient's progress from injury to
restored function) used across the hero, appointment page and about page.

---

## 1. Folder Structure

```
physio-clinic/
├── frontend/                      # Next.js app (deploy to Vercel)
│   ├── app/
│   │   ├── layout.tsx             # Root layout, fonts, SEO metadata
│   │   ├── globals.css            # Design tokens (light/dark), glass utilities
│   │   ├── page.tsx                # Home page
│   │   ├── services/page.tsx       # Services page
│   │   ├── appointment/page.tsx    # Booking page
│   │   ├── contact/page.tsx        # Contact page (Maps + WhatsApp)
│   │   ├── about/page.tsx          # About the doctor
│   │   ├── sitemap.ts / robots.ts  # SEO
│   ├── components/
│   │   ├── ui/                     # button, card, input, select, label, textarea, badge
│   │   ├── navbar.tsx, footer.tsx
│   │   ├── hero.tsx, recovery-arc.tsx
│   │   ├── service-card.tsx, testimonial-section.tsx
│   │   ├── appointment-form.tsx
│   │   ├── theme-provider.tsx, theme-toggle.tsx
│   ├── lib/
│   │   ├── utils.ts, api.ts, services-data.ts
│   ├── public/                     # static assets (add doctor-portrait.jpg)
│   ├── package.json, tailwind.config.ts, tsconfig.json, next.config.mjs
│   └── .env.local.example
│
├── backend/                        # FastAPI app (deploy to Render)
│   ├── app/
│   │   ├── main.py                 # FastAPI entrypoint, CORS, routes
│   │   ├── config.py               # Settings (env vars) via pydantic-settings
│   │   ├── database.py             # SQLAlchemy engine/session
│   │   ├── models.py               # Appointment ORM model
│   │   ├── schemas.py              # Pydantic request/response schemas
│   │   ├── routers/
│   │   │   └── appointments.py     # POST/GET /api/appointments
│   │   └── services/
│   │       ├── email_service.py    # Confirmation + notification emails
│   │       └── calendar_service.py # Google Calendar + Meet link creation
│   ├── requirements.txt
│   ├── render.yaml                 # Render Blueprint (API + Postgres)
│   └── .env.example
│
└── README.md                       # You are here
```

---

## 2. Features

| Area | Details |
|---|---|
| **Home** | Premium hero with animated Recovery Arc, credentials, CTA buttons |
| **Services** | Back Pain, Neck Pain, Sports Injury Recovery, Post-Surgery Rehab — each with description, focus points, duration, direct "Book" link |
| **Booking** | Name, phone, email, consultation type (online/offline), preferred date & time, notes — validated with Zod, submitted to FastAPI |
| **Contact** | Embedded Google Map, WhatsApp click-to-chat, direct email/phone |
| **Testimonials** | Patient stories with ratings |
| **About Doctor** | Bio, credentials, quote, recovery arc graphic |
| **Responsive** | Mobile-first, tested breakpoints down to 360px |
| **Dark Mode** | `next-themes`, class-based, respects system preference |
| **SEO** | Metadata API, Open Graph, `sitemap.ts`, `robots.ts`, semantic headings |

### Appointment workflow (backend)

```
Patient submits form
   │
   ▼
1. Save appointment to database (status: pending)
   │
   ▼
2. Create Google Calendar event
   │      └─ If consultation_type == "online" → attach Google Meet link
   ▼
3. Send email notification to the physiotherapist (background task)
   │
   ▼
4. Send confirmation email to the patient, incl. Meet link if online (background task)
   │
   ▼
Respond to frontend instantly with { id, status, meet_link, message }
```

Calendar and email steps are wrapped so that **a failure in either never
blocks the booking** — the appointment is always saved and the patient always
gets a success response; errors are logged server-side for follow-up.

---

## 3. Local Development

### Backend

```bash
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                # fill in values, see section 5
uvicorn app.main:app --reload --port 8000
```

API docs available at `http://localhost:8000/docs`.

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local                    # set NEXT_PUBLIC_API_URL
npm run dev
```

App available at `http://localhost:3000`.

> **Note on shadcn/ui:** the `components/ui/*` primitives are already written
> by hand in this repo (Button, Card, Input, Select, Label, Textarea, Badge)
> using the same conventions as `shadcn/ui`. `components.json` is included so
> you can still run `npx shadcn@latest add <component>` to pull in additional
> components (Dialog, Toast, Calendar, etc.) as needed.

---

## 4. API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/health` | Health check for uptime monitors / Render |
| `POST` | `/api/appointments` | Book an appointment. Body: `AppointmentCreate` schema |
| `GET` | `/api/appointments/{id}` | Retrieve an appointment's status |

**POST /api/appointments — request body**

```json
{
  "name": "Anjali Krishnan",
  "phone": "+919876543210",
  "email": "anjali@example.com",
  "consultation_type": "online",
  "preferred_date": "2026-08-20T10:30:00",
  "notes": "Lower back pain, started 2 weeks ago."
}
```

**Response**

```json
{
  "id": "b3a1e6b0-...-...",
  "status": "confirmed",
  "meet_link": "https://meet.google.com/abc-defg-hij",
  "message": "Your online session is booked. Check your email for the Google Meet link."
}
```

---

## 5. Environment Variables

### Frontend (`frontend/.env.local`)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the deployed FastAPI backend, no trailing slash |

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `ENVIRONMENT` | `development` / `production` |
| `FRONTEND_ORIGIN` | Deployed frontend URL, used for CORS |
| `DATABASE_URL` | `sqlite:///./vitalmotion.db` locally; Postgres URL in production |
| `CLINIC_NAME` | Display name used in emails |
| `PHYSIOTHERAPIST_EMAIL` | Where new-appointment notifications are sent |
| `MAIL_ENABLED` | `true` to actually send email via SMTP |
| `MAIL_USERNAME` / `MAIL_PASSWORD` | SMTP credentials (e.g. Gmail App Password, SendGrid, Mailgun) |
| `MAIL_FROM` / `MAIL_FROM_NAME` | Sender identity |
| `MAIL_SERVER` / `MAIL_PORT` / `MAIL_STARTTLS` / `MAIL_SSL_TLS` | SMTP connection settings |
| `GOOGLE_CALENDAR_ENABLED` | `true` to enable Calendar/Meet integration |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Path to a service-account JSON file, or the raw JSON as one line |
| `GOOGLE_CALENDAR_ID` | Usually `primary`, or a specific shared calendar ID |
| `GOOGLE_IMPERSONATED_USER` | Google Workspace user to impersonate — **required** for the service account to create Meet links (domain-wide delegation) |

**Setting up Google Calendar + Meet:**
1. In Google Cloud Console, create a project → enable the **Google Calendar API**.
2. Create a **Service Account**, generate a JSON key.
3. If the clinic uses **Google Workspace**: enable domain-wide delegation for
   the service account, and set `GOOGLE_IMPERSONATED_USER` to a real mailbox
   in that Workspace — this is required for `hangoutsMeet` conference creation.
4. If using a personal Gmail calendar instead, share that calendar with the
   service account's email address (Editor access) and leave
   `GOOGLE_IMPERSONATED_USER` blank — Meet link auto-creation may be limited
   without Workspace; the event itself will still be created.

**Setting up email (Gmail example):**
1. Enable 2-Step Verification on the sending Gmail account.
2. Create an **App Password** → use it as `MAIL_PASSWORD`.
3. Set `MAIL_USERNAME` to the full Gmail address, `MAIL_SERVER=smtp.gmail.com`, `MAIL_PORT=587`.

---

## 6. Deployment

### Backend → Render

1. Push this repo to GitHub.
2. In Render: **New → Blueprint**, point it at the repo — `backend/render.yaml`
   will provision the web service and a managed Postgres database automatically.
   (Alternatively: **New → Web Service**, root directory `backend`, build
   command `pip install -r requirements.txt`, start command
   `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.)
3. In the service's **Environment** tab, fill in the `sync: false` variables
   from the table above (mail credentials, Google service account JSON, etc.).
4. Deploy. Confirm `https://<your-service>.onrender.com/health` returns `{"status":"healthy"}`.

### Frontend → Vercel

1. Import the repo in Vercel, set **Root Directory** to `frontend`.
2. Framework preset: Next.js (auto-detected).
3. Add environment variable `NEXT_PUBLIC_API_URL` = your Render backend URL.
4. Deploy. Update `FRONTEND_ORIGIN` on the Render backend to match the final
   Vercel domain, and redeploy the backend so CORS allows it.

### Post-deploy checklist

- [ ] Book a test appointment end-to-end (online + offline)
- [ ] Confirm patient + physiotherapist emails arrive
- [ ] Confirm calendar event + Meet link appear for online bookings
- [ ] Replace `public/doctor-portrait.jpg` with a real photo
- [ ] Update clinic address, phone, WhatsApp number and map embed in `app/contact/page.tsx` and `components/footer.tsx`
- [ ] Update `metadataBase` URL in `app/layout.tsx` to the live domain

---

## 7. Tech Notes

- The database defaults to **SQLite** for zero-config local development and
  switches to **Postgres** in production via `DATABASE_URL` (Render Blueprint
  wires this automatically).
- Calendar/email side-effects are best-effort: if Google or SMTP credentials
  are missing or a call fails, the appointment is still saved and the patient
  still gets a successful booking response — failures are logged, not surfaced
  to the patient.
- All UI primitives follow `shadcn/ui` conventions (Radix + CVA + Tailwind),
  so the component set is easy to extend with the shadcn CLI later.
