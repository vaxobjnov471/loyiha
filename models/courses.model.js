module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define(
    "Course",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING(15),
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      credits: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "courses",
      timestamps: false,
    }
  );

  Course.associate = (models) => {
    Course.belongsTo(models.Department, {
      foreignKey: "department_id",
      as: "department",
    });
    Course.hasMany(models.CoursePrerequisite, {
      foreignKey: "course_id",
      as: "prerequisites",
    });
    Course.hasMany(models.CourseOffering, {
      foreignKey: "course_id",
      as: "offerings",
    });
  };

  return Course;
};
