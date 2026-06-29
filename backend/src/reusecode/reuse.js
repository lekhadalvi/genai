const reuse = (fieldName) => ({
  type: String,
  required: [true, `${fieldName} is required`]
});

/**
 * Coerce a model-provided match score into a clean integer percentage (0–100).
 * Handles the common cases of a 0–1 fraction (e.g. 0.7 -> 70), decimals,
 * out-of-range values, and non-numeric / missing input.
 */
const normalizeMatchScore = (value) => {
  let n = Number(value);
  if (!Number.isFinite(n)) n = 0;
  // Some models return a 0–1 fraction instead of a 0–100 percentage. Use a
  // strict `< 1` test so a legitimate integer score of 1 (1%) is preserved.
  if (n > 0 && n < 1) n = n * 100;
  return Math.min(100, Math.max(0, Math.round(n)));
};

module.exports = { reuse, normalizeMatchScore };
