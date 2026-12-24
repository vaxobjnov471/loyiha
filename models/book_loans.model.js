module.exports = (sequelize, DataTypes) => {
  const BookLoan = sequelize.define("BookLoan", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    book_id: { type: DataTypes.INTEGER },
    student_id: { type: DataTypes.INTEGER },
    borrowed_at: { type: DataTypes.DATE },
    due_date: { type: DataTypes.DATE },
    returned_at: { type: DataTypes.DATE }
  });

  BookLoan.associate = (models) => {
    BookLoan.belongsTo(models.LibraryBook, { foreignKey: "book_id", as: "book" });
    BookLoan.belongsTo(models.Student, { foreignKey: "student_id", as: "student" });
  };
  return BookLoan;
};