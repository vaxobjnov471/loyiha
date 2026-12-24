module.exports = (sequelize, DataTypes) => {
  const LibraryBook = sequelize.define("LibraryBook", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING(200) },
    author: { type: DataTypes.STRING(120) },
    isbn: { type: DataTypes.STRING(20) },
    published_year: { type: DataTypes.INTEGER },
    copies_total: { type: DataTypes.INTEGER }
  });

  LibraryBook.associate = (models) => {
    LibraryBook.hasMany(models.BookLoan, { foreignKey: "book_id", as: "loans" });
  };
  return LibraryBook;
};