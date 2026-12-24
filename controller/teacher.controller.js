const { Teacher, Department, CourseOffering } = require("../models");
const { Op } = require("sequelize");

exports.createTeacher = async (req, res) => {
  try { res.status(201).send(await Teacher.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getTeachers = async (req, res) => {
  try {
    res.status(200).send(await Teacher.findAll({
      include: [
        { model: Department, as: "department" },
        { model: Teacher, as: "supervisor" },
        { model: Teacher, as: "subordinates" },
        { model: CourseOffering, as: "offerings" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getTeacherById = async (req, res) => {
  try {
    const t = await Teacher.findByPk(req.params.id, {
      include: [
        { model: Department, as: "department" },
        { model: Teacher, as: "supervisor" },
        { model: Teacher, as: "subordinates" },
        { model: CourseOffering, as: "offerings" },
      ],
    });
    if (!t) return res.status(404).send("Teacher not found");
    res.status(200).send(t);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateTeacher = async (req, res) => {
  try {
    const t = await Teacher.findByPk(req.params.id);
    if (!t) return res.status(404).send("Teacher not found");
    await t.update(req.body); res.status(200).send(t);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteTeacher = async (req, res) => {
  try {
    const t = await Teacher.findByPk(req.params.id);
    if (!t) return res.status(404).send("Teacher not found");
    const d = await t.toJSON(); await t.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchTeachers = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Teacher.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
        ],
      },
    }));
  } catch (e) { res.status(500).send(e.message); }
};
