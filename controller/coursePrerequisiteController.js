const { CoursePrerequisite, Course } = require("../models");
const { validateCoursePrerequisite } = require("../validation/coursePrerequisiteValidation");
const { Op } = require("sequelize");

const prerequisiteIncludes = [
  { model: Course, as: "course" },
  { model: Course, as: "prerequisite" },
];

exports.createCoursePrerequisite = async (req, res) => {
  const { error, value } = validateCoursePrerequisite(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const coursePrerequisite = await CoursePrerequisite.create(value);
    res.status(201).send(coursePrerequisite);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCoursePrerequisites = async (req, res) => {
  try {
    const coursePrerequisites = await CoursePrerequisite.findAll({
      include: prerequisiteIncludes,
    });
    res.status(200).send(coursePrerequisites);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchCoursePrerequisites = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { id: Number(query) },
            { course_id: Number(query) },
            { prerequisite_id: Number(query) },
          ],
        }
      : {
          [Op.or]: [
            { "$course.name$": { [Op.iLike]: `%${query}%` } },
            { "$course.code$": { [Op.iLike]: `%${query}%` } },
            { "$prerequisite.name$": { [Op.iLike]: `%${query}%` } },
            { "$prerequisite.code$": { [Op.iLike]: `%${query}%` } },
          ],
        };

    const coursePrerequisites = await CoursePrerequisite.findAll({
      where,
      include: prerequisiteIncludes,
      subQuery: false,
    });
    res.status(200).send(coursePrerequisites);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCoursePrerequisiteById = async (req, res) => {
  try {
    const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id, {
      include: prerequisiteIncludes,
    });
    if (!coursePrerequisite) return res.status(404).send("CoursePrerequisite not found");
    res.status(200).send(coursePrerequisite);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateCoursePrerequisite = async (req, res) => {
  const { error, value } = validateCoursePrerequisite(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
    if (!coursePrerequisite) return res.status(404).send("CoursePrerequisite not found");
    await coursePrerequisite.update(value);
    res.status(200).send(coursePrerequisite);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteCoursePrerequisite = async (req, res) => {
  try {
    const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
    if (!coursePrerequisite) return res.status(404).send("CoursePrerequisite not found");
    const coursePrerequisiteData = coursePrerequisite.toJSON();
    await coursePrerequisite.destroy();
    res.status(200).send(coursePrerequisiteData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
