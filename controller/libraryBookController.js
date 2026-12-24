const { LibraryBook, BookLoan } = require("../models");
const { validateLibraryBook } = require("../validation/libraryBookValidation");
const { Op } = require("sequelize");

const libraryBookIncludes = [{ model: BookLoan, as: "loans" }];

exports.createLibraryBook = async (req, res) => {
  const { error, value } = validateLibraryBook(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const libraryBook = await LibraryBook.create(value);
    res.status(201).send(libraryBook);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLibraryBooks = async (req, res) => {
  try {
    const libraryBooks = await LibraryBook.findAll({
      include: libraryBookIncludes,
    });
    res.status(200).send(libraryBooks);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchLibraryBooks = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const libraryBooks = await LibraryBook.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { author: { [Op.iLike]: `%${query}%` } },
          { isbn: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(libraryBooks);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLibraryBookById = async (req, res) => {
  try {
    const libraryBook = await LibraryBook.findByPk(req.params.id, {
      include: libraryBookIncludes,
    });
    if (!libraryBook) return res.status(404).send("LibraryBook not found");
    res.status(200).send(libraryBook);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateLibraryBook = async (req, res) => {
  const { error, value } = validateLibraryBook(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const libraryBook = await LibraryBook.findByPk(req.params.id);
    if (!libraryBook) return res.status(404).send("LibraryBook not found");
    await libraryBook.update(value);
    res.status(200).send(libraryBook);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteLibraryBook = async (req, res) => {
  try {
    const libraryBook = await LibraryBook.findByPk(req.params.id);
    if (!libraryBook) return res.status(404).send("LibraryBook not found");
    const libraryBookData = libraryBook.toJSON();
    await libraryBook.destroy();
    res.status(200).send(libraryBookData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
