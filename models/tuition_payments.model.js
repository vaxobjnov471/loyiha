module.exports = (sequelize, DataTypes) => {
  const TuitionPayment = sequelize.define("TuitionPayment", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: { type: DataTypes.INTEGER },
    semester_id: { type: DataTypes.INTEGER },
    amount: { type: DataTypes.DECIMAL(12, 2) },
    method: { type: DataTypes.STRING(20) },
    paid_at: { type: DataTypes.DATE }
  });

  TuitionPayment.associate = (models) => {
    TuitionPayment.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
    TuitionPayment.belongsTo(models.Semester, { foreignKey: "semester_id", as: "semester" });
  };
  return TuitionPayment;
};