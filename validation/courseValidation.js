const Joi = require("joi");

const validateCourse = (course) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().positive().required(),
    code: Joi.string().max(15).required(),
    name: Joi.string().max(120).required(),
    credits: Joi.number().integer().positive().required(),
    description: Joi.string().optional().allow(null, "")
  });
  return schema.validate(course);
};

module.exports = { validateCourse };
