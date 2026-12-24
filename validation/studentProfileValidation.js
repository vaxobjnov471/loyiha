const Joi = require("joi");

const validateStudentProfile = (profile) => {
  const schema = Joi.object({
    student_id: Joi.number().integer().positive().required(),
    passport_series: Joi.string().max(10).optional().allow(null, ""),
    home_address: Joi.string().max(200).optional().allow(null, ""),
    city: Joi.string().max(60).optional().allow(null, ""),
    has_dormitory: Joi.boolean().optional().allow(null),
    photo_url: Joi.string().max(255).optional().allow(null, ""),
  });

  return schema.validate(profile);
};

module.exports = { validateStudentProfile };
