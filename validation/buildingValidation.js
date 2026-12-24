const Joi = require("joi");

const validateBuilding = (building) => {
  const schema = Joi.object({
    name: Joi.string().max(80).required(),
    address: Joi.string().max(150).required(),
    floors: Joi.number().integer().min(1).required()
  });
  return schema.validate(building);
};

module.exports = { validateBuilding };
