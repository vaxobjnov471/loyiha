const { TuitionPayment, Student, Semester } = require("../models");
const { Op } = require("sequelize");

exports.createTuitionPayment = async (req, res) => {
  try { res.status(201).send(await TuitionPayment.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getTuitionPayments = async (req, res) => {
  try {
    res.status(200).send(await TuitionPayment.findAll({
      include: [
        { model: Student, as: "student" },
        { model: Semester, as: "semester" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getTuitionPaymentById = async (req, res) => {
  try {
    const tp = await TuitionPayment.findByPk(req.params.id, {
      include: [
        { model: Student, as: "student" },
        { model: Semester, as: "semester" },
      ],
    });
    if (!tp) return res.status(404).send("TuitionPayment not found");
    res.status(200).send(tp);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateTuitionPayment = async (req, res) => {
  try {
    const tp = await TuitionPayment.findByPk(req.params.id);
    if (!tp) return res.status(404).send("TuitionPayment not found");
    await tp.update(req.body);
    res.status(200).send(tp);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteTuitionPayment = async (req, res) => {
  try {
    const tp = await TuitionPayment.findByPk(req.params.id);
    if (!tp) return res.status(404).send("TuitionPayment not found");
    const d = await tp.toJSON();
    await tp.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchTuitionPayments = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await TuitionPayment.findAll({
      where: { method: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};