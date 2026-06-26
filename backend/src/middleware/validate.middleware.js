// Generic request-body validator backed by zod. Validating + coercing the body
// to known string types is also our primary defense against NoSQL operator
// injection: an attacker sending `{"email": {"$ne": null}}` fails the string
// check here and never reaches a Mongo query.
const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
  }
  // Replace the body with the parsed (and stripped) data so downstream code
  // only ever sees validated, correctly-typed values.
  req.body = result.data;
  next();
};

module.exports = { validateBody };
