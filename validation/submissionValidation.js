const Joi = require("joi");

const validateSubmission = (submission) => {
  const schema = Joi.object({
    assignment_id: Joi.number().integer().positive().required(),
    student_id: Joi.number().integer().positive().required(),
    submitted_at: Joi.date().optional().allow(null),
    file_url: Joi.string().max(255).optional().allow(null, ""),
    score: Joi.number().integer().min(0).optional().allow(null)
  });
  return schema.validate(submission);
};

module.exports = { validateSubmission };