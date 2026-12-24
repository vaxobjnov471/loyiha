const { Attendance, Lesson, Student } = require("../models");
const { validateAttendance } = require("../validation/attendanceValidation");
const { Op } = require("sequelize");

const attendanceIncludes = [
  { model: Lesson, as: "lesson" },
  { model: Student, as: "student" },
];

exports.createAttendance = async (req, res) => {
  const { error, value } = validateAttendance(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const attendance = await Attendance.create(value);
    res.status(201).send(attendance);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAttendances = async (req, res) => {
  try {
    const attendances = await Attendance.findAll({ include: attendanceIncludes });
    res.status(200).send(attendances);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchAttendances = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const attendances = await Attendance.findAll({
      where: { reason: { [Op.iLike]: `%${query}%` } },
    });
    res.status(200).send(attendances);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAttendanceById = async (req, res) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id, {
      include: attendanceIncludes,
    });
    if (!attendance) return res.status(404).send("Attendance not found");
    res.status(200).send(attendance);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateAttendance = async (req, res) => {
  const { error, value } = validateAttendance(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const attendance = await Attendance.findByPk(req.params.id);
    if (!attendance) return res.status(404).send("Attendance not found");
    await attendance.update(value);
    res.status(200).send(attendance);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id);
    if (!attendance) return res.status(404).send("Attendance not found");
    const attendanceData = attendance.toJSON();
    await attendance.destroy();
    res.status(200).send(attendanceData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
