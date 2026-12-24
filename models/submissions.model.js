module.exports = (sequelize, DataTypes) => {
  const Submission = sequelize.define("Submission", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    assignment_id: { type: DataTypes.INTEGER },
    student_id: { type: DataTypes.INTEGER },
    submitted_at: { type: DataTypes.DATE },
    file_url: { type: DataTypes.STRING(255) },
    score: { type: DataTypes.INTEGER }
  });

  Submission.associate = (models) => {
    Submission.belongsTo(models.Assignment, { foreignKey: "assignment_id", as: "assignment" });
    Submission.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
  };
  return Submission;
};