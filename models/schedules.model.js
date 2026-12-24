module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define("Schedule", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    offering_id: { type: DataTypes.INTEGER },
    room_id: { type: DataTypes.INTEGER },
    week_day: { type: DataTypes.INTEGER },
    start_time: { type: DataTypes.TIME },
    end_time: { type: DataTypes.TIME }
  });

  Schedule.associate = (models) => {
    Schedule.belongsTo(models.CourseOffering, { foreignKey: "offering_id", as: "offering" });
    Schedule.belongsTo(models.Room, { foreignKey: "room_id", as: "room" });
  };
  return Schedule;
};