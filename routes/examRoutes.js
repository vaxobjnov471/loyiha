const express = require("express");
const router = express.Router();
const examController = require("../controller/exam.controller");

/**
 * @swagger
 * tags:
 *   name: Exams
 *   description: Exam management
 */

/**
 * @swagger
 * /api/exams:
 *   post:
 *     tags: [Exams]
 *     summary: Create a new exam
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               offering_id: { type: integer }
 *               room_id: { type: integer }
 *               exam_type: { type: string }
 *               exam_date: { type: string, format: date }
 *               max_score: { type: integer }
 *     responses:
 *       201: { description: Exam created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/exams", examController.createExam);

/**
 * @swagger
 * /api/exams:
 *   get:
 *     tags: [Exams]
 *     summary: Get all exams
 *     responses:
 *       200: { description: A list of exams }
 *       500: { description: Internal server error }
 */
router.get("/exams", examController.getExams);

/**
 * @swagger
 * /api/exams/search:
 *   get:
 *     tags: [Exams]
 *     summary: Search exams by exam_type
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Exams found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/exams/search", examController.searchExams);

/**
 * @swagger
 * /api/exams/{id}:
 *   get:
 *     tags: [Exams]
 *     summary: Get an exam by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested exam }
 *       404: { description: Exam not found }
 *       500: { description: Internal server error }
 */
router.get("/exams/:id", examController.getExamById);

/**
 * @swagger
 * /api/exams/{id}:
 *   put:
 *     tags: [Exams]
 *     summary: Update an exam by ID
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
 *               exam_type: { type: string }
 *               exam_date: { type: string, format: date }
 *               max_score: { type: integer }
 *     responses:
 *       200: { description: Exam updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Exam not found }
 *       500: { description: Internal server error }
 */
router.put("/exams/:id", examController.updateExam);

/**
 * @swagger
 * /api/exams/{id}:
 *   delete:
 *     tags: [Exams]
 *     summary: Delete an exam by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Exam deleted successfully }
 *       404: { description: Exam not found }
 *       500: { description: Internal server error }
 */
router.delete("/exams/:id", examController.deleteExam);

module.exports = router;