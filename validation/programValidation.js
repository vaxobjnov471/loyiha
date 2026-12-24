const Joi = require("joi");

const validateProgram = (program) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().positive().required(),
    name: Joi.string().max(120).required(),
    degree_level: Joi.string().max(20).required(),
    duration_years: Joi.number().integer().min(1).max(10).required(),
    yearly_fee: Joi.number().precision(2).positive().required()
  });
  return schema.validate(program);
};

module.exports = { validateProgram };
