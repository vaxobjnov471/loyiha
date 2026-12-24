const { Lesson, CourseOffering, Room, Attendance } = require("../models");
const { validateLesson } = require("../validation/lessonValidation");
const { Op } = require("sequelize");

const lessonIncludes = [
  { model: CourseOffering, as: "offering" },
  { model: Room, as: "room" },
  { model: Attendance, as: "attendances" },
];

exports.createLesson = async (req, res) => {
  const { error, value } = validateLesson(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const lesson = await Lesson.create(value);
    res.status(201).send(lesson);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLessons = async (req, res) => {
  try {
    const lessons = await Lesson.findAll({ include: lessonIncludes });
    res.status(200).send(lessons);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchLessons = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const lessons = await Lesson.findAll({
      where: {
        [Op.or]: [
          { topic: { [Op.iLike]: `%${query}%` } },
          { lesson_type: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(lessons);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id, {
      include: lessonIncludes,
    });
    if (!lesson) return res.status(404).send("Lesson not found");
    res.status(200).send(lesson);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateLesson = async (req, res) => {
  const { error, value } = validateLesson(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const lesson = await Lesson.findByPk(req.params.id);
    if (!lesson) return res.status(404).send("Lesson not found");
    await lesson.update(value);
    res.status(200).send(lesson);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id);
    if (!lesson) return res.status(404).send("Lesson not found");
    const lessonData = lesson.toJSON();
    await lesson.destroy();
    res.status(200).send(lessonData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
