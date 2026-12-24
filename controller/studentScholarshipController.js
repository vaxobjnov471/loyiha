const { StudentScholarship, Student, Scholarship, Semester } = require("../models");
const { validateStudentScholarship } = require("../validation/studentScholarshipValidation");
const { Op } = require("sequelize");

exports.createStudentScholarship = async (req, res) => {
  const { error, value } = validateStudentScholarship(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const studentScholarship = await StudentScholarship.create(value);
    res.status(201).send(studentScholarship);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentScholarships = async (req, res) => {
  try {
    const studentScholarships = await StudentScholarship.findAll({
      include: [
        { model: Student, as: "student" },
        { model: Scholarship, as: "scholarship" },
        { model: Semester, as: "semester" },
      ],
    });
    res.status(200).send(studentScholarships);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudentScholarships = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { student_id: Number(query) },
            { scholarship_id: Number(query) },
            { semester_id: Number(query) },
          ],
        }
      : {};
    const scholarshipInclude = { model: Scholarship, as: "scholarship" };
    if (!isNumeric) {
      scholarshipInclude.where = { name: { [Op.iLike]: `%${query}%` } };
    }

    const studentScholarships = await StudentScholarship.findAll({
      where,
      include: [
        { model: Student, as: "student" },
        scholarshipInclude,
        { model: Semester, as: "semester" },
      ],
    });
    res.status(200).send(studentScholarships);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentScholarshipById = async (req, res) => {
  try {
    const studentScholarship = await StudentScholarship.findByPk(req.params.id, {
      include: [
        { model: Student, as: "student" },
        { model: Scholarship, as: "scholarship" },
        { model: Semester, as: "semester" },
      ],
    });
    if (!studentScholarship) return res.status(404).send("StudentScholarship not found");
    res.status(200).send(studentScholarship);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudentScholarship = async (req, res) => {
  const { error, value } = validateStudentScholarship(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const studentScholarship = await StudentScholarship.findByPk(req.params.id);
    if (!studentScholarship) return res.status(404).send("StudentScholarship not found");
    await studentScholarship.update(value);
    res.status(200).send(studentScholarship);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudentScholarship = async (req, res) => {
  try {
    const studentScholarship = await StudentScholarship.findByPk(req.params.id);
    if (!studentScholarship) return res.status(404).send("StudentScholarship not found");
    const studentScholarshipData = studentScholarship.toJSON();
    await studentScholarship.destroy();
    res.status(200).send(studentScholarshipData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
