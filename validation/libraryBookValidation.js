const Joi = require("joi");

const validateLibraryBook = (book) => {
  const schema = Joi.object({
    title: Joi.string().max(200).required(),
    author: Joi.string().max(120).required(),
    isbn: Joi.string().max(20).optional().allow(null, ""),
    published_year: Joi.number().integer().min(1000).max(2100).optional().allow(null),
    copies_total: Joi.number().integer().positive().required()
  });
  return schema.validate(book);
};

module.exports = { validateLibraryBook };
