module.exports = (sequelize, DataTypes) => {
  const StudentProfile = sequelize.define("StudentProfile", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: { type: DataTypes.INTEGER },
    passport_series: { type: DataTypes.STRING(10) },
    home_address: { type: DataTypes.STRING(200) },
    city: { type: DataTypes.STRING(60) },
    has_dormitory: { type: DataTypes.BOOLEAN },
    photo_url: { type: DataTypes.STRING(255) }
  });

  StudentProfile.associate = (models) => {
    StudentProfile.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
  };
  return StudentProfile;
};