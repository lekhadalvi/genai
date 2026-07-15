# GenAI Interview Prep — Setup Guide

An AI interview-prep app. You upload a resume plus a job description, and the backend asks Groq (falling back to Gemini) for a match score, technical and behavioral questions with model answers, your skill gaps, and a day-wise preparation plan.

- **Backend:** Node.js + Express + MongoDB (`backend/`)
- **Frontend:** React 19 + Vite + Tailwind v4 (`frontend/`)

Prerequisites and the full package/env-var list live in [REQUIREMENTS.md](REQUIREMENTS.md). Read that first if you don't yet have Node, MongoDB, or the API keys.

---

## Quick start

You need **two terminals** — one for the backend, one for the frontend.

```bash
# clone once
git clone <repo-url>
cd genai
```

**Terminal 1 — backend**

```bash
cd backend
npm install
# create backend/.env (see below), then:
npm run dev          # http://localhost:3000
```

**Terminal 2 — frontend**

```bash
cd frontend
npm install
# create frontend/.env (see below), then:
npm run dev          # http://localhost:5173
```

Open http://localhost:5173, register an account, and generate a report.

---

## Backend setup (step by step)

### 1. Install packages

```bash
cd backend
npm install
```

This installs everything from `package.json` — Express, Mongoose, the Groq and Gemini SDKs, the security middleware, and `nodemon` for dev. There is nothing to install individually.

If you are recreating the project from scratch instead of cloning, the equivalent installs are:

```bash
npm install express mongoose dotenv jsonwebtoken bcryptjs cookie-parser cors \
  helmet hpp express-mongo-sanitize express-rate-limit express-slow-down \
  multer pdf-parse zod groq-sdk @google/genai
npm install --save-dev nodemon
```

### 2. Create `backend/.env`

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/genai
JWT_SECRET=change-me-to-a-long-random-string
ORIGINS=http://localhost:5173

GROQ_API_KEY=your_groq_key
GOOGLE_GEMINI_API_KEY=your_gemini_key
```

Two things that will bite you if you skip them:

- `JWT_SECRET` must be **16+ characters** — the server throws on boot otherwise.
- `ORIGINS` must exactly match the frontend URL, or every browser request fails CORS. Vite's default is `http://localhost:5173`.

Optional tuning (all have working defaults) is listed in [REQUIREMENTS.md](REQUIREMENTS.md#backend--backendenv). Leave `NODE_ENV` unset locally — setting it to `production` makes the auth cookie `Secure`, and the browser will drop it over plain http.

### 3. Start MongoDB

Local install:

```bash
mongod                              # or: net start MongoDB   (Windows service)
```

Or use MongoDB Atlas: create a free cluster, allow your IP, and paste the connection string into `MONGO_URI`.

### 4. Run the server

```bash
npm run dev      # nodemon, restarts on save
npm start        # same thing (also nodemon)
```

You should see `server running on 3000`. Verify it:

```bash
curl http://localhost:3000/health
# {"status":"OK"}
```

---

## Frontend setup (step by step)

### 1. Install packages

```bash
cd frontend
npm install
```

From-scratch equivalent:

```bash
npm install react react-dom react-router-dom react-hook-form axios lucide-react
npm install --save-dev vite @vitejs/plugin-react tailwindcss @tailwindcss/vite \
  eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals
```

### 2. Create `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:3000
```

No trailing slash, and it must point at the backend's `PORT`. Vite reads `.env` only at startup — restart the dev server after editing it.

### 3. Run it

```bash
npm run dev        # dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the built dist/ locally
npm run lint       # eslint
```

---

## API reference

All routes are mounted under `/auth/api`. Auth uses an httpOnly cookie set at login, so the frontend sends requests with `withCredentials: true`.

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/auth/api/register` | no | Create an account. |
| POST | `/auth/api/login` | no | Log in; sets the token cookie. |
| POST | `/auth/api/logout` | yes | Blacklists the current token. |
| GET | `/auth/api/getme` | yes | Current user. |
| POST | `/auth/api/interview` | yes | Generate a report. `multipart/form-data`: `resume` file + `selfDescription` + `jobDescription`. |
| GET | `/auth/api/interview/reports` | yes | All reports for the user. |
| GET | `/auth/api/interview/report/:id` | yes | One report by id. |
| GET | `/health` | no | Health check. |

Constraints worth knowing when testing:

- Resume must be **PDF or TXT**, max **5 MB**.
- `selfDescription` and `jobDescription` are required, max **5000 characters** each.
- Report generation is capped at **5 per user per hour**, and each user may hold **only one report** — a second attempt returns 403.
- Login/register is capped at **10 attempts per IP per 15 minutes**, with a growing delay after 3, and the account locks for 15 minutes after 5 bad passwords.

---

## Project layout

```
genai/
├── backend/
│   ├── server.js                 # entry: connects DB, starts listener
│   └── src/
│       ├── app.js                # express app, security middleware, CORS, routes
│       ├── config/database.js    # mongoose connection
│       ├── routes/               # auth.routes.js, interview.routes.js
│       ├── controller/           # auth + interview handlers
│       ├── middleware/           # auth, error, file upload, rate limit, validate
│       ├── models/               # user, interview, blacklist
│       ├── services/             # groq + gemini clients, prompt builder
│       ├── validators/           # zod request schemas
│       └── reusecode/            # shared helpers
├── frontend/
│   ├── src/                      # App shell, components, styles
│   ├── features/
│   │   ├── api.js                # axios instance
│   │   ├── auth/                 # context, hooks, pages, api
│   │   └── interview/            # context, hooks, pages, api
│   └── vite.config.js
└── docs/                         # this guide + requirements + learnings
```

---

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Server throws `JWT_SECRET is missing or too weak` on start | The secret is absent or under 16 chars. Set a longer one in `backend/.env`. |
| Browser console shows a CORS error | The frontend origin isn't in `ORIGINS`. Add it exactly (no trailing slash) and restart the backend. |
| Login succeeds but you're logged out on refresh | The cookie was rejected. Locally, make sure `NODE_ENV` is **not** `production` and the frontend calls the backend over http. |
| `VITE_API_BASE_URL` seems to be ignored | Vite reads env only at startup, and the name must start with `VITE_`. Restart `npm run dev`. |
| Report request returns 503 | Both AI providers failed or were overloaded after their retries. Check both API keys are set and have quota. |
| Report request returns 403 | You already have a report — one per user. |
| Mongoose connection error | `mongod` isn't running, or the Atlas IP allowlist doesn't include you. |
| Upload rejected | Resume must be PDF or TXT and under 5 MB. |

---

## Deployment

The frontend auto-deploys to S3 (plus a CloudFront invalidation) on every push to `full` that touches `frontend/` — see [.github/workflows/deploy-frontend.yml](../.github/workflows/deploy-frontend.yml). Configure the AWS secrets and variables listed in [REQUIREMENTS.md](REQUIREMENTS.md#6-deployment-requirements-optional).

The backend deploys manually to any Node host. Set every backend env var there, set `NODE_ENV=production`, and point `ORIGINS` at the deployed frontend URL.
