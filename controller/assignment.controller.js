const { Assignment, CourseOffering, Submission } = require("../models");
const { Op } = require("sequelize");

exports.createAssignment = async (req, res) => {
  try { res.status(201).send(await Assignment.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getAssignments = async (req, res) => {
  try {
    res.status(200).send(await Assignment.findAll({
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Submission, as: "submissions" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getAssignmentById = async (req, res) => {
  try {
    const a = await Assignment.findByPk(req.params.id, {
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Submission, as: "submissions" },
      ],
    });
    if (!a) return res.status(404).send("Assignment not found");
    res.status(200).send(a);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateAssignment = async (req, res) => {
  try {
    const a = await Assignment.findByPk(req.params.id);
    if (!a) return res.status(404).send("Assignment not found");
    await a.update(req.body);
    res.status(200).send(a);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteAssignment = async (req, res) => {
  try {
    const a = await Assignment.findByPk(req.params.id);
    if (!a) return res.status(404).send("Assignment not found");
    const d = await a.toJSON();
    await a.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchAssignments = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Assignment.findAll({
      where: { title: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};