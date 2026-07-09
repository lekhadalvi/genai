# 🧠 Topics Learned

A catalogue of every technical topic touched while building Interview AI, grouped
by area. Each maps to real code in the repo.

## 1. Backend & Node.js
- Express app structure: `server.js` → `app.js` → routes → controllers → services → models
- Middleware pipeline ordering (security → parsers → sanitizers → routes → 404 → error handler)
- Centralized error handling middleware (`notFound`, `errorHandler`)
- Environment configuration with `dotenv` and **fail‑fast** validation of secrets
- `trust proxy` and why it matters behind a load balancer (real client IP, secure cookies)
- Async/await error handling with try/catch in controllers
- Modular services layer (AI providers isolated from HTTP concerns)

## 2. Databases (MongoDB / Mongoose)
- Schema design for `User`, `Interview` (report), and `Blacklist` models
- Mongoose queries: `findOne`, `findById`, `find().sort().select()`
- Excluding sensitive/large fields with `.select("-resume -selfDescription")`
- Indexing (token index on blacklist, TTL considerations)
- ObjectId validation with `mongoose.isValidObjectId` to avoid CastError → 500
- Connection reliability & error handling in `config/database.js`
- Enforcing business rules at the data layer (one report per user)

## 3. Authentication & Authorization
- Password hashing with **bcrypt** (cost factor 12)
- **JWT** signing/verifying, token expiry (`1h`)
- Storing JWT in an **httpOnly cookie** vs localStorage (XSS safety)
- Cookie attributes: `httpOnly`, `secure`, `sameSite` (None vs Lax), `maxAge`
- Cross‑origin cookie auth (`SameSite=None; Secure` in prod, `Lax` in dev)
- Auth middleware that verifies the token and attaches `req.user`
- **Token blacklisting** on logout
- **Account lockout** after N failed attempts (independent of IP rate limiting)
- **User‑enumeration resistance** (constant‑time responses, generic errors)

## 4. Security (Web App Hardening)
- `helmet` for secure HTTP headers (CSP, HSTS, no‑sniff, frameguard)
- Disabling the `x-powered-by` fingerprint header
- **CORS** allow‑list with an origin callback + trailing‑slash normalization
- **Rate limiting** (`express-rate-limit`) — global + per‑route limiters
- **Slow‑down** (`express-slow-down`) to progressively delay abusive clients
- **NoSQL injection** defense with `express-mongo-sanitize`
- **HTTP Parameter Pollution** defense with `hpp`
- Request body size limits to cap memory per request
- Input validation as a security control (Zod on every mutating route)
- Magic‑byte file inspection (`%PDF-`) instead of trusting file extensions

## 5. Generative AI / LLM Integration
- Calling LLMs via the **Groq SDK** and **Google Gemini** SDK
- Prompt engineering — a reusable **prompt builder** (`buildInterviewPrompt`)
- System vs user messages / roles
- **JSON mode** (`response_format: { type: "json_object" }`) for structured output
- Validating LLM output with **Zod** (never trust raw model text)
- **Temperature** tuning (0.3 for consistent, less‑random reports)
- **Model fallback chain** (`llama-3.3-70b` → `llama-3.1-8b`)
- **Provider fallback** (Groq → Gemini)
- **Retry with exponential backoff + jitter** for transient failures
- Detecting transient vs permanent errors (429/5xx, "overloaded", "rate limit")
- Normalizing/clamping model output (`normalizeMatchScore`)
- Token/cost control by capping resume length (20k chars)

## 6. File Handling
- File uploads with **multer** (memory storage, size/type limits)
- Reading a file **buffer** and detecting type via magic bytes
- **PDF text extraction** with `pdf-parse` and graceful failure on corrupt/locked PDFs
- Falling back to UTF‑8 text parsing for `.txt` resumes

## 7. Frontend & React
- Component composition and a **feature‑based folder structure**
- **React Router**: routing, redirects, `Protected` and `PublicOnly` route guards
- **Context API** for global state (`AuthContext`, `InterviewContext`)
- Custom hooks (`useAuth`, `useInterview`) to encapsulate logic
- **React Hook Form** for form state, validation, and reset
- **Axios** instance with `withCredentials` for cookie‑based auth
- User hydration on load (`getme` → populate auth context)
- Loading & error UI states, **toast notifications** (react‑hot‑toast)
- **Pagination** and "view all / recent" toggles for reports
- Responsive design & mobile navigation with **Tailwind CSS**
- `multipart/form-data` requests for file upload from the browser

## 8. DevOps / Tooling / Workflow
- **Git branching** (main / frontend / backend) and merging
- Managing `.gitignore` (env files, `node_modules`, build output, package files)
- npm scripts and `nodemon` for dev auto‑reload
- Local **HTTPS** setup with TLS certs (added, then removed in favor of proxy TLS)
- Vite config, ESLint config
- Semantic commit messages (`feat:`, `fix:`, `refactor:`, `chore:`)
