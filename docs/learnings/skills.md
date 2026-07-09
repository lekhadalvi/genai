# 🛠️ Skills Gained

Practical, resume‑ready skills demonstrated by this project.

## Backend Development
- [x] Design and build a **REST API** with Express (routes → controllers → services → models)
- [x] Model data in **MongoDB with Mongoose** and enforce business rules at the data layer
- [x] Implement **JWT authentication** with httpOnly cookies and bcrypt password hashing
- [x] Build **middleware** (auth, validation, rate limiting, file upload, error handling)
- [x] Structure a codebase into clear, testable layers with a reusable utilities module
- [x] Handle async errors cleanly and return correct HTTP status codes (400/401/403/404/429/503)

## Generative AI Engineering
- [x] Integrate **multiple LLM providers** (Groq, Gemini) behind one interface
- [x] Write and iterate on **prompts** with a dedicated prompt builder
- [x] Enforce **structured output** using JSON mode + Zod validation
- [x] Build **resilient AI calls**: retry, exponential backoff, jitter, model & provider fallback
- [x] Control cost/latency by capping input size and tuning temperature
- [x] Treat model output as untrusted input (parse, validate, normalize before use)

## Frontend Development
- [x] Build a **React SPA** with Vite and Tailwind CSS
- [x] Manage global state with **Context API** and custom hooks
- [x] Implement **protected/public routes** and auth‑aware navigation
- [x] Handle **forms** with React Hook Form (validation, error display, reset)
- [x] Consume APIs with **Axios** using cookie‑based auth (`withCredentials`)
- [x] Upload files (`multipart/form-data`) and give feedback with toasts and loading states
- [x] Build responsive, mobile‑friendly UI

## Security Engineering
- [x] Apply **defense in depth**: Helmet, CORS allow‑list, rate limiting, slow‑down, sanitization, HPP
- [x] Prevent **NoSQL injection** and **parameter pollution**
- [x] Design against **user enumeration** and **brute force** (account lockout)
- [x] Validate all input with **Zod** and validate config secrets at boot
- [x] Reason about cookie security across origins (SameSite/Secure)
- [x] Inspect files by **magic bytes** instead of trusting extensions

## Tooling & Workflow
- [x] Use **Git** with a multi‑branch workflow and meaningful, semantic commits
- [x] Manage secrets and `.gitignore` hygiene
- [x] Configure dev tooling (nodemon, Vite, ESLint)
- [x] Iterate: ship → harden → refactor (visible across the commit history)

## Soft / Engineering‑Judgment Skills
- [x] Break a product idea into incremental, shippable pieces
- [x] Prioritize a working end‑to‑end path first, then harden security later
- [x] Make and document trade‑off decisions (e.g., local TLS vs proxy TLS)
- [x] Write code comments that explain *why*, not just *what*
