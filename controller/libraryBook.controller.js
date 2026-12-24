const { LibraryBook, BookLoan } = require("../models");
const { Op } = require("sequelize");

exports.createLibraryBook = async (req, res) => {
  try { res.status(201).send(await LibraryBook.create(req.body)); }
  catch (e) { res.status(500).send(e.message); }
};

exports.getLibraryBooks = async (req, res) => {
  try {
    res.status(200).send(await LibraryBook.findAll({
      include: [{ model: BookLoan, as: "loans" }],
    }));
  } catch (e) { res.status(500).send(e.message); }
};

exports.getLibraryBookById = async (req, res) => {
  try {
    const b = await LibraryBook.findByPk(req.params.id, {
      include: [{ model: BookLoan, as: "loans" }],
    });
    if (!b) return res.status(404).send("LibraryBook not found");
    res.status(200).send(b);
  } catch (e) { res.status(500).send(e.message); }
};

exports.updateLibraryBook = async (req, res) => {
  try {
    const b = await LibraryBook.findByPk(req.params.id);
    if (!b) return res.status(404).send("LibraryBook not found");
    await b.update(req.body);
    res.status(200).send(b);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteLibraryBook = async (req, res) => {
  try {
    const b = await LibraryBook.findByPk(req.params.id);
    if (!b) return res.status(404).send("LibraryBook not found");
    const d = await b.toJSON();
    await b.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchLibraryBooks = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await LibraryBook.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { author: { [Op.iLike]: `%${query}%` } },
          { isbn: { [Op.iLike]: `%${query}%` } },
        ],
      },
    }));
  } catch (e) { res.status(500).send(e.message); }
};
