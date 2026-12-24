const {
  CourseOffering,
  Course,
  Semester,
  Teacher,
  Enrollment,
  Schedule,
  Lesson,
  Assignment,
  Exam,
} = require("../models");
const { validateCourseOffering } = require("../validation/courseOfferingValidation");
const { Op } = require("sequelize");

const courseOfferingIncludes = [
  { model: Course, as: "course" },
  { model: Semester, as: "semester" },
  { model: Teacher, as: "teacher" },
  { model: Enrollment, as: "enrollments" },
  { model: Schedule, as: "schedules" },
  { model: Lesson, as: "lessons" },
  { model: Assignment, as: "assignments" },
  { model: Exam, as: "exams" },
];

exports.createCourseOffering = async (req, res) => {
  const { error, value } = validateCourseOffering(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const courseOffering = await CourseOffering.create(value);
    res.status(201).send(courseOffering);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourseOfferings = async (req, res) => {
  try {
    const courseOfferings = await CourseOffering.findAll({
      include: courseOfferingIncludes,
    });
    res.status(200).send(courseOfferings);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCourseOfferings = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { id: Number(query) },
            { course_id: Number(query) },
            { semester_id: Number(query) },
            { teacher_id: Number(query) },
          ],
        }
      : {};
    const courseInclude = { model: Course, as: "course" };
    if (!isNumeric) {
      courseInclude.where = {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { code: { [Op.iLike]: `%${query}%` } },
        ],
      };
    }

    const courseOfferings = await CourseOffering.findAll({
      where,
      include: [
        courseInclude,
        { model: Semester, as: "semester" },
        { model: Teacher, as: "teacher" },
      ],
    });
    res.status(200).send(courseOfferings);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourseOfferingById = async (req, res) => {
  try {
    const courseOffering = await CourseOffering.findByPk(req.params.id, {
      include: courseOfferingIncludes,
    });
    if (!courseOffering) return res.status(404).send("CourseOffering not found");
    res.status(200).send(courseOffering);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCourseOffering = async (req, res) => {
  const { error, value } = validateCourseOffering(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const courseOffering = await CourseOffering.findByPk(req.params.id);
    if (!courseOffering) return res.status(404).send("CourseOffering not found");
    await courseOffering.update(value);
    res.status(200).send(courseOffering);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCourseOffering = async (req, res) => {
  try {
    const courseOffering = await CourseOffering.findByPk(req.params.id);
    if (!courseOffering) return res.status(404).send("CourseOffering not found");
    const courseOfferingData = courseOffering.toJSON();
    await courseOffering.destroy();
    res.status(200).send(courseOfferingData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
