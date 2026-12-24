const { StudentProfile, Student } = require("../models");
const { Op } = require("sequelize");

exports.createStudentProfile = async (req, res) => {
  try { res.status(201).send(await StudentProfile.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getStudentProfiles = async (req, res) => {
  try { res.status(200).send(await StudentProfile.findAll({ include: [{ model: Student, as: "student" }] })); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getStudentProfileById = async (req, res) => {
  try {
    const p = await StudentProfile.findByPk(req.params.id, { include: [{ model: Student, as: "student" }] });
    if (!p) return res.status(404).send("StudentProfile not found");
    res.status(200).send(p);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateStudentProfile = async (req, res) => {
  try {
    const p = await StudentProfile.findByPk(req.params.id);
    if (!p) return res.status(404).send("StudentProfile not found");
    await p.update(req.body); res.status(200).send(p);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteStudentProfile = async (req, res) => {
  try {
    const p = await StudentProfile.findByPk(req.params.id);
    if (!p) return res.status(404).send("StudentProfile not found");
    const d = await p.toJSON(); await p.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchStudentProfiles = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await StudentProfile.findAll({
      where: { [Op.or]: [{ city: { [Op.iLike]: `%${query}%` } }, { home_address: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};