const { Submission, Assignment, Student } = require("../models");
const { validateSubmission } = require("../validation/submissionValidation");
const { Op } = require("sequelize");

const submissionIncludes = [
  { model: Assignment, as: "assignment" },
  { model: Student, as: "student" },
];

exports.createSubmission = async (req, res) => {
  const { error, value } = validateSubmission(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const submission = await Submission.create(value);
    res.status(201).send(submission);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.findAll({ include: submissionIncludes });
    res.status(200).send(submissions);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSubmissions = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { student_id: Number(query) },
            { assignment_id: Number(query) },
            { score: Number(query) },
          ],
        }
      : {
          [Op.or]: [
            { file_url: { [Op.iLike]: `%${query}%` } },
            { "$student.first_name$": { [Op.iLike]: `%${query}%` } },
            { "$student.last_name$": { [Op.iLike]: `%${query}%` } },
            { "$assignment.title$": { [Op.iLike]: `%${query}%` } },
          ],
        };

    const submissions = await Submission.findAll({
      where,
      include: submissionIncludes,
      subQuery: false,
    });
    res.status(200).send(submissions);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSubmissionById = async (req, res) => {
  try {
    const submission = await Submission.findByPk(req.params.id, {
      include: submissionIncludes,
    });
    if (!submission) return res.status(404).send("Submission not found");
    res.status(200).send(submission);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSubmission = async (req, res) => {
  const { error, value } = validateSubmission(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const submission = await Submission.findByPk(req.params.id);
    if (!submission) return res.status(404).send("Submission not found");
    await submission.update(value);
    res.status(200).send(submission);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSubmission = async (req, res) => {
  try {
    const submission = await Submission.findByPk(req.params.id);
    if (!submission) return res.status(404).send("Submission not found");
    const submissionData = submission.toJSON();
    await submission.destroy();
    res.status(200).send(submissionData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
