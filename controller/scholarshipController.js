const { Scholarship, StudentScholarship } = require("../models");
const { validateScholarship } = require("../validation/scholarshipValidation");
const { Op } = require("sequelize");

const scholarshipIncludes = [
  { model: StudentScholarship, as: "studentScholarships" },
];

exports.createScholarship = async (req, res) => {
  const { error, value } = validateScholarship(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const scholarship = await Scholarship.create(value);
    res.status(201).send(scholarship);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.findAll({
      include: scholarshipIncludes,
    });
    res.status(200).send(scholarships);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchScholarships = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const scholarships = await Scholarship.findAll({
      where: { name: { [Op.iLike]: `%${query}%` } },
    });
    res.status(200).send(scholarships);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getScholarshipById = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByPk(req.params.id, {
      include: scholarshipIncludes,
    });
    if (!scholarship) return res.status(404).send("Scholarship not found");
    res.status(200).send(scholarship);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateScholarship = async (req, res) => {
  const { error, value } = validateScholarship(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const scholarship = await Scholarship.findByPk(req.params.id);
    if (!scholarship) return res.status(404).send("Scholarship not found");
    await scholarship.update(value);
    res.status(200).send(scholarship);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByPk(req.params.id);
    if (!scholarship) return res.status(404).send("Scholarship not found");
    const scholarshipData = scholarship.toJSON();
    await scholarship.destroy();
    res.status(200).send(scholarshipData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
