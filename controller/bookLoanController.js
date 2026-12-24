const { BookLoan, LibraryBook, Student } = require("../models");
const { validateBookLoan } = require("../validation/bookLoanValidation");
const { Op } = require("sequelize");

exports.createBookLoan = async (req, res) => {
  const { error, value } = validateBookLoan(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const bookLoan = await BookLoan.create(value);
    res.status(201).send(bookLoan);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBookLoans = async (req, res) => {
  try {
    const bookLoans = await BookLoan.findAll({
      include: [
        { model: LibraryBook, as: "book" },
        { model: Student, as: "student" },
      ],
    });
    res.status(200).send(bookLoans);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchBookLoans = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { book_id: Number(query) },
            { student_id: Number(query) },
          ],
        }
      : {};
    const bookInclude = { model: LibraryBook, as: "book" };
    if (!isNumeric) {
      bookInclude.where = {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { author: { [Op.iLike]: `%${query}%` } },
          { isbn: { [Op.iLike]: `%${query}%` } },
        ],
      };
    }

    const bookLoans = await BookLoan.findAll({
      where,
      include: [bookInclude, { model: Student, as: "student" }],
    });
    res.status(200).send(bookLoans);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getBookLoanById = async (req, res) => {
  try {
    const bookLoan = await BookLoan.findByPk(req.params.id, {
      include: [
        { model: LibraryBook, as: "book" },
        { model: Student, as: "student" },
      ],
    });
    if (!bookLoan) return res.status(404).send("BookLoan not found");
    res.status(200).send(bookLoan);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateBookLoan = async (req, res) => {
  const { error, value } = validateBookLoan(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const bookLoan = await BookLoan.findByPk(req.params.id);
    if (!bookLoan) return res.status(404).send("BookLoan not found");
    await bookLoan.update(value);
    res.status(200).send(bookLoan);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteBookLoan = async (req, res) => {
  try {
    const bookLoan = await BookLoan.findByPk(req.params.id);
    if (!bookLoan) return res.status(404).send("BookLoan not found");
    const bookLoanData = bookLoan.toJSON();
    await bookLoan.destroy();
    res.status(200).send(bookLoanData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
