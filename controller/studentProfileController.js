const { StudentProfile, Student } = require("../models");
const { validateStudentProfile } = require("../validation/studentProfileValidation");
const { Op } = require("sequelize");

const profileIncludes = [{ model: Student, as: "student" }];

exports.createStudentProfile = async (req, res) => {
  const { error, value } = validateStudentProfile(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const studentProfile = await StudentProfile.create(value);
    res.status(201).send(studentProfile);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentProfiles = async (req, res) => {
  try {
    const studentProfiles = await StudentProfile.findAll({
      include: profileIncludes,
    });
    res.status(200).send(studentProfiles);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchStudentProfiles = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const studentProfiles = await StudentProfile.findAll({
      where: {
        [Op.or]: [
          { city: { [Op.iLike]: `%${query}%` } },
          { home_address: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(studentProfiles);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getStudentProfileById = async (req, res) => {
  try {
    const studentProfile = await StudentProfile.findByPk(req.params.id, {
      include: profileIncludes,
    });
    if (!studentProfile) return res.status(404).send("StudentProfile not found");
    res.status(200).send(studentProfile);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateStudentProfile = async (req, res) => {
  const { error, value } = validateStudentProfile(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const studentProfile = await StudentProfile.findByPk(req.params.id);
    if (!studentProfile) return res.status(404).send("StudentProfile not found");
    await studentProfile.update(value);
    res.status(200).send(studentProfile);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteStudentProfile = async (req, res) => {
  try {
    const studentProfile = await StudentProfile.findByPk(req.params.id);
    if (!studentProfile) return res.status(404).send("StudentProfile not found");
    const studentProfileData = studentProfile.toJSON();
    await studentProfile.destroy();
    res.status(200).send(studentProfileData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
