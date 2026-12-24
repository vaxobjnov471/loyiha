module.exports = (sequelize, DataTypes) => {
  const Program = sequelize.define("Program", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    department_id: { type: DataTypes.INTEGER },
    name: { type: DataTypes.STRING(120) },
    degree_level: { type: DataTypes.STRING(20) },
    duration_years: { type: DataTypes.INTEGER },
    yearly_fee: { type: DataTypes.DECIMAL(12, 2) }
  });

  Program.associate = (models) => {
    Program.belongsTo(models.Department, { foreignKey: "department_id", as: "department" });
    Program.hasMany(models.Group, { foreignKey: "program_id", as: "groups" });
  };
  return Program;
};