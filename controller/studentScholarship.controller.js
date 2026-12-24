const { StudentScholarship, Student, Scholarship, Semester } = require("../models");
const { Op } = require("sequelize");

exports.createStudentScholarship = async (req, res) => {
  try { res.status(201).send(await StudentScholarship.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getStudentScholarships = async (req, res) => {
  try {
    res.status(200).send(await StudentScholarship.findAll({
      include: [
        { model: Student, as: "student" },
        { model: Scholarship, as: "scholarship" },
        { model: Semester, as: "semester" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getStudentScholarshipById = async (req, res) => {
  try {
    const ss = await StudentScholarship.findByPk(req.params.id, {
      include: [
        { model: Student, as: "student" },
        { model: Scholarship, as: "scholarship" },
        { model: Semester, as: "semester" },
      ],
    });
    if (!ss) return res.status(404).send("StudentScholarship not found");
    res.status(200).send(ss);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateStudentScholarship = async (req, res) => {
  try {
    const ss = await StudentScholarship.findByPk(req.params.id);
    if (!ss) return res.status(404).send("StudentScholarship not found");
    await ss.update(req.body);
    res.status(200).send(ss);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteStudentScholarship = async (req, res) => {
  try {
    const ss = await StudentScholarship.findByPk(req.params.id);
    if (!ss) return res.status(404).send("StudentScholarship not found");
    const d = await ss.toJSON();
    await ss.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchStudentScholarships = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await StudentScholarship.findAll({
      include: [{ model: Scholarship, as: "scholarship", where: { name: { [Op.iLike]: `%${query}%` } } }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};