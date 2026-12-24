module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define("Course", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    department_id: { type: DataTypes.INTEGER },
    code: { type: DataTypes.STRING(15) },
    name: { type: DataTypes.STRING(120) },
    credits: { type: DataTypes.INTEGER },
    description: { type: DataTypes.TEXT }
  });

  Course.associate = (models) => {
    Course.belongsTo(models.Department, { foreignKey: "department_id", as: "department" });
    Course.hasMany(models.CoursePrerequisite, { foreignKey: "course_id", as: "prerequisites" });
    Course.hasMany(models.CourseOffering, { foreignKey: "course_id", as: "offerings" });
  };
  return Course;
};