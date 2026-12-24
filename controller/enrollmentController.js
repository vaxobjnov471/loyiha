const { Enrollment, Student, CourseOffering } = require("../models");
const { validateEnrollment } = require("../validation/enrollmentValidation");
const { Op } = require("sequelize");

const enrollmentIncludes = [
  { model: Student, as: "student" },
  { model: CourseOffering, as: "offering" },
];

exports.createEnrollment = async (req, res) => {
  const { error, value } = validateEnrollment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const enrollment = await Enrollment.create(value);
    res.status(201).send(enrollment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.findAll({ include: enrollmentIncludes });
    res.status(200).send(enrollments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchEnrollments = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? { [Op.or]: [{ student_id: Number(query) }, { offering_id: Number(query) }] }
      : {};
    const studentInclude = { model: Student, as: "student" };
    if (!isNumeric) {
      studentInclude.where = {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
        ],
      };
    }

    const enrollments = await Enrollment.findAll({
      where,
      include: [studentInclude, { model: CourseOffering, as: "offering" }],
    });
    res.status(200).send(enrollments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEnrollmentById = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByPk(req.params.id, {
      include: enrollmentIncludes,
    });
    if (!enrollment) return res.status(404).send("Enrollment not found");
    res.status(200).send(enrollment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateEnrollment = async (req, res) => {
  const { error, value } = validateEnrollment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const enrollment = await Enrollment.findByPk(req.params.id);
    if (!enrollment) return res.status(404).send("Enrollment not found");
    await enrollment.update(value);
    res.status(200).send(enrollment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByPk(req.params.id);
    if (!enrollment) return res.status(404).send("Enrollment not found");
    const enrollmentData = enrollment.toJSON();
    await enrollment.destroy();
    res.status(200).send(enrollmentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
