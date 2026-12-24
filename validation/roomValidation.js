const Joi = require("joi");

const validateRoom = (room) => {
  const schema = Joi.object({
    building_id: Joi.number().integer().positive().required(),
    room_number: Joi.string().max(10).required(),
    capacity: Joi.number().integer().positive().required(),
    room_type: Joi.string().max(20).required(),
    has_projector: Joi.boolean().optional().default(false),
  });

  return schema.validate(room);
};

module.exports = { validateRoom };
