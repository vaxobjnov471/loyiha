const { Schedule, CourseOffering, Room } = require("../models");
const { Op } = require("sequelize");

exports.createSchedule = async (req, res) => {
  try { res.status(201).send(await Schedule.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getSchedules = async (req, res) => {
  try {
    res.status(200).send(await Schedule.findAll({
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Room, as: "room" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getScheduleById = async (req, res) => {
  try {
    const s = await Schedule.findByPk(req.params.id, {
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Room, as: "room" },
      ],
    });
    if (!s) return res.status(404).send("Schedule not found");
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateSchedule = async (req, res) => {
  try {
    const s = await Schedule.findByPk(req.params.id);
    if (!s) return res.status(404).send("Schedule not found");
    await s.update(req.body);
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteSchedule = async (req, res) => {
  try {
    const s = await Schedule.findByPk(req.params.id);
    if (!s) return res.status(404).send("Schedule not found");
    const d = await s.toJSON();
    await s.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchSchedules = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Schedule.findAll({
      where: { week_day: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};