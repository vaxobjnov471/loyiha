const { Group, Program, Teacher, Student } = require("../models");
const { Op } = require("sequelize");

exports.createGroup = async (req, res) => {
  try { res.status(201).send(await Group.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getGroups = async (req, res) => {
  try {
    res.status(200).send(await Group.findAll({
      include: [
        { model: Program, as: "program" },
        { model: Teacher, as: "curator" },
        { model: Student, as: "students" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getGroupById = async (req, res) => {
  try {
    const g = await Group.findByPk(req.params.id, {
      include: [
        { model: Program, as: "program" },
        { model: Teacher, as: "curator" },
        { model: Student, as: "students" },
      ],
    });
    if (!g) return res.status(404).send("Group not found");
    res.status(200).send(g);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateGroup = async (req, res) => {
  try {
    const g = await Group.findByPk(req.params.id);
    if (!g) return res.status(404).send("Group not found");
    await g.update(req.body); res.status(200).send(g);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteGroup = async (req, res) => {
  try {
    const g = await Group.findByPk(req.params.id);
    if (!g) return res.status(404).send("Group not found");
    const d = await g.toJSON(); await g.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchGroups = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Group.findAll({
      where: { [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }, { language: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};