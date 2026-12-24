const Joi = require("joi");

const validateExamResult = (examResult) => {
  const schema = Joi.object({
    exam_id: Joi.number().integer().positive().required(),
    student_id: Joi.number().integer().positive().required(),
    score: Joi.number().integer().min(0).optional().allow(null),
    is_retake: Joi.boolean().optional().default(false),
  });

  return schema.validate(examResult);
};

module.exports = { validateExamResult };
