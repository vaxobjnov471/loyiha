module.exports = (sequelize, DataTypes) => {
  const Parent = sequelize.define("Parent", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    first_name: { type: DataTypes.STRING(50) },
    last_name: { type: DataTypes.STRING(50) },
    phone_number: { type: DataTypes.STRING(20) },
    workplace: { type: DataTypes.STRING(120) }
  });

  Parent.associate = (models) => {
    Parent.hasMany(models.StudentParent, { foreignKey: "parent_id", as: "students" });
  };
  return Parent;
};