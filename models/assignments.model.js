module.exports = (sequelize, DataTypes) => {
  const Assignment = sequelize.define("Assignment", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    offering_id: { type: DataTypes.INTEGER },
    title: { type: DataTypes.STRING(150) },
    description: { type: DataTypes.TEXT },
    deadline: { type: DataTypes.DATE },
    max_score: { type: DataTypes.INTEGER }
  });

  Assignment.associate = (models) => {
    Assignment.belongsTo(models.CourseOffering, { foreignKey: "offering_id", as: "offering" });
    Assignment.hasMany(models.Submission, { foreignKey: "assignment_id", as: "submissions" });
  };
  return Assignment;
};