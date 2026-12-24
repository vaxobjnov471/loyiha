const { Semester, CourseOffering, StudentScholarship, TuitionPayment } = require("../models");
const { Op } = require("sequelize");

exports.createSemester = async (req, res) => {
  try { res.status(201).send(await Semester.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getSemesters = async (req, res) => {
  try {
    res.status(200).send(await Semester.findAll({
      include: [
        { model: CourseOffering, as: "offerings" },
        { model: StudentScholarship, as: "scholarships" },
        { model: TuitionPayment, as: "payments" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getSemesterById = async (req, res) => {
  try {
    const s = await Semester.findByPk(req.params.id, {
      include: [
        { model: CourseOffering, as: "offerings" },
        { model: StudentScholarship, as: "scholarships" },
        { model: TuitionPayment, as: "payments" },
      ],
    });
    if (!s) return res.status(404).send("Semester not found");
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateSemester = async (req, res) => {
  try {
    const s = await Semester.findByPk(req.params.id);
    if (!s) return res.status(404).send("Semester not found");
    await s.update(req.body); res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteSemester = async (req, res) => {
  try {
    const s = await Semester.findByPk(req.params.id);
    if (!s) return res.status(404).send("Semester not found");
    const d = await s.toJSON(); await s.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchSemesters = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Semester.findAll({
      where: { name: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};