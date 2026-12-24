const Joi = require("joi");

const validateParent = (parent) => {
  const schema = Joi.object({
    first_name: Joi.string().max(50).required(),
    last_name: Joi.string().max(50).required(),
    phone_number: Joi.string().max(20).optional().allow(null, ""),
    workplace: Joi.string().max(120).optional().allow(null, "")
  });
  return schema.validate(parent);
};

module.exports = { validateParent };
