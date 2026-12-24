const Joi = require("joi");

const validateStudentScholarship = (ss) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    scholarship_id: Joi.number().integer().positive().required(),
    semester_id: Joi.number().integer().positive().required(),
    awarded_at: Joi.date().optional().allow(null)
  });
  return schema.validate(ss);
};

module.exports = { validateStudentScholarship };
