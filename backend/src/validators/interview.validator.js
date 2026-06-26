const { z } = require("zod");

// Bound the free-text fields that get forwarded to the LLM. Without a cap an
// attacker could send multi-megabyte strings to run up token cost / latency.
const interviewSchema = z
  .object({
    selfDescription: z
      .string({ required_error: "selfDescription is required" })
      .trim()
      .min(1, "selfDescription is required")
      .max(5000, "selfDescription is too long (max 5000 characters)"),
    jobDescription: z
      .string({ required_error: "jobDescription is required" })
      .trim()
      .min(1, "jobDescription is required")
      .max(5000, "jobDescription is too long (max 5000 characters)"),
  })
  .strict();

module.exports = { interviewSchema };
