module.exports = (sequelize, DataTypes) => {
  const Enrollment = sequelize.define("Enrollment", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: { type: DataTypes.INTEGER },
    offering_id: { type: DataTypes.INTEGER },
    enrolled_at: { type: DataTypes.DATE },
    final_grade: { type: DataTypes.INTEGER }
  });

  Enrollment.associate = (models) => {
    Enrollment.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
    Enrollment.belongsTo(models.CourseOffering, { foreignKey: "offering_id", as: "offering" });
  };
  return Enrollment;
};