const Joi = require("joi");

const validateExamResult = (er) => {
  const schema = Joi.object({
    exam_id: Joi.number().integer().positive().required(),
    student_id: Joi.number().integer().positive().required(),
    score: Joi.number().integer().min(0).required(),
    is_retake: Joi.boolean().optional()
  });
  return schema.validate(er);
};

module.exports = { validateExamResult };
