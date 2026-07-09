# 📅 Day‑Wise Learning Log

Reconstructed from the project's git history. Each entry lists what was built on
that day and the concrete learning it produced.

---

## Week 1 — Backend foundations

### 2026‑05‑26 — Project kickoff
- **Did:** Basic project setup, wired up initial routes.
- **Learned:** How to scaffold a Node/Express project and register routes.

### 2026‑05‑28 — Auth skeleton
- **Did:** Basic auth setup — server, model, controller, and routes.
- **Learned:** The MVC‑style split of an Express app (server ↔ app ↔ routes ↔ controllers ↔ models).

### 2026‑05‑29 — Project structure
- **Did:** Created `src/` folder, `server.js`, `app.js`, routes, model, controller; set up `.gitignore`.
- **Learned:** Separating the HTTP server bootstrap (`server.js`) from the app definition (`app.js`); `.gitignore` hygiene.

### 2026‑05‑30 — Database wiring
- **Did:** Updated the model, added the Mongo URI.
- **Learned:** Connecting to MongoDB and configuring the connection string via env.

---

## Week 2 — Authentication

### 2026‑06‑01 — Register controller
- **Did:** Created the register controller; cleaned up server/app/controller structure.
- **Learned:** Hashing passwords with bcrypt, checking for existing users, returning proper status codes.

### 2026‑06‑02 — Login + register
- **Did:** Completed login and register controllers.
- **Learned:** JWT signing, setting the auth cookie, validating credentials.

### 2026‑06‑04 — Logout groundwork
- **Did:** Added a logout controller and a `Blacklist` model.
- **Learned:** Why stateless JWTs need a blacklist to support real logout/invalidation.

### 2026‑06‑05 — Sessions & identity
- **Did:** Implemented logout, added a `getme` endpoint and auth middleware.
- **Learned:** Writing auth middleware that verifies the token and attaches `req.user`; hydrating the current user.

---

## Week 3 — Interview reports & GenAI

### 2026‑06‑08 — Interview model
- **Did:** Built the interview model; refactored auth middleware error handling.
- **Learned:** Modeling report data; consistent error handling in middleware.

### 2026‑06‑09 — First AI service
- **Did:** Added the interview controller, models, and an AI service; wired a `generateInterviewReport` function with temporary data.
- **Learned:** Calling an LLM from the backend and shaping its response into a report.

### 2026‑06‑10 — Robust parsing + first frontend
- **Did:** Handled PDF parsing errors and resume validation; merged the backend PR; started the frontend (React + Vite).
- **Learned:** Gracefully failing on corrupt/empty resumes; kicking off the client app.

### 2026‑06‑11 — Cleanup
- **Did:** Removed a stray `.env`, cleaned up backend files.
- **Learned:** Keeping secrets out of git; repo hygiene.

---

## Week 4 — Frontend build‑out

### 2026‑06‑12 — Frontend architecture
- **Did:** Auth context with Axios, Tailwind CSS, routing; solidified backend structure.
- **Learned:** Context API for global auth state; Axios with credentials; Tailwind setup; route‑based auth.

### 2026‑06‑13 — Auth pages & route guards
- **Did:** Home/Login/Signup pages, reusable `AuthForm`, `Protected` and `PublicOnly` route components.
- **Learned:** Guarding routes based on auth state; extracting a reusable form component.

### 2026‑06‑15 — Interview state layer
- **Did:** API config, interview API service, `InterviewContext`, `useInterview` hook, Interview page.
- **Learned:** Encapsulating feature logic in a context + custom hook; organizing API calls per feature.

### 2026‑06‑16 — Forms & reliability
- **Did:** Refactored signup layout with React Hook Form; improved DB connection reliability and cookie handling.
- **Learned:** React Hook Form (validation, errors, reset); making the DB connection resilient.

### 2026‑06‑17 — Navigation & hydration
- **Did:** Auth component, Navbar, Logo; integrated `getmeApi` to hydrate the user on load.
- **Learned:** Rehydrating auth state on refresh; building shared layout/navigation.

---

## Week 5 — Real GenAI + polish

### 2026‑06‑18 — Groq integration
- **Did:** Implemented the Groq AI service; refined PDF parsing; added toast notifications; recent‑reports loading; untracked package files.
- **Learned:** Real LLM integration with the Groq SDK; user feedback via toasts; UX for loading states.

### 2026‑06‑19 — Dashboard & API hardening
- **Did:** Refactored Dashboard/Interview UI, added logos, CORS config, health check, pagination, and the one‑report‑per‑user rule; initialized the backend package.
- **Learned:** Enforcing business rules server‑side; pagination; health‑check endpoints; CORS configuration.

### 2026‑06‑20 — Branding
- **Did:** Set the document title to "Interview AI".
- **Learned:** Small polish details that make an app feel finished.

---

## Week 6 — Security hardening & resilience

### 2026‑06‑26 — Security sprint (the big one)
- **Did:** Rate limiting + request validation middleware; account lockout logic; blacklist token indexing; error‑handling middleware; user model enhancements; validation schemas; constant‑time login (dummy bcrypt hash) to prevent user enumeration; report‑ID validation; HTTPS support (then removed local TLS in favor of proxy TLS).
- **Learned:** Defense in depth — rate limiting, lockout, Zod validation, mongo‑sanitize, HPP, helmet; designing against brute force and user enumeration; cookie security across origins.

### 2026‑06‑27 — Responsive layout
- **Did:** Improved layout responsiveness and styling for the recent‑reports section.
- **Learned:** Responsive design with Tailwind.

### 2026‑06‑29 — Provider fallback + prompts
- **Did:** Implemented the AI provider fallback mechanism and a dedicated prompt builder; improved Navbar mobile responsiveness; removed unused assets; accepted `.txt` input; improved DB error handling.
- **Learned:** Provider/model fallback chains; extracting prompt construction into a reusable builder; supporting multiple resume formats.

---

## Week 7 — Final refinements

### 2026‑07‑02 — CORS fix
- **Did:** Trimmed trailing slashes from allowed origins in the CORS config.
- **Learned:** Origin strings must be normalized exactly — a trailing slash silently breaks CORS matching.

### 2026‑07‑06 — Match summary
- **Did:** Added a `matchSummary` field to the report schemas and displayed it on the Dashboard.
- **Learned:** Evolving a schema end‑to‑end (LLM output → Zod → DB → UI) to surface a new insight.

---

## Meta‑observations across the timeline
1. **Build → integrate → harden.** Auth and core flow first; real LLMs and heavy security later.
2. **Iterative refactoring.** Many `refactor:` commits show continuous cleanup, not just feature dumps.
3. **Security got a dedicated push** (June 26) rather than being sprinkled in ad hoc.
4. **Resilience emerged late** (fallbacks, retries) once the happy path was solid.
