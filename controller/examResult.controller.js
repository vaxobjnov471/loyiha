const { ExamResult, Exam, Student } = require("../models");
const { Op } = require("sequelize");

exports.createExamResult = async (req, res) => {
  try { res.status(201).send(await ExamResult.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getExamResults = async (req, res) => {
  try {
    res.status(200).send(await ExamResult.findAll({
      include: [
        { model: Exam, as: "exam" },
        { model: Student, as: "student" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getExamResultById = async (req, res) => {
  try {
    const er = await ExamResult.findByPk(req.params.id, {
      include: [
        { model: Exam, as: "exam" },
        { model: Student, as: "student" },
      ],
    });
    if (!er) return res.status(404).send("ExamResult not found");
    res.status(200).send(er);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateExamResult = async (req, res) => {
  try {
    const er = await ExamResult.findByPk(req.params.id);
    if (!er) return res.status(404).send("ExamResult not found");
    await er.update(req.body);
    res.status(200).send(er);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteExamResult = async (req, res) => {
  try {
    const er = await ExamResult.findByPk(req.params.id);
    if (!er) return res.status(404).send("ExamResult not found");
    const d = await er.toJSON();
    await er.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchExamResults = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await ExamResult.findAll({
      where: { score: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};