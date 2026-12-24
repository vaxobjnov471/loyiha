const { Room, Building, Schedule, Lesson, Exam } = require("../models");
const { Op } = require("sequelize");

exports.createRoom = async (req, res) => {
  try { res.status(201).send(await Room.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getRooms = async (req, res) => {
  try {
    res.status(200).send(await Room.findAll({
      include: [
        { model: Building, as: "building" },
        { model: Schedule, as: "schedules" },
        { model: Lesson, as: "lessons" },
        { model: Exam, as: "exams" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getRoomById = async (req, res) => {
  try {
    const r = await Room.findByPk(req.params.id, {
      include: [
        { model: Building, as: "building" },
        { model: Schedule, as: "schedules" },
        { model: Lesson, as: "lessons" },
        { model: Exam, as: "exams" },
      ],
    });
    if (!r) return res.status(404).send("Room not found");
    res.status(200).send(r);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateRoom = async (req, res) => {
  try {
    const r = await Room.findByPk(req.params.id);
    if (!r) return res.status(404).send("Room not found");
    await r.update(req.body); res.status(200).send(r);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteRoom = async (req, res) => {
  try {
    const r = await Room.findByPk(req.params.id);
    if (!r) return res.status(404).send("Room not found");
    const d = await r.toJSON(); await r.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchRooms = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Room.findAll({
      where: { [Op.or]: [{ room_number: { [Op.iLike]: `%${query}%` } }, { room_type: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};