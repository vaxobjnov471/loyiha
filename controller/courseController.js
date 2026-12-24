const { Course, Department, CoursePrerequisite, CourseOffering } = require("../models");
const { validateCourse } = require("../validation/courseValidation");
const { Op } = require("sequelize");

const courseIncludes = [
  { model: Department, as: "department" },
  { model: CoursePrerequisite, as: "prerequisites" },
  { model: CourseOffering, as: "offerings" },
];

exports.createCourse = async (req, res) => {
  const { error, value } = validateCourse(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const course = await Course.create(value);
    res.status(201).send(course);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({ include: courseIncludes });
    res.status(200).send(courses);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCourses = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const courses = await Course.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { code: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(courses);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id, {
      include: courseIncludes,
    });
    if (!course) return res.status(404).send("Course not found");
    res.status(200).send(course);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCourse = async (req, res) => {
  const { error, value } = validateCourse(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).send("Course not found");
    await course.update(value);
    res.status(200).send(course);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).send("Course not found");
    const courseData = course.toJSON();
    await course.destroy();
    res.status(200).send(courseData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
