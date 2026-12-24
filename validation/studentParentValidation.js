const Joi = require("joi");

const validateStudentParent = (sp) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    parent_id: Joi.number().integer().positive().required(),
    relation: Joi.string().max(20).required()
  });
  return schema.validate(sp);
};

module.exports = { validateStudentParent };
