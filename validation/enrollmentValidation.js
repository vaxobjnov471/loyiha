const Joi = require("joi");

const validateEnrollment = (enrollment) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    offering_id: Joi.number().integer().positive().required(),
    enrolled_at: Joi.date().optional().allow(null),
    final_grade: Joi.number().integer().min(0).max(100).optional().allow(null)
  });
  return schema.validate(enrollment);
};

module.exports = { validateEnrollment };
