const Joi = require("joi");

const validateFaculty = (faculty) => {
  const schema = Joi.object({
    name: Joi.string().max(100).required(),
    dean_name: Joi.string().max(100).optional().allow(null, ""),
    phone_number: Joi.string().max(20).optional().allow(null, ""),
    founded_year: Joi.number().integer().min(1000).max(2100).optional().allow(null)
  });
  return schema.validate(faculty);
};

module.exports = { validateFaculty };