const Joi = require("joi");

const validateSemester = (semester) => {
  const schema = Joi.object({
    name: Joi.string().max(30).required(),
    start_date: Joi.date().required(),
    end_date: Joi.date().required()
  });
  return schema.validate(semester);
};

module.exports = { validateSemester };
