const { Lesson, CourseOffering, Room, Attendance } = require("../models");
const { Op } = require("sequelize");

exports.createLesson = async (req, res) => {
  try { res.status(201).send(await Lesson.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getLessons = async (req, res) => {
  try {
    res.status(200).send(await Lesson.findAll({
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Room, as: "room" },
        { model: Attendance, as: "attendances" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getLessonById = async (req, res) => {
  try {
    const l = await Lesson.findByPk(req.params.id, {
      include: [
        { model: CourseOffering, as: "offering" },
        { model: Room, as: "room" },
        { model: Attendance, as: "attendances" },
      ],
    });
    if (!l) return res.status(404).send("Lesson not found");
    res.status(200).send(l);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateLesson = async (req, res) => {
  try {
    const l = await Lesson.findByPk(req.params.id);
    if (!l) return res.status(404).send("Lesson not found");
    await l.update(req.body);
    res.status(200).send(l);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteLesson = async (req, res) => {
  try {
    const l = await Lesson.findByPk(req.params.id);
    if (!l) return res.status(404).send("Lesson not found");
    const d = await l.toJSON();
    await l.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchLessons = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Lesson.findAll({
      where: { [Op.or]: [{ topic: { [Op.iLike]: `%${query}%` } }, { lesson_type: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};