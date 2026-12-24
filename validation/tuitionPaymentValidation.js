const Joi = require("joi");

const validateTuitionPayment = (payment) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    semester_id: Joi.number().integer().positive().required(),
    amount: Joi.number().precision(2).positive().required(),
    method: Joi.string().max(20).required(),
    paid_at: Joi.date().required(),
  });

  return schema.validate(payment);
};

module.exports = { validateTuitionPayment };
