const { Enrollment, Student, CourseOffering } = require("../models");
const { Op } = require("sequelize");

exports.createEnrollment = async (req, res) => {
  try { res.status(201).send(await Enrollment.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getEnrollments = async (req, res) => {
  try {
    res.status(200).send(await Enrollment.findAll({
      include: [
        { model: Student, as: "student" },
        { model: CourseOffering, as: "offering" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getEnrollmentById = async (req, res) => {
  try {
    const en = await Enrollment.findByPk(req.params.id, {
      include: [
        { model: Student, as: "student" },
        { model: CourseOffering, as: "offering" },
      ],
    });
    if (!en) return res.status(404).send("Enrollment not found");
    res.status(200).send(en);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateEnrollment = async (req, res) => {
  try {
    const en = await Enrollment.findByPk(req.params.id);
    if (!en) return res.status(404).send("Enrollment not found");
    await en.update(req.body);
    res.status(200).send(en);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteEnrollment = async (req, res) => {
  try {
    const en = await Enrollment.findByPk(req.params.id);
    if (!en) return res.status(404).send("Enrollment not found");
    const d = await en.toJSON();
    await en.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchEnrollments = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Enrollment.findAll({
      include: [{ model: Student, as: "student", where: { first_name: { [Op.iLike]: `%${query}%` } } }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};