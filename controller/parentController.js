const { Parent } = require("../models");
const { validateParent } = require("../validation/parentValidation");
const { Op } = require("sequelize");

exports.createParent = async (req, res) => {
  const { error, value } = validateParent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const parent = await Parent.create(value);
    res.status(201).send(parent);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getParents = async (req, res) => {
  try {
    const parents = await Parent.findAll();
    res.status(200).send(parents);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchParents = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const parents = await Parent.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(parents);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getParentById = async (req, res) => {
  try {
    const parent = await Parent.findByPk(req.params.id);
    if (!parent) return res.status(404).send("Parent not found");
    res.status(200).send(parent);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateParent = async (req, res) => {
  const { error, value } = validateParent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const parent = await Parent.findByPk(req.params.id);
    if (!parent) return res.status(404).send("Parent not found");
    await parent.update(value);
    res.status(200).send(parent);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteParent = async (req, res) => {
  try {
    const parent = await Parent.findByPk(req.params.id);
    if (!parent) return res.status(404).send("Parent not found");
    const parentData = parent.toJSON();
    await parent.destroy();
    res.status(200).send(parentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
