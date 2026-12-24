module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define(
    "Department",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      faculty_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      tableName: "departments",
      timestamps: false,
    }
  );

  Department.associate = (models) => {
    Department.belongsTo(models.Faculty, {
      foreignKey: "faculty_id",
      as: "faculty",
    });
    Department.hasMany(models.Teacher, {
      foreignKey: "department_id",
      as: "teachers",
    });
    Department.hasMany(models.Course, {
      foreignKey: "department_id",
      as: "courses",
    });
    Department.hasMany(models.Program, {
      foreignKey: "department_id",
      as: "programs",
    });
  };

  return Department;
};
