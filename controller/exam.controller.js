const { Exam, CourseOffering, Room, ExamResult } = require("../models");
const { Op } = require("sequelize");

exports.createExam = async (req, res) => {
  try { res.status(201).send(await Exam.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getExams = async (req, res) => {
  try {
    res.status(200).send(await Exam.findAll({
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Room, as: "room" },
        { model: ExamResult, as: "results" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getExamById = async (req, res) => {
  try {
    const ex = await Exam.findByPk(req.params.id, {
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Room, as: "room" },
        { model: ExamResult, as: "results" },
      ],
    });
    if (!ex) return res.status(404).send("Exam not found");
    res.status(200).send(ex);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateExam = async (req, res) => {
  try {
    const ex = await Exam.findByPk(req.params.id);
    if (!ex) return res.status(404).send("Exam not found");
    await ex.update(req.body);
    res.status(200).send(ex);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteExam = async (req, res) => {
  try {
    const ex = await Exam.findByPk(req.params.id);
    if (!ex) return res.status(404).send("Exam not found");
    const d = await ex.toJSON();
    await ex.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchExams = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Exam.findAll({
      where: { exam_type: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};