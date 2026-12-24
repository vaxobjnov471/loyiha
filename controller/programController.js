const { Program, Department, Group } = require("../models");
const { validateProgram } = require("../validation/programValidation");
const { Op } = require("sequelize");

const programIncludes = [
  { model: Department, as: "department" },
  { model: Group, as: "groups" },
];

exports.createProgram = async (req, res) => {
  const { error, value } = validateProgram(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const program = await Program.create(value);
    res.status(201).send(program);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPrograms = async (req, res) => {
  try {
    const programs = await Program.findAll({ include: programIncludes });
    res.status(200).send(programs);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchPrograms = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const programs = await Program.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { degree_level: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(programs);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProgramById = async (req, res) => {
  try {
    const program = await Program.findByPk(req.params.id, {
      include: programIncludes,
    });
    if (!program) return res.status(404).send("Program not found");
    res.status(200).send(program);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateProgram = async (req, res) => {
  const { error, value } = validateProgram(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const program = await Program.findByPk(req.params.id);
    if (!program) return res.status(404).send("Program not found");
    await program.update(value);
    res.status(200).send(program);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteProgram = async (req, res) => {
  try {
    const program = await Program.findByPk(req.params.id);
    if (!program) return res.status(404).send("Program not found");
    const programData = program.toJSON();
    await program.destroy();
    res.status(200).send(programData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
