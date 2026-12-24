const Joi = require("joi");

const validateAssignment = (assignment) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().positive().required(),
    title: Joi.string().max(150).required(),
    description: Joi.string().optional().allow(null, ""),
    deadline: Joi.date().required(),
    max_score: Joi.number().integer().positive().required()
  });
  return schema.validate(assignment);
};

module.exports = { validateAssignment };