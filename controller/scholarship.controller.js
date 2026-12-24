const { Scholarship, StudentScholarship } = require("../models");
const { Op } = require("sequelize");

exports.createScholarship = async (req, res) => {
  try { res.status(201).send(await Scholarship.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getScholarships = async (req, res) => {
  try {
    res.status(200).send(await Scholarship.findAll({
      include: [{ model: StudentScholarship, as: "studentScholarships" }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getScholarshipById = async (req, res) => {
  try {
    const s = await Scholarship.findByPk(req.params.id, {
      include: [{ model: StudentScholarship, as: "studentScholarships" }],
    });
    if (!s) return res.status(404).send("Scholarship not found");
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateScholarship = async (req, res) => {
  try {
    const s = await Scholarship.findByPk(req.params.id);
    if (!s) return res.status(404).send("Scholarship not found");
    await s.update(req.body); res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteScholarship = async (req, res) => {
  try {
    const s = await Scholarship.findByPk(req.params.id);
    if (!s) return res.status(404).send("Scholarship not found");
    const d = await s.toJSON(); await s.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchScholarships = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Scholarship.findAll({
      where: { name: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};