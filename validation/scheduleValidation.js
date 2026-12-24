const Joi = require("joi");

const validateSchedule = (schedule) => {
  const schema = Joi.object({
    offering_id: Joi.number().integer().positive().required(),
    room_id: Joi.number().integer().positive().required(),
    week_day: Joi.number().integer().min(1).max(7).required(),
    start_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
    end_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).required()
  });
  return schema.validate(schedule);
};

module.exports = { validateSchedule };