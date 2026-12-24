const { TuitionPayment, Student, Semester } = require("../models");
const { validateTuitionPayment } = require("../validation/tuitionPaymentValidation");
const { Op } = require("sequelize");

exports.createTuitionPayment = async (req, res) => {
  const { error, value } = validateTuitionPayment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const tuitionPayment = await TuitionPayment.create(value);
    res.status(201).send(tuitionPayment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTuitionPayments = async (req, res) => {
  try {
    const tuitionPayments = await TuitionPayment.findAll({
      include: [
        { model: Student, as: "student" },
        { model: Semester, as: "semester" },
      ],
    });
    res.status(200).send(tuitionPayments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchTuitionPayments = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { student_id: Number(query) },
            { semester_id: Number(query) },
          ],
        }
      : { method: { [Op.iLike]: `%${query}%` } };

    const tuitionPayments = await TuitionPayment.findAll({
      where,
      include: [
        { model: Student, as: "student" },
        { model: Semester, as: "semester" },
      ],
    });
    res.status(200).send(tuitionPayments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTuitionPaymentById = async (req, res) => {
  try {
    const tuitionPayment = await TuitionPayment.findByPk(req.params.id, {
      include: [
        { model: Student, as: "student" },
        { model: Semester, as: "semester" },
      ],
    });
    if (!tuitionPayment) return res.status(404).send("TuitionPayment not found");
    res.status(200).send(tuitionPayment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTuitionPayment = async (req, res) => {
  const { error, value } = validateTuitionPayment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
    if (!tuitionPayment) return res.status(404).send("TuitionPayment not found");
    await tuitionPayment.update(value);
    res.status(200).send(tuitionPayment);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTuitionPayment = async (req, res) => {
  try {
    const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
    if (!tuitionPayment) return res.status(404).send("TuitionPayment not found");
    const tuitionPaymentData = tuitionPayment.toJSON();
    await tuitionPayment.destroy();
    res.status(200).send(tuitionPaymentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
