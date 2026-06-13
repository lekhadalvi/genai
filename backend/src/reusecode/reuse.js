const lekha = (fieldName) => ({
  type: String,
  required: [true, `${fieldName} is required`]
});

module.exports = { lekha };
