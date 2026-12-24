const { Course, Department, CoursePrerequisite, CourseOffering } = require("../models");
const { Op } = require("sequelize");

exports.createCourse = async (req, res) => {
  try { res.status(201).send(await Course.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getCourses = async (req, res) => {
  try {
    res.status(200).send(await Course.findAll({
      include: [
        { model: Department, as: "department" },
        { model: CoursePrerequisite, as: "prerequisites" },
        { model: CourseOffering, as: "offerings" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getCourseById = async (req, res) => {
  try {
    const c = await Course.findByPk(req.params.id, {
      include: [
        { model: Department, as: "department" },
        { model: CoursePrerequisite, as: "prerequisites" },
        { model: CourseOffering, as: "offerings" },
      ],
    });
    if (!c) return res.status(404).send("Course not found");
    res.status(200).send(c);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateCourse = async (req, res) => {
  try {
    const c = await Course.findByPk(req.params.id);
    if (!c) return res.status(404).send("Course not found");
    await c.update(req.body); res.status(200).send(c);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteCourse = async (req, res) => {
  try {
    const c = await Course.findByPk(req.params.id);
    if (!c) return res.status(404).send("Course not found");
    const d = await c.toJSON(); await c.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchCourses = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Course.findAll({
      where: { [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }, { code: { [Op.iLike]: `%${query}%` } }] },
    }));
  } catch (e) { res.status(500).send(e.message); }
};