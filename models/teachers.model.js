module.exports = (sequelize, DataTypes) => {
  const Teacher = sequelize.define("Teacher", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    department_id: { type: DataTypes.INTEGER },
    supervisor_id: { type: DataTypes.INTEGER },
    first_name: { type: DataTypes.STRING(50) },
    last_name: { type: DataTypes.STRING(50) },
    academic_degree: { type: DataTypes.STRING(30) },
    email: { type: DataTypes.STRING(120) },
    phone_number: { type: DataTypes.STRING(20) },
    hire_date: { type: DataTypes.DATE },
    salary: { type: DataTypes.DECIMAL(12, 2) }
  });

  Teacher.associate = (models) => {
    Teacher.belongsTo(models.Department, { foreignKey: "department_id", as: "department" });
    Teacher.belongsTo(models.Teacher, { foreignKey: "supervisor_id", as: "supervisor" });
    Teacher.hasMany(models.Teacher, { foreignKey: "supervisor_id", as: "subordinates" });
    Teacher.hasMany(models.CourseOffering, { foreignKey: "teacher_id", as: "offerings" });
  };
  return Teacher;
};