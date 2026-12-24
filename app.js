const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const cors = require("cors");
dotenv.config();

const app = express();

const setupSwagger = require("./swagger/swagger");

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

// Barcha route'larni chaqirish
const facultyRoutes = require("./routes/faculty.routes");
const departmentRoutes = require("./routes/department.routes");
const programRoutes = require("./routes/program.routes");
const groupRoutes = require("./routes/group.routes");
const buildingRoutes = require("./routes/building.routes");
const roomRoutes = require("./routes/room.routes");
const teacherRoutes = require("./routes/teacher.routes");
const courseRoutes = require("./routes/course.routes");
const coursePrerequisiteRoutes = require("./routes/coursePrerequisite.routes");
const semesterRoutes = require("./routes/semester.routes");
const scholarshipRoutes = require("./routes/scholarship.routes");
const studentRoutes = require("./routes/student.routes");
const studentProfileRoutes = require("./routes/studentProfile.routes");
const parentRoutes = require("./routes/parent.routes");
const studentParentRoutes = require("./routes/studentParent.routes");
const libraryBookRoutes = require("./routes/libraryBook.routes");
const courseOfferingRoutes = require("./routes/courseOffering.routes");
const enrollmentRoutes = require("./routes/enrollment.routes");
const scheduleRoutes = require("./routes/schedule.routes");
const lessonRoutes = require("./routes/lesson.routes");
const assignmentRoutes = require("./routes/assignment.routes");
const attendanceRoutes = require("./routes/attendance.routes");
const submissionRoutes = require("./routes/submission.routes");
const examRoutes = require("./routes/exam.routes");
const examResultRoutes = require("./routes/examResult.routes");
const studentScholarshipRoutes = require("./routes/studentScholarship.routes");
const tuitionPaymentRoutes = require("./routes/tuitionPayment.routes");
const bookLoanRoutes = require("./routes/bookLoan.routes");

app.use("/api", facultyRoutes);
app.use("/api", departmentRoutes);
app.use("/api", programRoutes);
app.use("/api", groupRoutes);
app.use("/api", buildingRoutes);
app.use("/api", roomRoutes);
app.use("/api", teacherRoutes);
app.use("/api", courseRoutes);
app.use("/api", coursePrerequisiteRoutes);
app.use("/api", semesterRoutes);
app.use("/api", scholarshipRoutes);
app.use("/api", studentRoutes);
app.use("/api", studentProfileRoutes);
app.use("/api", parentRoutes);
app.use("/api", studentParentRoutes);
app.use("/api", libraryBookRoutes);
app.use("/api", courseOfferingRoutes);
app.use("/api", enrollmentRoutes);
app.use("/api", scheduleRoutes);
app.use("/api", lessonRoutes);
app.use("/api", assignmentRoutes);
app.use("/api", attendanceRoutes);
app.use("/api", submissionRoutes);
app.use("/api", examRoutes);
app.use("/api", examResultRoutes);
app.use("/api", studentScholarshipRoutes);
app.use("/api", tuitionPaymentRoutes);
app.use("/api", bookLoanRoutes);

setupSwagger(app);

const PORT = process.env.PORT || 3333;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});