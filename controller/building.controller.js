const { Building, Room } = require("../models");
const { Op } = require("sequelize");

exports.createBuilding = async (req, res) => {
  try { res.status(201).send(await Building.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getBuildings = async (req, res) => {
  try { res.status(200).send(await Building.findAll({ include: [{ model: Room, as: "rooms" }] })); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getBuildingById = async (req, res) => {
  try {
    const b = await Building.findByPk(req.params.id, { include: [{ model: Room, as: "rooms" }] });
    if (!b) return res.status(404).send("Building not found");
    res.status(200).send(b);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateBuilding = async (req, res) => {
  try {
    const b = await Building.findByPk(req.params.id);
    if (!b) return res.status(404).send("Building not found");
    await b.update(req.body); res.status(200).send(b);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteBuilding = async (req, res) => {
  try {
    const b = await Building.findByPk(req.params.id);
    if (!b) return res.status(404).send("Building not found");
    const d = await b.toJSON(); await b.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchBuildings = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Building.findAll({
      where: { [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }, { address: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};