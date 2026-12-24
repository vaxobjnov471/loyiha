const express = require("express");
const router = express.Router();
const attendanceController = require("../controller/attendanceController");

/**
 * @swagger
 * tags:
 *   name: Attendances
 *   description: Attendance management
 */

/**
 * @swagger
 * /api/attendances:
 *   post:
 *     tags: [Attendances]
 *     summary: Create a new attendance record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lesson_id: { type: integer }
 *               student_id: { type: integer }
 *               is_present: { type: boolean }
 *               reason: { type: string }
 *     responses:
 *       201: { description: Attendance created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/attendances", attendanceController.createAttendance);

/**
 * @swagger
 * /api/attendances:
 *   get:
 *     tags: [Attendances]
 *     summary: Get all attendance records
 *     responses:
 *       200: { description: A list of attendance records }
 *       500: { description: Internal server error }
 */
router.get("/attendances", attendanceController.getAttendances);

/**
 * @swagger
 * /api/attendances/search:
 *   get:
 *     tags: [Attendances]
 *     summary: Search attendance records by reason
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Attendances found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/attendances/search", attendanceController.searchAttendances);

/**
 * @swagger
 * /api/attendances/{id}:
 *   get:
 *     tags: [Attendances]
 *     summary: Get an attendance record by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested attendance record }
 *       404: { description: Attendance not found }
 *       500: { description: Internal server error }
 */
router.get("/attendances/:id", attendanceController.getAttendanceById);

/**
 * @swagger
 * /api/attendances/{id}:
 *   put:
 *     tags: [Attendances]
 *     summary: Update an attendance record by ID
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
 *               lesson_id: { type: integer }
 *               student_id: { type: integer }
 *               is_present: { type: boolean }
 *               reason: { type: string }
 *     responses:
 *       200: { description: Attendance updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Attendance not found }
 *       500: { description: Internal server error }
 */
router.put("/attendances/:id", attendanceController.updateAttendance);

/**
 * @swagger
 * /api/attendances/{id}:
 *   delete:
 *     tags: [Attendances]
 *     summary: Delete an attendance record by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Attendance deleted successfully }
 *       404: { description: Attendance not found }
 *       500: { description: Internal server error }
 */
router.delete("/attendances/:id", attendanceController.deleteAttendance);

module.exports = router;
