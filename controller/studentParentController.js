const { StudentParent, Student, Parent } = require("../models");
const { validateStudentParent } = require("../validation/studentParentValidation");
const { Op } = require("sequelize");

const studentParentIncludes = [
  { model: Student, as: "student" },
  { model: Parent, as: "parent" },
];

exports.createStudentParent = async (req, res) => {
  const { error, value } = validateStudentParent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const studentParent = await StudentParent.create(value);
    res.status(201).send(studentParent);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentParents = async (req, res) => {
  try {
    const studentParents = await StudentParent.findAll({
      include: studentParentIncludes,
    });
    res.status(200).send(studentParents);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudentParents = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const studentParents = await StudentParent.findAll({
      where: { relation: { [Op.iLike]: `%${query}%` } },
    });
    res.status(200).send(studentParents);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentParentById = async (req, res) => {
  try {
    const studentParent = await StudentParent.findByPk(req.params.id, {
      include: studentParentIncludes,
    });
    if (!studentParent) return res.status(404).send("StudentParent not found");
    res.status(200).send(studentParent);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudentParent = async (req, res) => {
  const { error, value } = validateStudentParent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const studentParent = await StudentParent.findByPk(req.params.id);
    if (!studentParent) return res.status(404).send("StudentParent not found");
    await studentParent.update(value);
    res.status(200).send(studentParent);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudentParent = async (req, res) => {
  try {
    const studentParent = await StudentParent.findByPk(req.params.id);
    if (!studentParent) return res.status(404).send("StudentParent not found");
    const studentParentData = studentParent.toJSON();
    await studentParent.destroy();
    res.status(200).send(studentParentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
