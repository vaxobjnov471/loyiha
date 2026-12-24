const { Attendance, Lesson, Student } = require("../models");
const { Op } = require("sequelize");

exports.createAttendance = async (req, res) => {
  try { res.status(201).send(await Attendance.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getAttendances = async (req, res) => {
  try {
    res.status(200).send(await Attendance.findAll({
      include: [
        { model: Lesson, as: "lesson" },
        { model: Student, as: "student" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getAttendanceById = async (req, res) => {
  try {
    const a = await Attendance.findByPk(req.params.id, {
      include: [
        { model: Lesson, as: "lesson" },
        { model: Student, as: "student" },
      ],
    });
    if (!a) return res.status(404).send("Attendance not found");
    res.status(200).send(a);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateAttendance = async (req, res) => {
  try {
    const a = await Attendance.findByPk(req.params.id);
    if (!a) return res.status(404).send("Attendance not found");
    await a.update(req.body);
    res.status(200).send(a);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteAttendance = async (req, res) => {
  try {
    const a = await Attendance.findByPk(req.params.id);
    if (!a) return res.status(404).send("Attendance not found");
    const d = await a.toJSON();
    await a.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchAttendances = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Attendance.findAll({
      where: { reason: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};