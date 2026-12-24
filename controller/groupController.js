const { Group, Program, Teacher, Student } = require("../models");
const { validateGroup } = require("../validation/groupValidation");
const { Op } = require("sequelize");

const groupIncludes = [
  { model: Program, as: "program" },
  { model: Teacher, as: "curator" },
  { model: Student, as: "students" },
];

exports.createGroup = async (req, res) => {
  const { error, value } = validateGroup(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const group = await Group.create(value);
    res.status(201).send(group);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getGroups = async (req, res) => {
  try {
    const groups = await Group.findAll({ include: groupIncludes });
    res.status(200).send(groups);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchGroups = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const groups = await Group.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { language: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(groups);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getGroupById = async (req, res) => {
  try {
    const group = await Group.findByPk(req.params.id, {
      include: groupIncludes,
    });
    if (!group) return res.status(404).send("Group not found");
    res.status(200).send(group);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateGroup = async (req, res) => {
  const { error, value } = validateGroup(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).send("Group not found");
    await group.update(value);
    res.status(200).send(group);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    const group = await Group.findByPk(req.params.id);
    if (!group) return res.status(404).send("Group not found");
    const groupData = group.toJSON();
    await group.destroy();
    res.status(200).send(groupData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
