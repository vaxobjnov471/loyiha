const Joi = require("joi");

const validateCourseOffering = (offering) => {
  const schema = Joi.object({
    course_id: Joi.number().integer().positive().required(),
    semester_id: Joi.number().integer().positive().required(),
    teacher_id: Joi.number().integer().positive().required(),
    max_students: Joi.number().integer().positive().required()
  });
  return schema.validate(offering);
};

module.exports = { validateCourseOffering };