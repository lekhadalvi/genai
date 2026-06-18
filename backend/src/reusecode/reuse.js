const reuse = (fieldName) => ({
  type: String,
  required: [true, `${fieldName} is required`]
});

module.exports = { reuse };
