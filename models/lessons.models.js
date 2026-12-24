module.exports = (sequelize, DataTypes) => {
  const Lesson = sequelize.define("Lesson", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    offering_id: { type: DataTypes.INTEGER },
    room_id: { type: DataTypes.INTEGER },
    lesson_date: { type: DataTypes.DATE },
    topic: { type: DataTypes.STRING(200) },
    lesson_type: { type: DataTypes.STRING(20) }
  });

  Lesson.associate = (models) => {
    Lesson.belongsTo(models.CourseOffering, { foreignKey: "offering_id", as: "offering" });
    Lesson.belongsTo(models.Room, { foreignKey: "room_id", as: "room" });
    Lesson.hasMany(models.Attendance, { foreignKey: "lesson_id", as: "attendances" });
  };
  return Lesson;
};