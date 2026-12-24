const { ExamResult, Exam, Student } = require("../models");
const { validateExamResult } = require("../validation/examResultValidation");
const { Op } = require("sequelize");

const examResultIncludes = [
  { model: Exam, as: "exam" },
  { model: Student, as: "student" },
];

exports.createExamResult = async (req, res) => {
  const { error, value } = validateExamResult(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const examResult = await ExamResult.create(value);
    res.status(201).send(examResult);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getExamResults = async (req, res) => {
  try {
    const examResults = await ExamResult.findAll({ include: examResultIncludes });
    res.status(200).send(examResults);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchExamResults = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { exam_id: Number(query) },
            { student_id: Number(query) },
            { score: Number(query) },
          ],
        }
      : {
          [Op.or]: [
            { "$student.first_name$": { [Op.iLike]: `%${query}%` } },
            { "$student.last_name$": { [Op.iLike]: `%${query}%` } },
            { "$exam.exam_type$": { [Op.iLike]: `%${query}%` } },
          ],
        };

    const examResults = await ExamResult.findAll({
      where,
      include: examResultIncludes,
      subQuery: false,
    });
    res.status(200).send(examResults);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getExamResultById = async (req, res) => {
  try {
    const examResult = await ExamResult.findByPk(req.params.id, {
      include: examResultIncludes,
    });
    if (!examResult) return res.status(404).send("ExamResult not found");
    res.status(200).send(examResult);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateExamResult = async (req, res) => {
  const { error, value } = validateExamResult(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const examResult = await ExamResult.findByPk(req.params.id);
    if (!examResult) return res.status(404).send("ExamResult not found");
    await examResult.update(value);
    res.status(200).send(examResult);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteExamResult = async (req, res) => {
  try {
    const examResult = await ExamResult.findByPk(req.params.id);
    if (!examResult) return res.status(404).send("ExamResult not found");
    const examResultData = examResult.toJSON();
    await examResult.destroy();
    res.status(200).send(examResultData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
