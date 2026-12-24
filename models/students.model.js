module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define("Student", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    group_id: { type: DataTypes.INTEGER },
    first_name: { type: DataTypes.STRING(50) },
    last_name: { type: DataTypes.STRING(50) },
    birth_date: { type: DataTypes.DATE },
    gender: { type: DataTypes.STRING(10) },
    email: { type: DataTypes.STRING(120) },
    phone_number: { type: DataTypes.STRING(20) },
    enrolled_at: { type: DataTypes.DATE },
    status: { type: DataTypes.STRING(20) }
  });

  Student.associate = (models) => {
    Student.belongsTo(models.Group, { foreignKey: "group_id", as: "group" });
    Student.hasOne(models.StudentProfile, { foreignKey: "student_id", as: "profile" });
    Student.hasMany(models.StudentParent, { foreignKey: "student_id", as: "parents" });
    Student.hasMany(models.Enrollment, { foreignKey: "student_id", as: "enrollments" });
    Student.hasMany(models.Attendance, { foreignKey: "student_id", as: "attendances" });
    Student.hasMany(models.Submission, { foreignKey: "student_id", as: "submissions" });
    Student.hasMany(models.ExamResult, { foreignKey: "student_id", as: "examResults" });
    Student.hasMany(models.StudentScholarship, { foreignKey: "student_id", as: "scholarships" });
    Student.hasMany(models.TuitionPayment, { foreignKey: "student_id", as: "payments" });
    Student.hasMany(models.BookLoan, { foreignKey: "student_id", as: "bookLoans" });
  };
  return Student;
};