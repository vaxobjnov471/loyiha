const Joi = require("joi");

const validateStudent = (student) => {
  const schema = Joi.object({
    group_id: Joi.number().integer().positive().required(),
    first_name: Joi.string().max(50).required(),
    last_name: Joi.string().max(50).required(),
    birth_date: Joi.date().required(),
    gender: Joi.string().max(10).required(),
    email: Joi.string().email().max(120).required(),
    phone_number: Joi.string().max(20).optional().allow(null, ""),
    enrolled_at: Joi.date().optional().allow(null),
    status: Joi.string().max(20).required()
  });
  return schema.validate(student);
};

module.exports = { validateStudent };
