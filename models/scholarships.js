module.exports = (sequelize, DataTypes) => {
  const Scholarship = sequelize.define("Scholarship", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100) },
    monthly_amount: { type: DataTypes.DECIMAL(12, 2) },
    min_gpa: { type: DataTypes.DECIMAL(3, 2) }
  });

  Scholarship.associate = (models) => {
    Scholarship.hasMany(models.StudentScholarship, { foreignKey: "scholarship_id", as: "studentScholarships" });
  };
  return Scholarship;
};