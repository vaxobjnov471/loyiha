const { Department, Faculty, Teacher, Course, Program } = require("../models");
const { Op } = require("sequelize");

exports.createDepartment = async (req, res) => {
  try {
    const dept = await Department.create(req.body);
    res.status(201).send(dept);
  } catch (error) { res.status(500).send(error.message); }
};

exports.getDepartments = async (req, res) => {
  try {
    const depts = await Department.findAll({
      include: [
        { model: Faculty, as: "faculty" },
        { model: Teacher, as: "teachers" },
        { model: Course, as: "courses" },
        { model: Program, as: "programs" },
      ],
    });
    res.status(200).send(depts);
  } catch (error) { res.status(500).send(error.message); }
};

exports.getDepartmentById = async (req, res) => {
  try {
    const dept = await Department.findByPk(req.params.id, {
      include: [
        { model: Faculty, as: "faculty" },
        { model: Teacher, as: "teachers" },
        { model: Course, as: "courses" },
        { model: Program, as: "programs" },
      ],
    });
    if (!dept) return res.status(404).send("Department not found");
    res.status(200).send(dept);
  } catch (error) { res.status(500).send(error.message); }
};

exports.updateDepartment = async (req, res) => {
  try {
    const dept = await Department.findByPk(req.params.id);
    if (!dept) return res.status(404).send("Department not found");
    await dept.update(req.body);
    res.status(200).send(dept);
  } catch (error) { res.status(500).send(error.message); }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const dept = await Department.findByPk(req.params.id);
    if (!dept) return res.status(404).send("Department not found");
    const data = await dept.toJSON();
    await dept.destroy();
    res.status(200).send(data);
  } catch (error) { res.status(500).send(error.message); }
};

exports.searchDepartments = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    const depts = await Department.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(depts);
  } catch (error) { res.status(500).send(error.message); }
};