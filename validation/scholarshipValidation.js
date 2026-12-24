const Joi = require("joi");

const validateScholarship = (scholarship) => {
  const schema = Joi.object({
    name: Joi.string().max(100).required(),
    monthly_amount: Joi.number().precision(2).positive().required(),
    min_gpa: Joi.number().precision(2).min(0).max(5).optional().allow(null)
  });
  return schema.validate(scholarship);
};

module.exports = { validateScholarship };
