module.exports = (sequelize, DataTypes) => {
  const Faculty = sequelize.define("Faculty", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100) },
    dean_name: { type: DataTypes.STRING(100) },
    phone_number: { type: DataTypes.STRING(20) },
    founded_year: { type: DataTypes.INTEGER }
  });

  Faculty.associate = (models) => {
    Faculty.hasMany(models.Department, { foreignKey: "faculty_id", as: "departments" });
  };
  return Faculty;
};