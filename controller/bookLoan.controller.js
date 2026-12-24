const { BookLoan, LibraryBook, Student } = require("../models");
const { Op } = require("sequelize");

exports.createBookLoan = async (req, res) => {
  try { res.status(201).send(await BookLoan.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getBookLoans = async (req, res) => {
  try {
    res.status(200).send(await BookLoan.findAll({
      include: [
        { model: LibraryBook, as: "book" },
        { model: Student, as: "student" },
      ],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getBookLoanById = async (req, res) => {
  try {
    const bl = await BookLoan.findByPk(req.params.id, {
      include: [
        { model: LibraryBook, as: "book" },
        { model: Student, as: "student" },
      ],
    });
    if (!bl) return res.status(404).send("BookLoan not found");
    res.status(200).send(bl);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateBookLoan = async (req, res) => {
  try {
    const bl = await BookLoan.findByPk(req.params.id);
    if (!bl) return res.status(404).send("BookLoan not found");
    await bl.update(req.body);
    res.status(200).send(bl);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteBookLoan = async (req, res) => {
  try {
    const bl = await BookLoan.findByPk(req.params.id);
    if (!bl) return res.status(404).send("BookLoan not found");
    const d = await bl.toJSON();
    await bl.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchBookLoans = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await BookLoan.findAll({
      include: [{ model: LibraryBook, as: "book", where: { title: { [Op.iLike]: `%${query}%` } } }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};