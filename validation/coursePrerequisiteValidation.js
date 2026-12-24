const Joi = require("joi");

const validateCoursePrerequisite = (cp) => {
  const schema = Joi.object({
    course_id: Joi.number().integer().positive().required(),
    prerequisite_id: Joi.number().integer().positive().required()
  });
  return schema.validate(cp);
};

module.exports = { validateCoursePrerequisite };
