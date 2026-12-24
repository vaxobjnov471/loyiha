const {
  Student, Group, StudentProfile, StudentParent, Enrollment, Attendance,
  Submission, ExamResult, StudentScholarship, TuitionPayment, BookLoan
} = require("../models");
const { Op } = require("sequelize");

exports.createStudent = async (req, res) => {
  try { res.status(201).send(await Student.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};
exports.getStudents = async (req, res) => {
  try {
    res.status(200).send(await Student.findAll({
      include: [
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
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};
exports.getStudentById = async (req, res) => {
  try {
    const s = await Student.findByPk(req.params.id, {
      include: [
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
      ],
    });
    if (!s) return res.status(404).send("Student not found");
    res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};
exports.updateStudent = async (req, res) => {
  try {
    const s = await Student.findByPk(req.params.id);
    if (!s) return res.status(404).send("Student not found");
    await s.update(req.body); res.status(200).send(s);
  } catch (e) { res.status(500).send(e.message); }
};
exports.deleteStudent = async (req, res) => {
  try {
    const s = await Student.findByPk(req.params.id);
    if (!s) return res.status(404).send("Student not found");
    const d = await s.toJSON(); await s.destroy(); res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};
exports.searchStudents = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Student.findAll({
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