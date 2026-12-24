
const { StudentParent, Student, Parent } = require("../models");
const { Op } = require("sequelize");

exports.createStudentParent = async (req, res) => {
  try { res.status(201).send(await StudentParent.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getStudentParents = async (req, res) => {
  try {
    res.status(200).send(await StudentParent.findAll({
      include: [
        { model: Student, as: "student" },
        { model: Parent, as: "parent" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getStudentParentById = async (req, res) => {
  try {
    const sp = await StudentParent.findByPk(req.params.id, {
      include: [
        { model: Student, as: "student" },
        { model: Parent, as: "parent" },
      ],
    });
    if (!sp) return res.status(404).send("StudentParent not found");
    res.status(200).send(sp);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateStudentParent = async (req, res) => {
  try {
    const sp = await StudentParent.findByPk(req.params.id);
    if (!sp) return res.status(404).send("StudentParent not found");
    await sp.update(req.body);
    res.status(200).send(sp);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteStudentParent = async (req, res) => {
  try {
    const sp = await StudentParent.findByPk(req.params.id);
    if (!sp) return res.status(404).send("StudentParent not found");
    const d = await sp.toJSON();
    await sp.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchStudentParents = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await StudentParent.findAll({
      where: { relation: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};