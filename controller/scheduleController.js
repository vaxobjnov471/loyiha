const { Schedule, CourseOffering, Course, Room } = require("../models");
const { validateSchedule } = require("../validation/scheduleValidation");
const { Op } = require("sequelize");

const scheduleIncludes = [
  {
    model: CourseOffering,
    as: "offering",
    include: [{ model: Course, as: "course" }],
  },
  { model: Room, as: "room" },
];

exports.createSchedule = async (req, res) => {
  const { error, value } = validateSchedule(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const schedule = await Schedule.create(value);
    res.status(201).send(schedule);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.findAll({ include: scheduleIncludes });
    res.status(200).send(schedules);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchSchedules = async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).send("Search query is required");

  try {
    const isNumeric = /^\d+$/.test(query);
    const where = isNumeric
      ? {
          [Op.or]: [
            { id: Number(query) },
            { week_day: Number(query) },
            { offering_id: Number(query) },
            { room_id: Number(query) },
          ],
        }
      : {
          [Op.or]: [
            { "$offering.course.name$": { [Op.iLike]: `%${query}%` } },
            { "$offering.course.code$": { [Op.iLike]: `%${query}%` } },
            { "$room.room_number$": { [Op.iLike]: `%${query}%` } },
          ],
        };

    const schedules = await Schedule.findAll({
      where,
      include: scheduleIncludes,
      subQuery: false,
    });
    res.status(200).send(schedules);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getScheduleById = async (req, res) => {
  try {
    const schedule = await Schedule.findByPk(req.params.id, {
      include: scheduleIncludes,
    });
    if (!schedule) return res.status(404).send("Schedule not found");
    res.status(200).send(schedule);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSchedule = async (req, res) => {
  const { error, value } = validateSchedule(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const schedule = await Schedule.findByPk(req.params.id);
    if (!schedule) return res.status(404).send("Schedule not found");
    await schedule.update(value);
    res.status(200).send(schedule);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findByPk(req.params.id);
    if (!schedule) return res.status(404).send("Schedule not found");
    const scheduleData = schedule.toJSON();
    await schedule.destroy();
    res.status(200).send(scheduleData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
