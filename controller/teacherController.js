const { Teacher, Department, CourseOffering } = require("../models");
const { validateTeacher } = require("../validation/teacherValidation");
const { Op } = require("sequelize");

const teacherIncludes = [
  { model: Department, as: "department" },
  { model: Teacher, as: "supervisor" },
  { model: Teacher, as: "subordinates" },
  { model: CourseOffering, as: "offerings" },
];

exports.createTeacher = async (req, res) => {
  const { error, value } = validateTeacher(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const teacher = await Teacher.create(value);
    res.status(201).send(teacher);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.findAll({ include: teacherIncludes });
    res.status(200).send(teachers);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchTeachers = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const teachers = await Teacher.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(teachers);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id, {
      include: teacherIncludes,
    });
    if (!teacher) return res.status(404).send("Teacher not found");
    res.status(200).send(teacher);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateTeacher = async (req, res) => {
  const { error, value } = validateTeacher(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher) return res.status(404).send("Teacher not found");
    await teacher.update(value);
    res.status(200).send(teacher);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (!teacher) return res.status(404).send("Teacher not found");
    const teacherData = teacher.toJSON();
    await teacher.destroy();
    res.status(200).send(teacherData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
