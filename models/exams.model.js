module.exports = (sequelize, DataTypes) => {
  const Exam = sequelize.define("Exam", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    offering_id: { type: DataTypes.INTEGER },
    room_id: { type: DataTypes.INTEGER },
    exam_type: { type: DataTypes.STRING(20) },
    exam_date: { type: DataTypes.DATE },
    max_score: { type: DataTypes.INTEGER }
  });

  Exam.associate = (models) => {
    Exam.belongsTo(models.CourseOffering, { foreignKey: "offering_id", as: "offering" });
    Exam.belongsTo(models.Room, { foreignKey: "room_id", as: "room" });
    Exam.hasMany(models.ExamResult, { foreignKey: "exam_id", as: "results" });
  };
  return Exam;
};