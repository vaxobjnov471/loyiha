module.exports = (sequelize, DataTypes) => {
  const StudentScholarship = sequelize.define("StudentScholarship", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: { type: DataTypes.INTEGER },
    scholarship_id: { type: DataTypes.INTEGER },
    semester_id: { type: DataTypes.INTEGER },
    awarded_at: { type: DataTypes.DATE }
  });

  StudentScholarship.associate = (models) => {
    StudentScholarship.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
    StudentScholarship.belongsTo(models.Scholarship, { foreignKey: "scholarship_id", as: "scholarship" });
    StudentScholarship.belongsTo(models.Semester, { foreignKey: "semester_id", as: "semester" });
  };
  return StudentScholarship;
};