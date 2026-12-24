const Joi = require("joi");

const validateGroup = (group) => {
  const schema = Joi.object({
    program_id: Joi.number().integer().positive().required(),
    curator_id: Joi.number().integer().positive().optional().allow(null),
    name: Joi.string().max(20).required(),
    start_year: Joi.number().integer().min(1900).max(2100).required(),
    language: Joi.string().max(20).required()
  });
  return schema.validate(group);
};

module.exports = { validateGroup };
