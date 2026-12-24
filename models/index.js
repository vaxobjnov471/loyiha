const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Faculty = require("./faculties")(sequelize, Sequelize);
const Department = require("./departments")(sequelize, Sequelize);
const Program = require("./programs")(sequelize, Sequelize);
const Group = require("./groups")(sequelize, Sequelize);
const Building = require("./buildings")(sequelize, Sequelize);
const Room = require("./rooms")(sequelize, Sequelize);
const Teacher = require("./teachers")(sequelize, Sequelize);
const Course = require("./courses")(sequelize, Sequelize);
const CoursePrerequisite = require("./course_prerequisites")(sequelize, Sequelize);
const Semester = require("./semesters")(sequelize, Sequelize);
const Scholarship = require("./scholarships")(sequelize, Sequelize);
const Student = require("./students")(sequelize, Sequelize);
const StudentProfile = require("./student_profiles")(sequelize, Sequelize);
const Parent = require("./parents")(sequelize, Sequelize);
const StudentParent = require("./student_parents")(sequelize, Sequelize);
const LibraryBook = require("./library_books")(sequelize, Sequelize);
const CourseOffering = require("./course_offerings")(sequelize, Sequelize);
const Enrollment = require("./enrollments")(sequelize, Sequelize);
const Schedule = require("./schedules")(sequelize, Sequelize);
const Lesson = require("./lessons")(sequelize, Sequelize);
const Assignment = require("./assignments")(sequelize, Sequelize);
const Attendance = require("./attendance")(sequelize, Sequelize);
const Submission = require("./submissions")(sequelize, Sequelize);
const Exam = require("./exams")(sequelize, Sequelize);
const ExamResult = require("./exam_results")(sequelize, Sequelize);
const StudentScholarship = require("./student_scholarships")(sequelize, Sequelize);
const TuitionPayment = require("./tuition_payments")(sequelize, Sequelize);
const BookLoan = require("./book_loans")(sequelize, Sequelize);

Faculty.associate(sequelize.models);
Department.associate(sequelize.models);
Program.associate(sequelize.models);
Group.associate(sequelize.models);
Building.associate(sequelize.models);
Room.associate(sequelize.models);
Teacher.associate(sequelize.models);
Course.associate(sequelize.models);
CoursePrerequisite.associate(sequelize.models);
Semester.associate(sequelize.models);
Scholarship.associate(sequelize.models);
Student.associate(sequelize.models);
StudentProfile.associate(sequelize.models);
Parent.associate(sequelize.models);
StudentParent.associate(sequelize.models);
LibraryBook.associate(sequelize.models);
CourseOffering.associate(sequelize.models);
Enrollment.associate(sequelize.models);
Schedule.associate(sequelize.models);
Lesson.associate(sequelize.models);
Assignment.associate(sequelize.models);
Attendance.associate(sequelize.models);
Submission.associate(sequelize.models);
Exam.associate(sequelize.models);
ExamResult.associate(sequelize.models);
StudentScholarship.associate(sequelize.models);
TuitionPayment.associate(sequelize.models);
BookLoan.associate(sequelize.models);

module.exports = {
  Faculty,
  Department,
  Program,
  Group,
  Building,
  Room,
  Teacher,
  Course,
  CoursePrerequisite,
  Semester,
  Scholarship,
  Student,
  StudentProfile,
  Parent,
  StudentParent,
  LibraryBook,
  CourseOffering,
  Enrollment,
  Schedule,
  Lesson,
  Assignment,
  Attendance,
  Submission,
  Exam,
  ExamResult,
  StudentScholarship,
  TuitionPayment,
  BookLoan,
  sequelize
};