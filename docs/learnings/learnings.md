# 💡 Key Learnings from Interview AI

Reflective, *why‑focused* takeaways from building this project. These are the
lessons that will carry to the next project.

## 1. Never trust an LLM's output — validate it
The single biggest GenAI lesson. Even when you ask a model for JSON and set
`response_format: json_object`, the output can still be malformed, missing
fields, or out of range. The robust pattern used here:

1. **Prompt** for a specific JSON shape (`buildInterviewPrompt`).
2. **Parse** the text with `JSON.parse`.
3. **Normalize** values (e.g. `normalizeMatchScore` clamps to 0–100).
4. **Validate** the whole object against a **Zod schema** before storing it.

If any step fails, the request fails cleanly instead of persisting garbage.

## 2. Resilience is a feature, not an afterthought
LLM APIs are flaky (rate limits, overloads, timeouts). A single call is not
enough. The layered resilience strategy:

- **Retry** the same model with **exponential backoff + jitter**.
- If it keeps failing, **fall back to a smaller/faster model** in the same provider.
- If the whole provider is down, **fall back to a different provider** (Groq → Gemini).
- Distinguish **transient** (429/5xx, "overloaded") from **permanent** errors — only retry transient ones.

Lesson: design external calls to degrade gracefully, not fail hard.

## 3. Security is layered (defense in depth)
No single control is enough. Real protection came from *stacking* many:

| Threat | Control |
|--------|---------|
| XSS stealing tokens | httpOnly cookies (not localStorage) |
| Brute force | rate limiting + slow‑down + account lockout |
| NoSQL injection | Zod validation + mongo‑sanitize |
| Parameter pollution | hpp |
| User enumeration | generic error messages, constant‑time login |
| Header/fingerprint leaks | helmet + disable `x-powered-by` |
| Bad file uploads | magic‑byte check + size limits |
| Misconfiguration | fail‑fast on weak `JWT_SECRET` |

Lesson: think in terms of an attacker's paths, and close each one.

## 4. Cross‑origin cookie auth is subtle
Getting the browser to actually store and re‑send the auth cookie required
understanding `SameSite` and `Secure`:
- **Production** (HTTPS, cross‑site): `SameSite=None; Secure` — otherwise the cookie is dropped.
- **Development** (HTTP): `SameSite=Lax` without `Secure` — otherwise it won't be stored.

The frontend also needs Axios `withCredentials: true`, and the server needs a
CORS allow‑list with `credentials: true`. All three must agree.

## 5. Validate configuration at boot, not at request time
The server throws on startup if `JWT_SECRET` is missing or weak. Catching
misconfiguration immediately is far better than discovering it when a user hits
a broken endpoint.

## 6. Fallbacks belong at every layer
The theme of the whole project is graceful fallback:
- Model fallback (70b → 8b)
- Provider fallback (Groq → Gemini)
- File parsing fallback (PDF → plain‑text)
- Cookie policy fallback (prod vs dev)

## 7. Comments should explain *why*
The most valuable comments in this codebase justify decisions — e.g. *why*
`trust proxy` uses a numbered hop (to avoid `X‑Forwarded‑For` spoofing), or *why*
resume text is capped at 20k chars (token cost/latency). Future‑me reads intent, not syntax.

## 8. Ship the happy path first, then harden
The git history shows a clear arc: get auth + report generation working
end‑to‑end (May–mid June), *then* layer on rate limiting, lockout, sanitization,
and validation (late June). Building the walking skeleton first kept momentum;
hardening later kept it focused.

## 9. Enforce business rules where they can't be bypassed
"One report per user" is enforced with a DB lookup in the controller, not just
hidden in the UI. Client‑side checks are UX; server‑side checks are truth.

## 10. Structure pays compound interest
Splitting the backend into routes/controllers/services/models and the frontend
into feature folders made each new feature cheaper to add. The reusable
`reuse.js` utilities and `buildInterviewPrompt` prevented copy‑paste drift.

---

### If I rebuilt this, I'd add
- Automated tests (unit for services, integration for auth/report flows)
- Streaming LLM responses for faster perceived latency
- A queue for report generation instead of a blocking request
- Observability (structured logs, request IDs, metrics on provider fallbacks)
- TypeScript for end‑to‑end type safety between API and client
