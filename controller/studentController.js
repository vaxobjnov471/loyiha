const {
  Student,
  Group,
  StudentProfile,
  StudentParent,
  Enrollment,
  Attendance,
  Submission,
  ExamResult,
  StudentScholarship,
  TuitionPayment,
  BookLoan,
} = require("../models");
const { validateStudent } = require("../validation/studentValidation");
const { Op } = require("sequelize");

const studentIncludes = [
  { model: Group, as: "group" },
  { model: StudentProfile, as: "profile" },
  { model: StudentParent, as: "parents" },
  { model: Enrollment, as: "enrollments" },
  { model: Attendance, as: "attendances" },
  { model: Submission, as: "submissions" },
  { model: ExamResult, as: "examResults" },
  { model: StudentScholarship, as: "scholarships" },
  { model: TuitionPayment, as: "payments" },
  { model: BookLoan, as: "bookLoans" },
];

exports.createStudent = async (req, res) => {
  const { error, value } = validateStudent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const student = await Student.create(value);
    res.status(201).send(student);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.findAll({ include: studentIncludes });
    res.status(200).send(students);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudents = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const students = await Student.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { email: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(students);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      include: studentIncludes,
    });
    if (!student) return res.status(404).send("Student not found");
    res.status(200).send(student);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudent = async (req, res) => {
  const { error, value } = validateStudent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");
    await student.update(value);
    res.status(200).send(student);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");
    const studentData = student.toJSON();
    await student.destroy();
    res.status(200).send(studentData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
