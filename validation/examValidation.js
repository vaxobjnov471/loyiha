const Joi = require("joi");

const validateExam = (exam) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().positive().required(),
    room_id: Joi.number().integer().positive().required(),
    exam_type: Joi.string().max(20).required(),
    exam_date: Joi.date().required(),
    max_score: Joi.number().integer().positive().required()
  });
  return schema.validate(exam);
};

module.exports = { validateExam };