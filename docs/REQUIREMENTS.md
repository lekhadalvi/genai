# Requirements

Everything you need installed and configured before running the GenAI Interview Prep app.

## 1. System requirements

| Requirement | Version | Notes |
|---|---|---|
| Node.js | 20.x or newer | CI builds on Node 20; local dev tested on Node 24. |
| npm | 10.x or newer | Ships with Node. |
| MongoDB | 6.x or newer | Local install or a free MongoDB Atlas cluster. |
| Git | any recent | To clone the repo. |

Check what you already have:

```bash
node -v
npm -v
git --version
```

If Node is missing, install the LTS build from https://nodejs.org (or use `nvm`/`nvm-windows`).

## 2. Accounts and API keys

The backend generates reports with two AI providers and falls back from the first to the second, so **both keys should be set**.

| Key | Where to get it | Used by |
|---|---|---|
| `GROQ_API_KEY` | https://console.groq.com/keys | Primary provider (`llama-3.3-70b-versatile`, falls back to `llama-3.1-8b-instant`). |
| `GOOGLE_GEMINI_API_KEY` | https://aistudio.google.com/apikey | Fallback provider (`gemini-2.5-flash`, then `gemini-2.0-flash` / `gemini-2.5-pro` / `gemini-1.5-flash`). |
| `MONGO_URI` | Local mongod or https://cloud.mongodb.com | Storing users and reports. |

Both Groq and Google AI Studio have free tiers that are enough for local development.

## 3. Backend packages

Installed in one step with `npm install` inside [backend/](../backend/). Nothing needs to be installed by hand.

**Runtime dependencies**

| Package | Purpose |
|---|---|
| `express` | HTTP server and routing. |
| `mongoose` | MongoDB models and connection. |
| `dotenv` | Loads `.env` into `process.env`. |
| `jsonwebtoken` | Signs and verifies the 1-hour auth JWT. |
| `bcryptjs` | Password hashing. |
| `cookie-parser` | Reads the httpOnly auth cookie. |
| `cors` | Cross-origin access for the frontend. |
| `helmet` | Secure HTTP response headers. |
| `hpp` | Blocks HTTP parameter pollution. |
| `express-mongo-sanitize` | Strips NoSQL operator injection from request payloads. |
| `express-rate-limit` | Global, auth, and report rate limits. |
| `express-slow-down` | Progressive delay on repeated auth attempts. |
| `multer` | Parses the uploaded resume (in memory, 5 MB cap). |
| `pdf-parse` | Extracts text from PDF resumes. |
| `zod` | Validates request bodies and AI output. |
| `groq-sdk` | Groq API client. |
| `@google/genai` | Gemini API client. |

**Dev dependency:** `nodemon` (auto-restart on file change).

## 4. Frontend packages

Installed with `npm install` inside [frontend/](../frontend/).

**Runtime dependencies**

| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI library (React 19). |
| `react-router-dom` | Client-side routing. |
| `react-hook-form` | Form state and validation. |
| `axios` | HTTP client (configured with `withCredentials`). |
| `lucide-react` | Icon set. |

**Dev dependencies**

| Package | Purpose |
|---|---|
| `vite`, `@vitejs/plugin-react` | Dev server and production build. |
| `tailwindcss`, `@tailwindcss/vite` | Styling (Tailwind v4). |
| `eslint` + `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals` | Linting. |

## 5. Environment variables

### Backend — `backend/.env`

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | yes | — | Port the API listens on, e.g. `3000`. |
| `MONGO_URI` | yes | — | MongoDB connection string. |
| `JWT_SECRET` | yes | — | Token signing secret. **Must be at least 16 characters** or the server refuses to start. |
| `ORIGINS` | yes | empty | Comma-separated allowed frontend origins, e.g. `http://localhost:5173`. Requests from other origins are rejected by CORS. |
| `GROQ_API_KEY` | yes | — | Groq API key. |
| `GOOGLE_GEMINI_API_KEY` | yes | — | Gemini API key. |
| `NODE_ENV` | no | unset | Set to `production` in prod; controls `Secure` / `SameSite=None` on the auth cookie. Leave unset locally so the cookie works over http. |
| `TRUST_PROXY_HOPS` | no | `1` | Number of proxy hops to trust for the real client IP. |
| `RATE_LIMIT_GLOBAL_MAX` | no | `300` | Requests per IP per 15 min across all routes. |
| `RATE_LIMIT_AUTH_MAX` | no | `10` | Login/register attempts per IP per 15 min. |
| `RATE_LIMIT_REPORT_MAX` | no | `5` | Report generations per user per hour. |
| `MAX_FAILED_ATTEMPTS` | no | `5` | Failed logins before the account locks. |
| `LOCK_TIME_MINUTES` | no | `15` | How long an account stays locked. |
| `ADMIN_USERNAME` | yes | `admin` | Admin portal username (for `/admin` route). |
| `ADMIN_PASSWORD` | yes | `adminpassword123` | Admin portal password (for `/admin` route). |

### Frontend — `frontend/.env`

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | yes | Base URL of the backend, e.g. `http://localhost:3000`. Vite only exposes variables prefixed with `VITE_`. |

`.env` files are gitignored — never commit real keys.

## 6. Deployment requirements (optional)

The frontend deploys to S3/CloudFront via [.github/workflows/deploy-frontend.yml](../.github/workflows/deploy-frontend.yml) on every push to `full` that touches `frontend/`. It needs these configured in GitHub repo settings:

- **Secrets:** `VITE_API_BASE_URL`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`
- **Variables:** `AWS_REGION`, `S3_BUCKET`, and optionally `CLOUDFRONT_DISTRIBUTION_ID`

The backend has no deploy workflow; it needs any Node host (EC2, Render, Railway, Fly.io) with the backend env vars set and `ORIGINS` pointing at the deployed frontend URL.
