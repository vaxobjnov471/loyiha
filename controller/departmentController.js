const { Department, Faculty, Teacher, Course, Program } = require("../models");
const { validateDepartment } = require("../validation/departmentValidation");
const { Op } = require("sequelize");

const departmentIncludes = [
  { model: Faculty, as: "faculty" },
  { model: Teacher, as: "teachers" },
  { model: Course, as: "courses" },
  { model: Program, as: "programs" },
];

exports.createDepartment = async (req, res) => {
  const { error, value } = validateDepartment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const department = await Department.create(value);
    res.status(201).send(department);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll({ include: departmentIncludes });
    res.status(200).send(departments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchDepartments = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const departments = await Department.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(departments);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id, {
      include: departmentIncludes,
    });
    if (!department) return res.status(404).send("Department not found");
    res.status(200).send(department);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateDepartment = async (req, res) => {
  const { error, value } = validateDepartment(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) return res.status(404).send("Department not found");
    await department.update(value);
    res.status(200).send(department);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) return res.status(404).send("Department not found");
    const departmentData = department.toJSON();
    await department.destroy();
    res.status(200).send(departmentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
