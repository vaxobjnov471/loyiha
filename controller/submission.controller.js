const { Submission, Assignment, Student } = require("../models");
const { Op } = require("sequelize");

exports.createSubmission = async (req, res) => {
  try { res.status(201).send(await Submission.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getSubmissions = async (req, res) => {
  try {
    res.status(200).send(await Submission.findAll({
      include: [
        { model: Assignment, as: "assignment" },
        { model: Student, as: "student" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getSubmissionById = async (req, res) => {
  try {
    const s = await Submission.findByPk(req.params.id, {
      include: [
        { model: Assignment, as: "assignment" },
        { model: Student, as: "student" },
      ],
    });
    if (!s) return res.status(404).send("Submission not found");
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateSubmission = async (req, res) => {
  try {
    const s = await Submission.findByPk(req.params.id);
    if (!s) return res.status(404).send("Submission not found");
    await s.update(req.body);
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteSubmission = async (req, res) => {
  try {
    const s = await Submission.findByPk(req.params.id);
    if (!s) return res.status(404).send("Submission not found");
    const d = await s.toJSON();
    await s.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchSubmissions = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Submission.findAll({
      where: { file_url: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};