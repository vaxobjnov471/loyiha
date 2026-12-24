const { Program, Department, Group } = require("../models");
const { Op } = require("sequelize");

exports.createProgram = async (req, res) => {
  try { res.status(201).send(await Program.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getPrograms = async (req, res) => {
  try {
    res.status(200).send(await Program.findAll({
      include: [{ model: Department, as: "department" }, { model: Group, as: "groups" }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getProgramById = async (req, res) => {
  try {
    const p = await Program.findByPk(req.params.id, {
      include: [{ model: Department, as: "department" }, { model: Group, as: "groups" }],
    });
    if (!p) return res.status(404).send("Program not found");
    res.status(200).send(p);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateProgram = async (req, res) => {
  try {
    const p = await Program.findByPk(req.params.id);
    if (!p) return res.status(404).send("Program not found");
    await p.update(req.body); res.status(200).send(p);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteProgram = async (req, res) => {
  try {
    const p = await Program.findByPk(req.params.id);
    if (!p) return res.status(404).send("Program not found");
    const d = await p.toJSON(); await p.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchPrograms = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Program.findAll({
      where: { [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }, { degree_level: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};