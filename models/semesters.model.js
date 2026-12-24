module.exports = (sequelize, DataTypes) => {
  const Semester = sequelize.define(
    "Semester",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
    },
    {
      tableName: "semesters",
      timestamps: false,
    }
  );

  Semester.associate = (models) => {
    Semester.hasMany(models.CourseOffering, {
      foreignKey: "semester_id",
      as: "offerings",
    });
    Semester.hasMany(models.StudentScholarship, {
      foreignKey: "semester_id",
      as: "scholarships",
    });
    Semester.hasMany(models.TuitionPayment, {
      foreignKey: "semester_id",
      as: "payments",
    });
  };

  return Semester;
};
