module.exports = (sequelize, DataTypes) => {
  const Group = sequelize.define("Group", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    program_id: { type: DataTypes.INTEGER },
    curator_id: { type: DataTypes.INTEGER },
    name: { type: DataTypes.STRING(20) },
    start_year: { type: DataTypes.INTEGER },
    language: { type: DataTypes.STRING(20) }
  });

  Group.associate = (models) => {
    Group.belongsTo(models.Program, { foreignKey: "program_id", as: "program" });
    Group.belongsTo(models.Teacher, { foreignKey: "curator_id", as: "curator" });
    Group.hasMany(models.Student, { foreignKey: "group_id", as: "students" });
  };
  return Group;
};