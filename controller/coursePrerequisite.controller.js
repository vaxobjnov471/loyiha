const { CoursePrerequisite, Course } = require("../models");
const { Op } = require("sequelize");

exports.createCoursePrerequisite = async (req, res) => {
  try { res.status(201).send(await CoursePrerequisite.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getCoursePrerequisites = async (req, res) => {
  try {
    res.status(200).send(await CoursePrerequisite.findAll({
      include: [
        { model: Course, as: "course" },
        { model: Course, as: "prerequisite" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getCoursePrerequisiteById = async (req, res) => {
  try {
    const cp = await CoursePrerequisite.findByPk(req.params.id, {
      include: [
        { model: Course, as: "course" },
        { model: Course, as: "prerequisite" },
      ],
    });
    if (!cp) return res.status(404).send("CoursePrerequisite not found");
    res.status(200).send(cp);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateCoursePrerequisite = async (req, res) => {
  try {
    const cp = await CoursePrerequisite.findByPk(req.params.id);
    if (!cp) return res.status(404).send("CoursePrerequisite not found");
    await cp.update(req.body); res.status(200).send(cp);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteCoursePrerequisite = async (req, res) => {
  try {
    const cp = await CoursePrerequisite.findByPk(req.params.id);
    if (!cp) return res.status(404).send("CoursePrerequisite not found");
    const d = await cp.toJSON(); await cp.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchCoursePrerequisites = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await CoursePrerequisite.findAll({
      where: { id: { [Op.iLike]: `%${query}%` } },
    }));
  } catch (e) { res.status(500).send(e.message); }
};