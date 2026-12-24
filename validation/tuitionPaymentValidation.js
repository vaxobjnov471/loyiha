const Joi = require("joi");

const validateTuitionPayment = (tp) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    semester_id: Joi.number().integer().positive().required(),
    amount: Joi.number().precision(2).positive().required(),
    method: Joi.string().max(20).required(),
    paid_at: Joi.date().optional().allow(null)
  });
  return schema.validate(tp);
};

module.exports = { validateTuitionPayment };
