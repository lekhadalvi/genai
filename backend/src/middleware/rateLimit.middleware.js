const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const slowDown = require("express-slow-down");

// Standard JSON response sent when a limit is exceeded.
const limitHandler = (message) => (req, res) =>
  res.status(429).json({ message });

// Global limiter: a coarse safety net for every request. Protects against
// generic flooding / scraping. Tune via env in production.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: Number(process.env.RATE_LIMIT_GLOBAL_MAX) || 300,
  standardHeaders: true,
  legacyHeaders: false,
  handler: limitHandler("Too many requests. Please try again later."),
});

// Auth limiter: strict cap on login/register attempts per IP to blunt
// credential-stuffing and brute-force attacks. Successful logins still count,
// which is fine because legitimate users don't hit 10 logins / 15 min.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: Number(process.env.RATE_LIMIT_AUTH_MAX) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: limitHandler(
    "Too many authentication attempts. Please try again in 15 minutes."
  ),
});

// Progressive cooldown for auth routes: after a few quick attempts each
// subsequent request is delayed, making automated guessing painfully slow
// well before the hard authLimiter cap is reached.
const authSlowDown = slowDown({
  windowMs: 15 * 60 * 1000, // 15 minutes
  delayAfter: 3, // allow 3 fast attempts
  delayMs: (hits) => hits * 500, // then add 500ms per extra attempt
  maxDelayMs: 10 * 1000, // cap the added delay at 10s
});

// Report generation is expensive (PDF parsing + LLM calls + Puppeteer).
// Keep this very tight to prevent cost-abuse / resource-exhaustion DoS.
const reportLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: Number(process.env.RATE_LIMIT_REPORT_MAX) || 5,
  standardHeaders: true,
  legacyHeaders: false,
  // This route is authenticated, so key by user id (fall back to a
  // IPv6-safe IP key) to limit per-account rather than per-shared-NAT.
  keyGenerator: (req) => req.user?.id || ipKeyGenerator(req.ip),
  handler: limitHandler(
    "Report generation limit reached. Please try again later."
  ),
});

module.exports = {
  globalLimiter,
  authLimiter,
  authSlowDown,
  reportLimiter,
};
