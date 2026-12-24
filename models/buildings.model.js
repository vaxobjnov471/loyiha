module.exports = (sequelize, DataTypes) => {
  const Building = sequelize.define("Building", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(80) },
    address: { type: DataTypes.STRING(150) },
    floors: { type: DataTypes.INTEGER }
  });

  Building.associate = (models) => {
    Building.hasMany(models.Room, { foreignKey: "building_id", as: "rooms" });
  };
  return Building;
};