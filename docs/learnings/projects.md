# 🚀 Projects

## Interview AI — AI‑Powered Interview Preparation Platform

### What it does
A user signs up, uploads their **resume** (PDF or `.txt`), writes a short
**self‑description**, and pastes a **job description**. The app sends these to an
LLM and returns a structured **interview report** containing:

- A **match score** (0–100) + a `matchSummary` of how well the candidate fits the role
- **Technical questions** (with the interviewer's *intention* and a model *answer*)
- **Behavioral questions** (same structure)
- **Skill gaps** with a severity rating (low / medium / high)
- A day‑by‑day **preparation plan**

Reports are stored per user and viewable on a dashboard and a reports page.

### Architecture

```
┌────────────────────┐        HTTPS + cookies        ┌──────────────────────┐
│   React (Vite)     │  ─────────────────────────▶   │  Express API server  │
│  Tailwind + RHF    │  ◀─────────────────────────   │   (Node.js)          │
│  Context API       │        JSON responses         └──────────┬───────────┘
└────────────────────┘                                          │
                                                                │ Mongoose
                                        ┌───────────────────────┼───────────────┐
                                        │                       │               │
                                  ┌─────▼─────┐          ┌───────▼──────┐  ┌─────▼─────┐
                                  │  MongoDB  │          │  Groq LLM    │  │ Gemini LLM│
                                  │ users /   │          │ (primary)    │  │ (fallback)│
                                  │ reports   │          └──────────────┘  └───────────┘
                                  └───────────┘
```

### Feature breakdown

| Domain | Features |
|--------|----------|
| **Auth** | Register, login, logout, "get me" hydration, JWT in httpOnly cookie, token blacklist on logout, account lockout after N failed attempts |
| **Interview** | Resume upload (multer, in‑memory), PDF text extraction, one‑report‑per‑user rule, AI report generation with provider fallback, single/all report retrieval, pagination |
| **GenAI** | Prompt builder, JSON‑mode responses, Zod schema validation, model fallback chain, retry with exponential backoff + jitter, transient‑error detection |
| **Security** | Helmet headers, CORS allow‑list, rate limiting + slow‑down, Mongo sanitize, HPP, input validation, secret validation on boot, user‑enumeration resistance |

### Tech stack

**Frontend**
- React 19 + Vite (fast HMR, ESM build)
- Tailwind CSS (utility‑first styling, responsive design)
- React Router DOM (protected & public‑only routes)
- React Hook Form (form state + validation)
- Axios (API client with `withCredentials` for cookie auth)
- Context API + custom hooks (`useAuth`, `useInterview`) for state
- lucide-react (icons), react‑hot‑toast (notifications)
- Feature‑based folder structure (`features/auth`, `features/interview`)

**Backend**
- Node.js + Express (REST API)
- MongoDB + Mongoose (data modeling, indexes)
- JWT + bcryptjs (auth)
- multer + pdf-parse (file upload & parsing)
- Zod (schema validation for both requests and LLM output)
- Groq SDK + `@google/genai` (LLM providers)
- Security middleware: helmet, cors, express-rate-limit, express-slow-down, express-mongo-sanitize, hpp

### Notable engineering decisions
- **Provider fallback**: Groq first, Gemini second — one flaky provider never fails the whole request.
- **Validate LLM output**: The model is prompted for JSON, but output is still parsed *and* Zod‑validated before it's trusted or stored.
- **Fail fast on config**: The server refuses to boot without a strong `JWT_SECRET`.
- **Defense in depth**: Zod + Mongo sanitize + HPP + rate limit + account lockout all stack.
