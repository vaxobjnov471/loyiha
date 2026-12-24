const {
  CourseOffering, Course, Semester, Teacher,
  Enrollment, Schedule, Lesson, Assignment, Exam,
} = require("../models");
const { Op } = require("sequelize");

exports.createCourseOffering = async (req, res) => {
  try { res.status(201).send(await CourseOffering.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getCourseOfferings = async (req, res) => {
  try {
    res.status(200).send(await CourseOffering.findAll({
      include: [
        { model: Course, as: "course" },
        { model: Semester, as: "semester" },
        { model: Teacher, as: "teacher" },
        { model: Enrollment, as: "enrollments" },
        { model: Schedule, as: "schedules" },
        { model: Lesson, as: "lessons" },
        { model: Assignment, as: "assignments" },
        { model: Exam, as: "exams" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getCourseOfferingById = async (req, res) => {
  try {
    const o = await CourseOffering.findByPk(req.params.id, {
      include: [
        { model: Course, as: "course" },
        { model: Semester, as: "semester" },
        { model: Teacher, as: "teacher" },
        { model: Enrollment, as: "enrollments" },
        { model: Schedule, as: "schedules" },
        { model: Lesson, as: "lessons" },
        { model: Assignment, as: "assignments" },
        { model: Exam, as: "exams" },
      ],
    });
    if (!o) return res.status(404).send("CourseOffering not found");
    res.status(200).send(o);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateCourseOffering = async (req, res) => {
  try {
    const o = await CourseOffering.findByPk(req.params.id);
    if (!o) return res.status(404).send("CourseOffering not found");
    await o.update(req.body);
    res.status(200).send(o);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteCourseOffering = async (req, res) => {
  try {
    const o = await CourseOffering.findByPk(req.params.id);
    if (!o) return res.status(404).send("CourseOffering not found");
    const d = await o.toJSON();
    await o.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchCourseOfferings = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await CourseOffering.findAll({
      include: [{ model: Course, as: "course", where: { name: { [Op.iLike]: `%${query}%` } } }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};