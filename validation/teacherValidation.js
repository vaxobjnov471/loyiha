const Joi = require("joi");

const validateTeacher = (teacher) => {
  const schema = Joi.object({
    department_id: Joi.number().integer().positive().required(),
    supervisor_id: Joi.number().integer().positive().optional().allow(null),
    first_name: Joi.string().max(50).required(),
    last_name: Joi.string().max(50).required(),
    academic_degree: Joi.string().max(30).optional().allow(null, ""),
    email: Joi.string().email().max(120).required(),
    phone_number: Joi.string().max(20).optional().allow(null, ""),
    hire_date: Joi.date().optional().allow(null),
    salary: Joi.number().precision(2).positive().optional().allow(null)
  });
  return schema.validate(teacher);
};

module.exports = { validateTeacher };