const Joi = require("joi");

const validateBookLoan = (bl) => {
  const schema = Joi.object({
    book_id: Joi.number().integer().positive().required(),
    student_id: Joi.number().integer().positive().required(),
    borrowed_at: Joi.date().required(),
    due_date: Joi.date().required(),
    returned_at: Joi.date().optional().allow(null)
  });
  return schema.validate(bl);
};

module.exports = { validateBookLoan };
