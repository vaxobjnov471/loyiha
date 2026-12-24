module.exports = (sequelize, DataTypes) => {
  const Faculty = sequelize.define(
    "Faculty",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      dean_name: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      founded_year: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "faculties",
      timestamps: false,
    }
  );

  Faculty.associate = (models) => {
    Faculty.hasMany(models.Department, {
      foreignKey: "faculty_id",
      as: "departments",
    });
  };

  return Faculty;
};
