const { z } = require("zod");

// `.strict()` rejects unknown keys; every field is explicitly a string with
// bounds, so object-injection payloads (e.g. `{ "$gt": "" }`) are rejected.
const registerSchema = z
  .object({
    username: z
      .string({ required_error: "username is required" })
      .trim()
      .min(3, "username must be at least 3 characters")
      .max(30, "username must be at most 30 characters")
      .regex(
        /^[a-zA-Z0-9_.-]+$/,
        "username may only contain letters, numbers, and _ . -"
      ),
    email: z
      .string({ required_error: "email is required" })
      .trim()
      .toLowerCase()
      .email("invalid email address")
      .max(254, "email is too long"),
    password: z
      .string({ required_error: "password is required" })
      .min(8, "password must be at least 8 characters")
      .max(128, "password must be at most 128 characters"),
  })
  .strict();

const loginSchema = z
  .object({
    email: z
      .string({ required_error: "email is required" })
      .trim()
      .toLowerCase()
      .email("invalid email address")
      .max(254, "email is too long"),
    password: z
      .string({ required_error: "password is required" })
      .min(1, "password is required")
      .max(128, "password is too long"),
  })
  .strict();

module.exports = { registerSchema, loginSchema };
