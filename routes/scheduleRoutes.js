const express = require("express");
const router = express.Router();
const scheduleController = require("../controller/schedule.controller");

/**
 * @swagger
 * tags:
 *   name: Schedules
 *   description: Schedule management
 */

/**
 * @swagger
 * /api/schedules:
 *   post:
 *     tags: [Schedules]
 *     summary: Create a new schedule
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             *             type: object
 *             properties:
 *               offering_id: { type: integer }
 *               room_id: { type: integer }
 *               week_day: { type: integer }
 *               start_time: { type: string }
 *               end_time: { type: string }
 *     responses:
 *       201: { description: Schedule created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/schedules", scheduleController.createSchedule);

/**
 * @swagger
 * /api/schedules:
 *   get:
 *     tags: [Schedules]
 *     summary: Get all schedules
 *     responses:
 *       200: { description: A list of schedules }
 *       500: { description: Internal server error }
 */
router.get("/schedules", scheduleController.getSchedules);

/**
 * @swagger
 * /api/schedules/search:
 *   get:
 *     tags: [Schedules]
 *     summary: Search schedules by week_day
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Schedules found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/schedules/search", scheduleController.searchSchedules);

/**
 * @swagger
 * /api/schedules/{id}:
 *   get:
 *     tags: [Schedules]
 *     summary: Get a schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested schedule }
 *       404: { description: Schedule not found }
 *       500: { description: Internal server error }
 */
router.get("/schedules/:id", scheduleController.getScheduleById);

/**
 * @swagger
 * /api/schedules/{id}:
 *   put:
 *     tags: [Schedules]
 *     summary: Update a schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               offering_id: { type: integer }
 *               room_id: { type: integer }
 *               week_day: { type: integer }
 *               start_time: { type: string }
 *               end_time: { type: string }
 *     responses:
 *       200: { description: Schedule updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Schedule not found }
 *       500: { description: Internal server error }
 */
router.put("/schedules/:id", scheduleController.updateSchedule);

/**
 * @swagger
 * /api/schedules/{id}:
 *   delete:
 *     tags: [Schedules]
 *     summary: Delete a schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Schedule deleted successfully }
 *       404: { description: Schedule not found }
 *       500: { description: Internal server error }
 */
router.delete("/schedules/:id", scheduleController.deleteSchedule);

module.exports = router;