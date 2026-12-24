const { Assignment, CourseOffering, Submission } = require("../models");
const { validateAssignment } = require("../validation/assignmentValidation");
const { Op } = require("sequelize");

const assignmentIncludes = [
  { model: CourseOffering, as: "offering" },
  { model: Submission, as: "submissions" },
];

exports.createAssignment = async (req, res) => {
  const { error, value } = validateAssignment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const assignment = await Assignment.create(value);
    res.status(201).send(assignment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.findAll({ include: assignmentIncludes });
    res.status(200).send(assignments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchAssignments = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const assignments = await Assignment.findAll({
      where: { title: { [Op.iLike]: `%${query}%` } },
    });
    res.status(200).send(assignments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findByPk(req.params.id, {
      include: assignmentIncludes,
    });
    if (!assignment) return res.status(404).send("Assignment not found");
    res.status(200).send(assignment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateAssignment = async (req, res) => {
  const { error, value } = validateAssignment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const assignment = await Assignment.findByPk(req.params.id);
    if (!assignment) return res.status(404).send("Assignment not found");
    await assignment.update(value);
    res.status(200).send(assignment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findByPk(req.params.id);
    if (!assignment) return res.status(404).send("Assignment not found");
    const assignmentData = assignment.toJSON();
    await assignment.destroy();
    res.status(200).send(assignmentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
