module.exports = (sequelize, DataTypes) => {
  const ExamResult = sequelize.define("ExamResult", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    exam_id: { type: DataTypes.INTEGER },
    student_id: { type: DataTypes.INTEGER },
    score: { type: DataTypes.INTEGER },
    is_retake: { type: DataTypes.BOOLEAN }
  });

  ExamResult.associate = (models) => {
    ExamResult.belongsTo(models.Exam, { foreignKey: "exam_id", as: "exam" });
    ExamResult.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
  };
  return ExamResult;
};