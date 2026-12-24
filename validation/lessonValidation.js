const Joi = require("joi");

const validateLesson = (lesson) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().positive().required(),
    room_id: Joi.number().integer().positive().required(),
    lesson_date: Joi.date().required(),
    topic: Joi.string().max(200).required(),
    lesson_type: Joi.string().max(20).required()
  });
  return schema.validate(lesson);
};

module.exports = { validateLesson };
