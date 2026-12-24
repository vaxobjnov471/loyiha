const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");

const facultyRoutes = require("./routes/facultyRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const programRoutes = require("./routes/programRoutes");
const groupRoutes = require("./routes/groupRoutes");
const buildingRoutes = require("./routes/buildingRoutes");
const roomRoutes = require("./routes/roomRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const courseRoutes = require("./routes/courseRoutes");
const coursePrerequisiteRoutes = require("./routes/coursePrerequisiteRoutes");
const semesterRoutes = require("./routes/semesterRoutes");
const scholarshipRoutes = require("./routes/scholarshipRoutes");
const studentRoutes = require("./routes/studentRoutes");
const studentProfileRoutes = require("./routes/studentProfileRoutes");
const parentRoutes = require("./routes/parentRoutes");
const studentParentRoutes = require("./routes/studentParentRoutes");
const libraryBookRoutes = require("./routes/libraryBookRoutes");
const courseOfferingRoutes = require("./routes/courseOfferingRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const examRoutes = require("./routes/examRoutes");
const examResultRoutes = require("./routes/examResultRoutes");
const studentScholarshipRoutes = require("./routes/studentScholarshipRoutes");
const tuitionPaymentRoutes = require("./routes/tuitionPaymentRoutes");
const bookLoanRoutes = require("./routes/bookLoanRoutes");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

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

sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to start the server:", error.message);
    process.exit(1);
  });
