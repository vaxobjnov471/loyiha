const Joi = require("joi");

const validateStudentScholarship = (studentScholarship) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    scholarship_id: Joi.number().integer().positive().required(),
    semester_id: Joi.number().integer().positive().required(),
    awarded_at: Joi.date().required(),
  });

  return schema.validate(studentScholarship);
};

module.exports = { validateStudentScholarship };
